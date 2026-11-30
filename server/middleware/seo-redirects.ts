import { defineEventHandler, getRequestHeader, sendRedirect } from 'h3'
import { prisma } from '../utils/prisma'

interface CategoryLookup {
  parentSlugs: Set<string>
  validPairs: Set<string>
  childToParent: Map<string, { parentSlug: string; childSlug: string }>
  expiresAt: number
}

let cachedLookup: CategoryLookup | null = null
const CACHE_TTL_MS = 5 * 60 * 1000

const normalizeSlug = (value: string) =>
  value.trim().replace(/ي/g, 'ی').replace(/ك/g, 'ک')

const safeDecode = (value: string) => {
  let result = value
  try {
    result = decodeURIComponent(result)
    if (result.includes('%')) {
      result = decodeURIComponent(result)
    }
  } catch {
    // Keep original if malformed percent-encoding
  }
  return result
}

async function getCategoryLookup(): Promise<CategoryLookup | null> {
  const now = Date.now()
  if (cachedLookup && cachedLookup.expiresAt > now) {
    return cachedLookup
  }

  try {
    const categories = await prisma.categories.findMany({
      select: {
        id: true,
        slug: true,
        parent_id: true,
        categories: {
          select: {
            slug: true
          }
        }
      }
    })

    const parentSlugs = new Set<string>()
    const validPairs = new Set<string>()
    const childToParent = new Map<string, { parentSlug: string; childSlug: string }>()

    for (const cat of categories) {
      if (!cat.slug) continue
      const slugNorm = normalizeSlug(cat.slug)

      if (!cat.parent_id) {
        parentSlugs.add(slugNorm)
      } else if (cat.categories?.slug) {
        const parentNorm = normalizeSlug(cat.categories.slug)
        validPairs.add(`${parentNorm}/${slugNorm}`)
        if (!childToParent.has(slugNorm)) {
          childToParent.set(slugNorm, {
            parentSlug: cat.categories.slug,
            childSlug: cat.slug
          })
        }
      }
    }

    cachedLookup = {
      parentSlugs,
      validPairs,
      childToParent,
      expiresAt: now + CACHE_TTL_MS
    }
    return cachedLookup
  } catch {
    return null
  }
}

export default defineEventHandler(async (event) => {
  const rawUrl = event.node.req.url || '/'
  const qIndex = rawUrl.indexOf('?')
  const rawPath = qIndex === -1 ? rawUrl : rawUrl.slice(0, qIndex)
  const search = qIndex === -1 ? '' : rawUrl.slice(qIndex)

  // Skip API, Nuxt internal chunks, static files and assets
  if (
    rawPath.startsWith('/api/') ||
    rawPath.startsWith('/_nuxt/') ||
    rawPath.startsWith('/_ipx/') ||
    rawPath.startsWith('/__nuxt_error') ||
    rawPath.startsWith('/downloads/') ||
    rawPath.startsWith('/images/') ||
    rawPath.startsWith('/team/') ||
    /\.(webp|png|jpe?g|gif|svg|ico|css|js|mjs|map|json|xml|txt|woff2?|ttf|pdf)$/i.test(rawPath)
  ) {
    return
  }

  const hostHeader = (getRequestHeader(event, 'host') || '').toLowerCase()
  const isWww = hostHeader.startsWith('www.')
  const nonWwwHost = isWww ? hostHeader.replace(/^www\./, '') : hostHeader
  const isLocal = nonWwwHost.startsWith('localhost') || nonWwwHost.startsWith('127.0.0.1')

  let targetPath: string | null = null

  // Check category paths for /category index or broken/old category structure
  if (rawPath === '/category' || rawPath === '/category/') {
    targetPath = `/category/${encodeURIComponent('ورق-استیل')}`
  } else if (rawPath.startsWith('/category/')) {
    const subPath = rawPath.slice('/category/'.length)
    const decodedSegments = subPath
      .split('/')
      .map(s => normalizeSlug(safeDecode(s)))
      .filter(Boolean)

    if (decodedSegments.length === 0) {
      targetPath = `/category/${encodeURIComponent('ورق-استیل')}`
    } else if (decodedSegments.length === 1) {
      const seg1 = decodedSegments[0]!
      const lookup = await getCategoryLookup()
      if (lookup && !lookup.parentSlugs.has(seg1)) {
        const match = lookup.childToParent.get(seg1)
        if (match) {
          targetPath = `/category/${encodeURIComponent(match.parentSlug)}/${encodeURIComponent(match.childSlug)}`
        }
      }
    } else if (decodedSegments.length === 2) {
      const seg1 = decodedSegments[0]!
      const seg2 = decodedSegments[1]!
      const lookup = await getCategoryLookup()
      if (lookup && !lookup.validPairs.has(`${seg1}/${seg2}`)) {
        const match = lookup.childToParent.get(seg2)
        if (match) {
          targetPath = `/category/${encodeURIComponent(match.parentSlug)}/${encodeURIComponent(match.childSlug)}`
        }
      }
    }

    // Normalize trailing slash on /category/.../
    if (!targetPath && rawPath.length > 1 && rawPath.endsWith('/')) {
      targetPath = rawPath.replace(/\/+$/, '')
    }
  }

  // Single-hop 301 redirect combining www -> non-www and category normalization
  if (isWww && !isLocal) {
    const finalPath = targetPath || rawPath
    return sendRedirect(event, `https://${nonWwwHost}${finalPath}${search}`, 301)
  }

  if (targetPath) {
    return sendRedirect(event, `${targetPath}${search}`, 301)
  }
})
