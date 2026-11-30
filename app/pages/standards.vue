<script setup lang="ts">
import { ref, computed } from 'vue'

useSeoMeta({
  title: 'مرکز دانلود کاتالوگ‌ها و جدول معادل‌سازی استانداردهای استیل (ASTM, DIN, JIS) | استیل مهفا',
  description: 'دانلود رایگان کاتالوگ‌های فنی، جدول وزن مقاطع، هندبوک مقاومت به خوردگی و ماتریس تطبیق کدهای بین‌المللی استنلس استیل (AISI، استاندارد آلمان DIN، اروپا EN و ژاپن JIS).',
  keywords: 'جدول استانداردهای استیل,معادل آلمانی استیل 304,استاندارد DIN استیل,کاتالوگ ورق استیل,جدول وزن لوله استیل,ASTM A240,استیل مهفا,دانلود جدول اشتال استیل',
  ogTitle: 'جدول استانداردهای بین‌المللی استیل و دانلود کاتالوگ‌ها | استیل مهفا',
  ogDescription: 'مرجع مهندسی معادل‌سازی کدهای ASTM به DIN و JIS همراه با دانلود کاتالوگ‌های ابعادی و وزنی مقاطع استیل.',
  ogImage: 'https://mohafa.com/header-logo.webp',
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

const canonicalUrl = 'https://mohafa.com/standards'

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'headline': 'جدول معادل‌سازی استانداردهای بین‌المللی استنلس استیل و کاتالوگ‌های فنی',
        'description': 'مرجع مهندسی تطبیق استانداردهای ASTM آمریکا، DIN آلمان، EN اروپا و JIS ژاپن برای آلیاژهای استیل ضد زنگ.',
        'author': {
          '@type': 'Organization',
          'name': 'استیل مهفا',
          'url': 'https://mohafa.com'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'استیل مهفا',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://mohafa.com/header-logo.webp'
          }
        }
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'خانه', 'item': 'https://mohafa.com/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'ابزارهای مهندسی', 'item': 'https://mohafa.com/calculator' },
          { '@type': 'ListItem', 'position': 3, 'name': 'استانداردها و کاتالوگ‌ها', 'item': canonicalUrl }
        ]
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'معادل استاندارد آلمانی (DIN) استیل ۳۰۴ چیست؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استیل ۳۰۴ در سیستم آلمان با شماره متریال Werkstoff-Nr. به کد 1.4301 و در استاندارد DIN با نام شیمیایی X5CrNi18-10 شناخته می‌شود.'
            }
          },
          {
            '@type': 'Question',
            'name': 'معادل استیل ۳۱۶ در استاندارد آلمان و ژاپن چیست؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استیل ۳۱۶ در استاندارد آلمان با کد 1.4401 (یا 1.4404 برای 316L) و در استاندارد صنعتی ژاپن (JIS) با نماد SUS 316 نام‌گذاری شده است.'
            }
          },
          {
            '@type': 'Question',
            'name': 'استاندارد ASTM A240 مربوط به چه محصولی از استیل است؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استاندارد ASTM A240 مرجع رسمی جهانی برای ورق، شیت، رول و نوارهای استنلس استیل جهت استفاده در مخازن تحت فشار و مصارف عمومی است.'
            }
          }
        ]
      })
    }
  ]
})

// جدول کامل معادل‌سازی استانداردهای استیل
interface StandardRow {
  aisi: string
  uns: string
  wnr: string
  dinEn: string
  jis: string
  structure: 'آستنیتی (نگیر)' | 'فریتی (بگیر)' | 'مارتنزیتی' | 'نسوز' | 'داپلکس'
  notes: string
  categoryLink: string
}

const standardsData: StandardRow[] = [
  { aisi: '304', uns: 'S30400', wnr: '1.4301', dinEn: 'X5CrNi18-10', jis: 'SUS 304', structure: 'آستنیتی (نگیر)', notes: 'پرمصرف‌ترین گرید عمومی و صنایع غذایی', categoryLink: '/category/ورق-استیل/ورق-استیل-304' },
  { aisi: '304L', uns: 'S30403', wnr: '1.4306 / 1.4307', dinEn: 'X2CrNi18-9', jis: 'SUS 304L', structure: 'آستنیتی (نگیر)', notes: 'کربن بسیار پایین برای جوشکاری‌های ضخیم', categoryLink: '/category/ورق-استیل/ورق-استیل-304' },
  { aisi: '316', uns: 'S31600', wnr: '1.4401', dinEn: 'X5CrNiMo17-12-2', jis: 'SUS 316', structure: 'آستنیتی (نگیر)', notes: 'حاوی ۲.۵٪ مولیبدن، ضد اسید و آب دریا', categoryLink: '/category/ورق-استیل/ورق-استیل-316' },
  { aisi: '316L', uns: 'S31603', wnr: '1.4404', dinEn: 'X2CrNiMo17-12-2', jis: 'SUS 316L', structure: 'آستنیتی (نگیر)', notes: 'گرید دارویی و دریایی ضد رسوب کاربید', categoryLink: '/category/ورق-استیل/ورق-استیل-316' },
  { aisi: '310S', uns: 'S31008', wnr: '1.4845', dinEn: 'X8CrNi25-21', jis: 'SUS 310S', structure: 'نسوز', notes: 'استیل نسوز تا دمای ۱۱۵۰ درجه سانتی‌گراد', categoryLink: '/category/ورق-استیل/ورق-استیل-310' },
  { aisi: '309S', uns: 'S30908', wnr: '1.4833', dinEn: 'X15CrNiSi20-12', jis: 'SUS 309S', structure: 'نسوز', notes: 'نسوز حرارتی تا دمای ۱۰۰۰ درجه', categoryLink: '/category/ورق-استیل/ورق-استیل-310' },
  { aisi: '321', uns: 'S32100', wnr: '1.4541', dinEn: 'X6CrNiTi18-10', jis: 'SUS 321', structure: 'آستنیتی (نگیر)', notes: 'حاوی تیتانیوم، مقاومت حرارتی ۴۰۰-۹۰۰ درجه', categoryLink: '/category/لوله-استیل/لوله-استیل-321' },
  { aisi: '430', uns: 'S43000', wnr: '1.4016', dinEn: 'X6Cr17', jis: 'SUS 430', structure: 'فریتی (بگیر)', notes: 'بگیر، براق، اقتصادی، مناسب لوازم خانگی', categoryLink: '/category/ورق-استیل/ورق-استیل-430' },
  { aisi: '201', uns: 'S20100', wnr: '1.4372', dinEn: 'X12CrMnNiN17-7-5', jis: 'SUS 201', structure: 'آستنیتی (نگیر)', notes: 'کم‌نیکل اقتصادی، مناسب دکوراسیون خشک', categoryLink: '/category/ورق-استیل/ورق-استیل-201' },
  { aisi: '410', uns: 'S41000', wnr: '1.4006', dinEn: 'X12Cr13', jis: 'SUS 410', structure: 'مارتنزیتی', notes: 'مقاوم به سایش و قابلیت عملیات حرارتی', categoryLink: '/category/میلگرد-استیل' },
  { aisi: '420', uns: 'S42000', wnr: '1.4021 / 1.4028', dinEn: 'X20Cr13', jis: 'SUS 420J1', structure: 'مارتنزیتی', notes: 'سختی بالا، مناسب چاقوسازی و شفت پمپ', categoryLink: '/category/ورق-استیل/ورق-استیل-420' },
  { aisi: '2205', uns: 'S32205', wnr: '1.4462', dinEn: 'X2CrNiMoN22-5-3', jis: 'SUS 329J3L', structure: 'داپلکس', notes: 'استحکام ۲ برابری و مقاومت فوق‌العاده به تنش', categoryLink: '/category/ورق-استیل' }
]

// فیلترها و سرچ زنده
const searchQuery = ref('')
const selectedStructure = ref('all')

const filteredStandards = computed(() => {
  return standardsData.filter(row => {
    // فیلتر ساختار
    if (selectedStructure.value !== 'all' && row.structure !== selectedStructure.value) {
      return false
    }
    // فیلتر متنی سرچ
    if (!searchQuery.value.trim()) return true
    const q = searchQuery.value.toLowerCase().trim()
    return (
      row.aisi.toLowerCase().includes(q) ||
      row.wnr.toLowerCase().includes(q) ||
      row.dinEn.toLowerCase().includes(q) ||
      row.jis.toLowerCase().includes(q) ||
      row.uns.toLowerCase().includes(q) ||
      row.notes.toLowerCase().includes(q)
    )
  })
})

// لیست کاتالوگ‌های مهندسی آماده دریافت
const catalogs = [
  {
    id: 'weights',
    title: 'جدول کامل ابعاد و وزن مقاطع استنلس استیل (جدول اشتال مهفا)',
    subtitle: 'محاسبه دقیق وزن شیت ورق، شاخه لوله و قوطی دکوراتیو طبق استانداردهای ASTM A240 و ASME B36.19',
    docCode: 'MHF-CAT-W01',
    downloadUrl: '/downloads/catalogs/steel-weights-sheet.html',
    format: 'سند مهندسی A4 • نسخه رسمی',
    size: '۲.۴ مگابایت',
    tag: 'پردانلودترین',
    icon: '📊',
    description: 'محاسبه دقیق وزن هر شاخه لوله (SCH 10, 40, 80)، قوطی، پروفیل دکوراتیو و وزن هر شیت فابریک ورق در ضخامت‌های ۰.۴ تا ۶۰ میلیمتر.',
    includes: ['وزن هر متر لوله مانیسمان و درزدار', 'ابعاد استاندارد پروفیل‌های دکوراتیو', 'وزن شیت‌های فابریک ۱×۲ و ۱.۲۵×۲.۵', 'فرمول‌های مهندسی چگالی']
  },
  {
    id: 'standards_matrix',
    title: 'پوستر جامع معادل‌سازی استانداردهای استیل (ASTM vs DIN vs JIS)',
    subtitle: 'ماتریس مهندسی تطبیق کدهای AISI آمریکا، Werkstoff آلمان، DIN اروپا و JIS ژاپن',
    docCode: 'MHF-CAT-S02',
    downloadUrl: '/downloads/catalogs/standards-matrix.html',
    format: 'سند فنی A4 • کیفیت بالا',
    size: '۱.۸ مگابایت',
    tag: 'ویژه کارگاه و دفتر فنی',
    icon: '📜',
    description: 'جدول تطبیقی کدهای آمریکایی AISI/ASTM با کدهای آلمانی Werkstoff-Nr.، استاندارد اروپا EN و استاندارد ژاپن JIS جهت چاپ و نصب روی دیوار.',
    includes: ['معادل دقیق بیش از ۳۰ گرید استیل', 'تفکیک کدهای نگیر، بگیر و نسوز', 'ترکیب شیمیایی پایه‌ای هر استاندارد', 'کیفیت برداری چاپ بزرگ']
  },
  {
    id: 'corrosion',
    title: 'هندبوک راهنمای مقاومت در برابر خوردگی در محیط‌های شیمیایی',
    subtitle: 'ارزیابی رفتار متالورژیکی گریدهای ۳۰۴، ۳۱۶، ۳۱۰s و ۴۳۰ در تماس با اسیدها، کلر و آب دریا',
    docCode: 'MHF-CAT-C03',
    downloadUrl: '/downloads/catalogs/corrosion-guide.html',
    format: 'سند متالورژی A4 • مرجع شیمی',
    size: '۳.۱ مگابایت',
    tag: 'تخصصی پتروشیمی',
    icon: '🧪',
    description: 'ارزیابی رفتار خوردگی گریدهای ۳۰۴، ۳۱۶، ۳۱۶L، ۳۱۰s و داپلکس در تماس با بیش از ۱۰۰ نوع اسید، مواد کلردار، قلیایی و ترکیبات آلی صنعتی.',
    includes: ['جدول سازگاری اسید سولفوریک و نیتریک', 'تاثیر دما و غلظت بر خوردگی حفره‌ای', 'جدول خوردگی در آب دریا و استخرها', 'نمودارهای مقاومت درازمدت']
  },
  {
    id: 'finishes',
    title: 'استاندارد تلورانس‌های ابعادی و پرداخت‌های سطحی استیل',
    subtitle: 'مشخصات زبری سطح Ra، روکش‌های محافظ PVC و رواداری ضخامت و ابعاد طبق ASTM A480',
    docCode: 'MHF-CAT-F04',
    downloadUrl: '/downloads/catalogs/surface-finishes.html',
    format: 'استاندارد پرداخت • تصویری',
    size: '۱.۵ مگابایت',
    tag: 'دکوراتیو و نما',
    icon: '✨',
    description: 'معرفی مشخصات و استانداردهای سطوح مات 2B، براق BA، خش‌دار No.4، سوپر میرور ۸K، تیتانیوم رنگی PVD و تلورانس‌های ضخامت و ابعاد.',
    includes: ['استاندارد زبری سطح Ra در انواع پولیش', 'راهنمای نگهداری روکش محافظ PVC', 'کدهای رنگی تیتانیوم طلایی و دودی', 'تلورانس مجاز تاب‌برداری شیت']
  }
]

// وضعیت فعال مودال سند
const activeModal = ref<string | null>(null)

const activeModalCatalog = computed(() => {
  return catalogs.find(c => c.id === activeModal.value) || null
})

const openDocModal = (catalogId: string) => {
  activeModal.value = catalogId
}

const printDocument = () => {
  if (process.client) {
    window.print()
  }
}
</script>

<template>
  <main class="min-h-screen bg-[#050505] pt-28 md:pt-36 pb-24 px-4 md:px-8 selection:bg-[#84012b7a] selection:text-white">
    <div class="max-w-7xl mx-auto">

      <!-- Breadcrumb Navigation -->
      <nav aria-label="Breadcrumb" class="mb-8 font-mono text-xs md:text-sm text-zinc-400">
        <ol class="flex items-center gap-2 flex-wrap">
          <li><NuxtLink to="/" class="hover:text-white transition-colors">خانه</NuxtLink></li>
          <li>/</li>
          <li><NuxtLink to="/calculator" class="hover:text-white transition-colors">ابزارهای مهندسی</NuxtLink></li>
          <li>/</li>
          <li class="text-[#ff477e] font-bold">مرجع استانداردها و کاتالوگ‌ها</li>
        </ol>
      </nav>

      <!-- هدر اصلی بخش استانداردها -->
      <header class="mb-12 border-b border-white/10 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84012B]/20 border border-[#ff477e]/30 text-[#ff477e] text-xs font-mono font-bold mb-4">
            <span class="w-2 h-2 rounded-full bg-[#ff477e] animate-pulse"></span>
            GLOBAL STAINLESS STEEL STANDARDS & CATALOGS
          </div>
          <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            مرجع استانداردهای متالورژی و <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ff477e] to-[#ff8fa3]">دانلود کاتالوگ‌ها</span>
          </h1>
          <p class="text-zinc-400 text-sm md:text-base max-w-3xl leading-relaxed text-justify">
            ماتریس تطبیقی استانداردهای بین‌المللی استنلس استیل (آمریکا ASTM، آلمان DIN، اروپا EN و ژاپن JIS) همراه با دانلود کاتالوگ‌های جامع اوزان، ابعاد و هندبوک‌های فنی جهت تسهیل فرآیند طراحی و خرید مهندسی.
          </p>
        </div>

        <div class="flex items-center gap-3 shrink-0 print:hidden">
          <NuxtLink 
            to="/comparator"
            class="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-zinc-200 hover:text-white text-xs font-bold transition-all flex items-center gap-2"
          >
            <svg class="w-4 h-4 text-[#ff477e]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            مقایسه‌گر تعاملی آلیاژها
          </NuxtLink>
          <NuxtLink 
            to="/calculator"
            class="px-4 py-2.5 bg-[#84012B] hover:bg-[#a30034] text-white rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-2"
          >
            <span>محاسبه‌گر آنلاین وزن</span>
            <span>⟵</span>
          </NuxtLink>
        </div>
      </header>

      <!-- بخش اول: کارت‌های کاتالوگ‌های مهندسی آماده دریافت و پرینت -->
      <section class="mb-16">
        <div class="flex items-center justify-between gap-4 mb-6">
          <h2 class="text-xl md:text-2xl font-black text-white flex items-center gap-3">
            <span class="w-2.5 h-6 bg-[#ff477e] rounded-full inline-block"></span>
            کاتالوگ‌های فنی و جداول مهندسی استیل مهفا
          </h2>
          <span class="text-xs font-mono text-zinc-400 hidden sm:inline-block">نسخه‌های بهینه‌شده جهت پرینت کارگاهی</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article 
            v-for="cat in catalogs" 
            :key="cat.id" 
            class="bg-[#0c0c0e] border border-white/10 hover:border-[#ff477e]/50 rounded-2xl p-6 md:p-8 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group shadow-xl"
          >
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#84012B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div>
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="text-2xl">{{ cat.icon }}</span>
                <span class="px-2.5 py-1 rounded-full bg-[#84012B]/20 border border-[#ff477e]/30 text-[#ff477e] text-xs font-bold">
                  {{ cat.tag }}
                </span>
              </div>

              <h3 class="text-lg md:text-xl font-black text-white mb-2 leading-snug group-hover:text-[#ff477e] transition-colors">
                {{ cat.title }}
              </h3>
              
              <p class="text-xs md:text-sm text-zinc-400 leading-relaxed text-justify mb-5">
                {{ cat.description }}
              </p>

              <div class="space-y-1.5 mb-6 bg-white/5 p-3.5 rounded-xl border border-white/5">
                <span class="text-xs font-mono text-zinc-300 block mb-1 font-bold">محتویات شاخص این کاتالوگ:</span>
                <div v-for="(item, idx) in cat.includes" :key="idx" class="flex items-center gap-2 text-xs text-zinc-400">
                  <span class="text-[#ff477e] font-bold">▪</span>
                  <span>{{ item }}</span>
                </div>
              </div>
            </div>

            <div class="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <span class="text-xs font-mono text-zinc-400">{{ cat.format }}</span>
              <div class="flex items-center gap-2">
                <a 
                  :href="cat.downloadUrl" 
                  target="_blank"
                  class="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white rounded-xl transition-all"
                  title="مشاهده مستقیم برگه در تب جدید"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
                <button 
                  @click="openDocModal(cat.id)"
                  class="px-4 py-2.5 bg-[#84012B] hover:bg-[#a30034] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-[#84012B]/30 cursor-pointer"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  <span>مشاهده و چاپ سند رسمی</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- بخش دوم: جدول تعاملی تطبیق استانداردهای جهانی (Cross-Reference Matrix) -->
      <section class="bg-[#0c0c0e] border border-white/10 rounded-3xl p-6 md:p-10 mb-16 shadow-2xl">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 class="text-2xl font-black text-white flex items-center gap-3">
              <span class="w-2.5 h-6 bg-[#ff477e] rounded-full inline-block"></span>
              ماتریس تطبیقی استانداردهای بین‌المللی استیل
            </h2>
            <p class="text-xs md:text-sm text-zinc-400 mt-1">جستجوی لحظه‌ای بر اساس کد آلمانی (W.Nr)، کد آمریکایی (AISI)، استاندارد اروپا یا ژاپن</p>
          </div>

          <!-- فیلتر و جستجوی لحظه‌ای -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div class="relative">
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="جستجوی کد (مثلا 1.4301 یا 316)..."
                class="w-full sm:w-64 bg-[#141418] border border-white/15 focus:border-[#ff477e] text-white text-xs rounded-xl px-4 py-2.5 pl-9 outline-none transition-all"
              />
              <svg class="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>

            <select 
              v-model="selectedStructure"
              class="bg-[#141418] border border-white/15 focus:border-[#ff477e] text-white text-xs rounded-xl px-3 py-2.5 outline-none cursor-pointer"
            >
              <option value="all">تمام ساختارها</option>
              <option value="آستنیتی (نگیر)">آستنیتی (نگیر)</option>
              <option value="فریتی (بگیر)">فریتی (بگیر)</option>
              <option value="نسوز">نسوز (دمای بالا)</option>
              <option value="مارتنزیتی">مارتنزیتی (سخت‌کاری)</option>
              <option value="داپلکس">داپلکس</option>
            </select>
          </div>
        </div>

        <!-- جدول داده‌ها -->
        <div class="overflow-x-auto rounded-2xl border border-white/10 bg-[#050505]">
          <table class="w-full text-right text-sm border-collapse">
            <thead>
              <tr class="border-b border-white/10 bg-white/5 text-zinc-300 font-mono text-xs">
                <th class="p-4 font-bold">آمریکا (AISI / ASTM)</th>
                <th class="p-4 font-bold">آلمان (Werkstoff-Nr.)</th>
                <th class="p-4 font-bold">اروپا (DIN / EN)</th>
                <th class="p-4 font-bold">ژاپن (JIS)</th>
                <th class="p-4 font-bold">کد یکتا (UNS)</th>
                <th class="p-4 font-bold">ساختار بلوری</th>
                <th class="p-4 font-bold">توضیح کاربردی</th>
                <th class="p-4 font-bold text-center">اقدام</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5 text-zinc-300 font-mono text-xs md:text-sm">
              <tr v-for="(row, idx) in filteredStandards" :key="idx" class="hover:bg-white/5 transition-colors">
                <td class="p-4 font-bold text-white font-sans flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full" :class="row.structure.includes('نگیر') ? 'bg-[#ff477e]' : row.structure.includes('بگیر') ? 'bg-amber-400' : 'bg-cyan-400'"></span>
                  {{ row.aisi }}
                </td>
                <td class="p-4 font-bold text-[#ff477e]">{{ row.wnr }}</td>
                <td class="p-4 text-zinc-200">{{ row.dinEn }}</td>
                <td class="p-4 text-cyan-400">{{ row.jis }}</td>
                <td class="p-4 text-zinc-400">{{ row.uns }}</td>
                <td class="p-4 font-sans text-xs">
                  <span class="px-2 py-0.5 rounded-full border border-white/10 bg-white/5">
                    {{ row.structure }}
                  </span>
                </td>
                <td class="p-4 font-sans text-xs text-zinc-400">{{ row.notes }}</td>
                <td class="p-4 text-center font-sans">
                  <NuxtLink :to="row.categoryLink" class="text-xs text-[#ff477e] hover:text-white font-bold hover:underline">
                    استعلام قیمت روز
                  </NuxtLink>
                </td>
              </tr>
              <tr v-if="filteredStandards.length === 0">
                <td colspan="8" class="p-8 text-center text-zinc-500 font-sans">
                  هیچ استانداردی با مشخصات وارد شده یافت نشد. لطفاً عبارت جستجو را تغییر دهید.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- راهنمای تشریحی استانداردهای متالورژی (Content SEO) -->
      <section class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div class="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6">
          <h3 class="text-base font-black text-white mb-3 text-[#ff477e]">استاندارد آمریکایی ASTM چیست؟</h3>
          <p class="text-xs text-zinc-400 leading-relaxed text-justify">
            انجمن آزمون و مواد آمریکا (ASTM) معتبرترین مرجع تدوین استانداردهای ورق (ASTM A240)، لوله درزدار و مانیسمان (ASTM A312) و اتصالات استیل است. اعدادی نظیر ۳۰۴ و ۳۱۶ که در بازار ایران متداول است، متعلق به سیستم AISI/ASTM می‌باشد.
          </p>
        </div>

        <div class="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6">
          <h3 class="text-base font-black text-white mb-3 text-cyan-400">کدهای عددی آلمان (Werkstoff-Nr)</h3>
          <p class="text-xs text-zinc-400 leading-relaxed text-justify">
            سیستم شماره‌گذاری مواد آلمانی از ۵ رقم با یک نقطه تشکیل شده است (مثل 1.4301). عدد ۱ نمایانگر فولاد و عدد ۴ نشان‌دهنده فولاد زنگ‌نزن آلیاژی با بیش از ۱۰.۵ درصد کروم است. کارخانجات اروپایی و قطعه‌سازان عمدتاً از این استاندارد استفاده می‌کنند.
          </p>
        </div>

        <div class="bg-[#0c0c0e] border border-white/5 rounded-2xl p-6">
          <h3 class="text-base font-black text-white mb-3 text-amber-400">استاندارد صنعتی ژاپن (JIS)</h3>
          <p class="text-xs text-zinc-400 leading-relaxed text-justify">
            در استاندارد ژاپن، مقاطع استنلس استیل با پیشوند <strong>SUS</strong> (مخفف Steel Use Stainless) نام‌گذاری می‌شوند؛ مثلاً SUS 304 یا SUS 316. بسیاری از ماشین‌آلات صنعتی وارداتی از شرق آسیا دارای این کدهای نام‌گذاری هستند.
          </p>
        </div>
      </section>

      <!-- پرسش‌های متداول در خصوص استانداردهای استیل -->
      <section class="border-t border-white/10 pt-12">
        <h3 class="text-xl md:text-2xl font-black text-white mb-6">پرسش‌های متداول استانداردهای استیل</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-[#0c0c0e] border border-white/5 p-6 rounded-2xl">
            <h4 class="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <span class="text-[#ff477e] font-black">؟</span>
              تفاوت استاندارد 304 و 304L چیست؟
            </h4>
            <p class="text-xs text-zinc-400 leading-relaxed text-justify">
              حرف L مخفف Low Carbon (کربن حداکثر ۰.۰۳٪) است. کربن پایین مانع از رسوب کاربید کروم در مرزدانه‌ها حین جوشکاری می‌شود و نیازی به آنیل مجدد قطعه پس از جوشکاری نیست.
            </p>
          </div>

          <div class="bg-[#0c0c0e] border border-white/5 p-6 rounded-2xl">
            <h4 class="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <span class="text-[#ff477e] font-black">؟</span>
              چگونه گواهی تست کارخانه (MTC) را بررسی کنیم؟
            </h4>
            <p class="text-xs text-zinc-400 leading-relaxed text-justify">
              سرتیفیکیت معتبر (MTC) باید حاوی شماره Heat Number هک‌شده روی بار، درصد دقیق عناصر شیمیایی (Cr, Ni, Mo, C)، آزمون کشش و سختی طبق استاندارد EN 10204 3.1 باشد.
            </p>
          </div>

          <div class="bg-[#0c0c0e] border border-white/5 p-6 rounded-2xl">
            <h4 class="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <span class="text-[#ff477e] font-black">؟</span>
              آیا کاتالوگ‌های دانلودی مهفا به‌روز هستند؟
            </h4>
            <p class="text-xs text-zinc-400 leading-relaxed text-justify">
              بله، تمامی جداول اوزان و ابعاد مطابق آخرین نسخه استانداردهای ASTM A240/A312 و جدول اشتال بین‌المللی با دقت متالورژیکی بالا تهیه و تایید شده‌اند.
            </p>
          </div>
        </div>
      </section>

      <!-- مودال نمایش، دریافت و پرینت سند مهندسی رسمی -->
      <div 
        v-if="activeModalCatalog"
        class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:static print:overflow-visible"
        @click.self="activeModal = null"
      >
        <div class="relative w-full max-w-5xl bg-[#f8fafc] text-slate-900 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col print:max-h-none print:shadow-none print:rounded-none print:overflow-visible">
          
          <!-- نوار ابزار بالای مودال (در حالت پرینت پنهان است) -->
          <div class="bg-[#0f172a] text-white px-4 md:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0 print:hidden border-b border-white/10">
            <div class="flex items-center gap-3">
              <span class="text-2xl">{{ activeModalCatalog.icon }}</span>
              <div>
                <h3 class="text-sm font-bold text-white line-clamp-1">{{ activeModalCatalog.title }}</h3>
                <span class="text-[11px] font-mono text-zinc-400">کد رسمی سند: {{ activeModalCatalog.docCode }} | نسخه چاپی A4</span>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button 
                @click="printDocument" 
                class="px-3.5 py-1.5 bg-[#84012B] hover:bg-[#a30034] text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow cursor-pointer"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                <span>چاپ سند / ذخیره PDF رسمی</span>
              </button>
              <a 
                :href="activeModalCatalog.downloadUrl" 
                target="_blank"
                class="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-zinc-200 hover:text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                title="باز کردن در صفحه مستقل"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                <span class="hidden sm:inline">صفحه مجزا</span>
              </a>
              <button 
                @click="activeModal = null" 
                class="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg text-lg transition-colors cursor-pointer"
                title="بستن"
              >
                ✕
              </button>
            </div>
          </div>

          <!-- محتوای برگه سند مهندسی (جهت مشاهده روی صفحه و پرینت مستقیم برگه A4 سفید) -->
          <div class="p-6 md:p-10 overflow-y-auto flex-1 printable-doc-sheet bg-white">
            <!-- سربرگ رسمی سند با مشخصات مهفا -->
            <div class="border-b-2 border-double border-[#84012B] pb-5 mb-6 flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <img src="/header-logo.webp" alt="استیل مهفا" class="h-12 object-contain" />
                <div>
                  <div class="text-base font-black text-[#84012B]">شرکت استیل مهفا</div>
                  <div class="text-[11px] text-slate-500 font-medium">واحد مهندسی و متالورژی | Mohafa Technical Data Sheet</div>
                </div>
              </div>
              <div class="text-center flex-1 hidden md:block">
                <h2 class="text-sm md:text-base font-black text-slate-900">{{ activeModalCatalog.title }}</h2>
                <span class="text-xs text-slate-500">{{ activeModalCatalog.subtitle }}</span>
              </div>
              <div class="text-left font-mono text-[10px] sm:text-[11px] text-slate-600 leading-tight">
                <div>Doc No: <strong>{{ activeModalCatalog.docCode }}</strong></div>
                <div>Rev: 2026/04</div>
                <div>Auth: Mohafa R&D</div>
                <div>Tel: 021-66393755</div>
              </div>
            </div>

            <!-- محتوای اختصاصی کاتالوگ ۱: وزن مقاطع -->
            <div v-if="activeModal === 'weights'" class="space-y-6">
              <div class="bg-rose-50 border border-rose-200 text-rose-900 p-4 rounded-xl text-xs md:text-sm leading-relaxed">
                <strong>فرمول‌های پایه محاسبه وزن مقاطع استنلس استیل (چگالی پایه ۷.۹۳ گرم بر سانتی‌متر مکعب):</strong><br>
                • وزن شیت ورق (کیلوگرم) = طول (m) × عرض (m) × ضخامت (mm) × ۷.۹۳ (برای استیل ۴۳۰ از ۷.۷۵ استفاده فرمایید)<br>
                • وزن شاخه ۶ متری لوله (کیلوگرم) = (قطر خارجی mm - ضخامت mm) × ضخامت mm × ۰.۱۴۹۵<br>
                • وزن شاخه ۶ متری میلگرد (کیلوگرم) = قطر (mm) × قطر (mm) × ۰.۰۳۷۴
              </div>

              <div>
                <h3 class="text-sm font-black text-slate-900 border-r-4 border-[#84012B] pr-2.5 mb-3">۱. جدول وزن هر شیت ورق استیل (ابعاد استاندارد کارخانه‌ای به کیلوگرم)</h3>
                <div class="overflow-x-auto">
                  <table class="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr class="bg-slate-100 text-slate-700">
                        <th class="border border-slate-300 p-2.5 font-bold">ضخامت (mm)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ابعاد ۱×۲ متر</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ابعاد ۱.۲۵×۲.۵ متر</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ابعاد ۱.۵×۳ متر</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ابعاد ۱.۵×۶ متر</th>
                        <th class="border border-slate-300 p-2.5 font-bold">کاربرد متداول صنعتی</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 text-slate-800 font-mono text-[11px]">
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۰.۴ mm</td><td class="border border-slate-300 p-2">۶.۳۴ kg</td><td class="border border-slate-300 p-2">۹.۹۱ kg</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2 font-sans">دکوراسیون ظریف و روکش‌های سبک</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۰.۵ mm</td><td class="border border-slate-300 p-2">۷.۹۳ kg</td><td class="border border-slate-300 p-2">۱۲.۳۹ kg</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2 font-sans">روکش یخچال، تابلو و نمای مدرن</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۰.۶ mm</td><td class="border border-slate-300 p-2">۹.۵۲ kg</td><td class="border border-slate-300 p-2">۱۴.۸۷ kg</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2 font-sans">درب آسانسور و کانال‌سازی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۰.۸ mm</td><td class="border border-slate-300 p-2">۱۲.۶۹ kg</td><td class="border border-slate-300 p-2">۱۹.۸۳ kg</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2">-</td><td class="border border-slate-300 p-2 font-sans">مخازن سبک، هود و آشپزخانه صنعتی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۱.۰ mm</td><td class="border border-slate-300 p-2">۱۵.۸۶ kg</td><td class="border border-slate-300 p-2">۲۴.۷۸ kg</td><td class="border border-slate-300 p-2">۳۵.۶۹ kg</td><td class="border border-slate-300 p-2">۷۱.۳۷ kg</td><td class="border border-slate-300 p-2 font-sans">سینک صنعتی، بدنه دستگاه لبنی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۱.۲۵ mm</td><td class="border border-slate-300 p-2">۱۹.۸۳ kg</td><td class="border border-slate-300 p-2">۳۰.۹۸ kg</td><td class="border border-slate-300 p-2">۴۴.۶۱ kg</td><td class="border border-slate-300 p-2">۸۹.۲۱ kg</td><td class="border border-slate-300 p-2 font-sans">مخازن تحت فشار ملایم و فیلترها</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۱.۵ mm</td><td class="border border-slate-300 p-2">۲۳.۷۹ kg</td><td class="border border-slate-300 p-2">۳۷.۱۷ kg</td><td class="border border-slate-300 p-2">۵۳.۵۳ kg</td><td class="border border-slate-300 p-2">۱۰۷.۰۶ kg</td><td class="border border-slate-300 p-2 font-sans">مخازن دارویی و فرآیندی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۲.۰ mm</td><td class="border border-slate-300 p-2">۳۱.۷۲ kg</td><td class="border border-slate-300 p-2">۴۹.۵۶ kg</td><td class="border border-slate-300 p-2">۷۱.۳۷ kg</td><td class="border border-slate-300 p-2">۱۴۲.۷۴ kg</td><td class="border border-slate-300 p-2 font-sans">پایه سازه‌های استیل، دیگ بخار</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۲.۵ mm</td><td class="border border-slate-300 p-2">۳۹.۶۵ kg</td><td class="border border-slate-300 p-2">۶۱.۹۵ kg</td><td class="border border-slate-300 p-2">۸۹.۲۱ kg</td><td class="border border-slate-300 p-2">۱۷۸.۴۳ kg</td><td class="border border-slate-300 p-2 font-sans">شاسی ماشین‌آلات مواد غذایی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۳.۰ mm</td><td class="border border-slate-300 p-2">۴۷.۵۸ kg</td><td class="border border-slate-300 p-2">۷۴.۳۴ kg</td><td class="border border-slate-300 p-2">۱۰۷.۰۶ kg</td><td class="border border-slate-300 p-2">۲۱۴.۱۱ kg</td><td class="border border-slate-300 p-2 font-sans">مخازن اسید، کفپوش‌های صنعتی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۴.۰ mm</td><td class="border border-slate-300 p-2">۶۳.۴۴ kg</td><td class="border border-slate-300 p-2">۹۹.۱۲ kg</td><td class="border border-slate-300 p-2">۱۴۲.۷۴ kg</td><td class="border border-slate-300 p-2">۲۸۵.۴۸ kg</td><td class="border border-slate-300 p-2 font-sans">صنایع نفت، گاز و پتروشیمی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۵.۰ mm</td><td class="border border-slate-300 p-2">۷۹.۳۰ kg</td><td class="border border-slate-300 p-2">۱۲۳.۹۱ kg</td><td class="border border-slate-300 p-2">۱۷۸.۴۳ kg</td><td class="border border-slate-300 p-2">۳۵۶.۸۵ kg</td><td class="border border-slate-300 p-2 font-sans">فلنج‌ها، راکتورهای شیمیایی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">۶.۰ mm</td><td class="border border-slate-300 p-2">۹۵.۱۶ kg</td><td class="border border-slate-300 p-2">۱۴۸.۶۹ kg</td><td class="border border-slate-300 p-2">۲۱۴.۱۱ kg</td><td class="border border-slate-300 p-2">۴۲۸.۲۲ kg</td><td class="border border-slate-300 p-2 font-sans">مخازن سنگین کرایوژنیک</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 class="text-sm font-black text-slate-900 border-r-4 border-[#84012B] pr-2.5 mb-3">۲. جدول وزن و ضخامت لوله‌های استیل طبق استاندارد ASME B36.19 (شاخه ۶ متری)</h3>
                <div class="overflow-x-auto">
                  <table class="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr class="bg-slate-100 text-slate-700">
                        <th class="border border-slate-300 p-2.5 font-bold">سایز نامی</th>
                        <th class="border border-slate-300 p-2.5 font-bold">قطر خارجی</th>
                        <th class="border border-slate-300 p-2.5 font-bold">رده Sch 10 (وزن شاخه)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">رده Sch 40 (وزن شاخه)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">رده Sch 80 (وزن شاخه)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">تحمل فشار تقریبی</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 text-slate-800 font-mono text-[11px]">
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">1/2 اینچ</td><td class="border border-slate-300 p-2">۲۱.۳ mm</td><td class="border border-slate-300 p-2">۶.۰۶ kg (ضخامت 2.11)</td><td class="border border-slate-300 p-2">۷.۷۴ kg (ضخامت 2.77)</td><td class="border border-slate-300 p-2">۹.۸۴ kg (ضخامت 3.73)</td><td class="border border-slate-300 p-2 font-sans">۱۵۰ تا ۳۰۰ PSI</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">3/4 اینچ</td><td class="border border-slate-300 p-2">۲۶.۷ mm</td><td class="border border-slate-300 p-2">۷.۸۰ kg (ضخامت 2.11)</td><td class="border border-slate-300 p-2">۱۰.۲۶ kg (ضخامت 2.87)</td><td class="border border-slate-300 p-2">۱۳.۳۸ kg (ضخامت 3.91)</td><td class="border border-slate-300 p-2 font-sans">۱۵۰ تا ۳۰۰ PSI</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">1 اینچ</td><td class="border border-slate-300 p-2">۳۳.۴ mm</td><td class="border border-slate-300 p-2">۱۲.۷۲ kg (ضخامت 2.77)</td><td class="border border-slate-300 p-2">۱۵.۲۴ kg (ضخامت 3.38)</td><td class="border border-slate-300 p-2">۱۹.۷۴ kg (ضخامت 4.55)</td><td class="border border-slate-300 p-2 font-sans">۳۰۰ تا ۶۰۰ PSI</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">1 1/4 اینچ</td><td class="border border-slate-300 p-2">۴۲.۲ mm</td><td class="border border-slate-300 p-2">۱۶.۳۸ kg (ضخامت 2.77)</td><td class="border border-slate-300 p-2">۲۰.۶۴ kg (ضخامت 3.56)</td><td class="border border-slate-300 p-2">۲۷.۱۸ kg (ضخامت 4.85)</td><td class="border border-slate-300 p-2 font-sans">۳۰۰ تا ۶۰۰ PSI</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">1 1/2 اینچ</td><td class="border border-slate-300 p-2">۴۸.۳ mm</td><td class="border border-slate-300 p-2">۱۸.۹۶ kg (ضخامت 2.77)</td><td class="border border-slate-300 p-2">۲۴.۶۶ kg (ضخامت 3.68)</td><td class="border border-slate-300 p-2">۳۲.۹۴ kg (ضخامت 5.08)</td><td class="border border-slate-300 p-2 font-sans">۳۰۰ تا ۶۰۰ PSI</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">2 اینچ</td><td class="border border-slate-300 p-2">۶۰.۳ mm</td><td class="border border-slate-300 p-2">۲۳.۹۴ kg (ضخامت 2.77)</td><td class="border border-slate-300 p-2">۳۳.۱۲ kg (ضخامت 3.91)</td><td class="border border-slate-300 p-2">۴۵.۶۰ kg (ضخامت 5.54)</td><td class="border border-slate-300 p-2 font-sans">۶۰۰ PSI به بالا</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">3 اینچ</td><td class="border border-slate-300 p-2">۸۸.۹ mm</td><td class="border border-slate-300 p-2">۳۹.۳۶ kg (ضخامت 3.05)</td><td class="border border-slate-300 p-2">۶۸.۸۲ kg (ضخامت 5.49)</td><td class="border border-slate-300 p-2">۹۳.۰۶ kg (ضخامت 7.62)</td><td class="border border-slate-300 p-2 font-sans">خطوط فرآیندی پتروشیمی</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-sans font-bold">4 اینچ</td><td class="border border-slate-300 p-2">۱۱۴.۳ mm</td><td class="border border-slate-300 p-2">۵۱.۰۰ kg (ضخامت 3.05)</td><td class="border border-slate-300 p-2">۹۷.۹۲ kg (ضخامت 6.02)</td><td class="border border-slate-300 p-2">۱۳۵.۹۰ kg (ضخامت 8.56)</td><td class="border border-slate-300 p-2 font-sans">پایپینگ پالایشگاهی سنگین</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- محتوای اختصاصی کاتالوگ ۲: ماتریس استانداردهای استیل -->
            <div v-else-if="activeModal === 'standards_matrix'" class="space-y-6">
              <div class="bg-blue-50 border border-blue-200 text-blue-900 p-4 rounded-xl text-xs md:text-sm leading-relaxed">
                <strong>نحوه تطبیق کدهای استاندارد بین‌المللی:</strong><br>
                • سیستم آمریکایی <strong>AISI / ASTM</strong>: متداول‌ترین سیستم نام‌گذاری در بازار فولاد ایران.<br>
                • سیستم آلمانی <strong>Werkstoff-Nr. (W.Nr)</strong>: استاندارد فنی ساخت قطعات در صنعت خودرو و پتروشیمی اروپا.<br>
                • سیستم صنعتی ژاپن <strong>JIS</strong>: استاندارد تجهیزات آسیای شرقی با پیشوند SUS.
              </div>

              <div>
                <h3 class="text-sm font-black text-slate-900 border-r-4 border-[#84012B] pr-2.5 mb-3">ماتریس تطبیقی گریدهای اصلی استنلس استیل</h3>
                <div class="overflow-x-auto">
                  <table class="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr class="bg-slate-100 text-slate-700">
                        <th class="border border-slate-300 p-2.5 font-bold">کد آمریکا (AISI)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">متریال آلمان (W.Nr)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">اروپا (DIN EN)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ژاپن (JIS)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ساختار</th>
                        <th class="border border-slate-300 p-2.5 font-bold">ترکیب شاخص</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 text-slate-800 font-mono text-[11px]">
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">304</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4301</td><td class="border border-slate-300 p-2">X5CrNi18-10</td><td class="border border-slate-300 p-2">SUS 304</td><td class="border border-slate-300 p-2 font-sans">آستنیتی (نگیر)</td><td class="border border-slate-300 p-2 font-sans">18% Cr - 8% Ni</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">304L</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4306 / 1.4307</td><td class="border border-slate-300 p-2">X2CrNi18-9</td><td class="border border-slate-300 p-2">SUS 304L</td><td class="border border-slate-300 p-2 font-sans">آستنیتی (نگیر)</td><td class="border border-slate-300 p-2 font-sans">کربن زیر 0.03% (جوشکاری)</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">316</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4401</td><td class="border border-slate-300 p-2">X5CrNiMo17-12-2</td><td class="border border-slate-300 p-2">SUS 316</td><td class="border border-slate-300 p-2 font-sans">آستنیتی (نگیر)</td><td class="border border-slate-300 p-2 font-sans">17% Cr - 12% Ni - 2.5% Mo</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">316L</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4404</td><td class="border border-slate-300 p-2">X2CrNiMo17-12-2</td><td class="border border-slate-300 p-2">SUS 316L</td><td class="border border-slate-300 p-2 font-sans">آستنیتی (نگیر)</td><td class="border border-slate-300 p-2 font-sans">ضد اسید کربن پایین</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">321</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4541</td><td class="border border-slate-300 p-2">X6CrNiTi18-10</td><td class="border border-slate-300 p-2">SUS 321</td><td class="border border-slate-300 p-2 font-sans">آستنیتی (نگیر)</td><td class="border border-slate-300 p-2 font-sans">تثبیت‌شده با Ti (دمای 800°C)</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">310S</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4845</td><td class="border border-slate-300 p-2">X8CrNi25-21</td><td class="border border-slate-300 p-2">SUS 310S</td><td class="border border-slate-300 p-2 font-sans">نسوز</td><td class="border border-slate-300 p-2 font-sans">25% Cr - 20% Ni (نسوز 1150°C)</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">430</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4016</td><td class="border border-slate-300 p-2">X6Cr17</td><td class="border border-slate-300 p-2">SUS 430</td><td class="border border-slate-300 p-2 font-sans">فریتی (بگیر)</td><td class="border border-slate-300 p-2 font-sans">17% Cr بدون نیکل (اقتصادی)</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">201</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4372</td><td class="border border-slate-300 p-2">X12CrMnNiN17-7-5</td><td class="border border-slate-300 p-2">SUS 201</td><td class="border border-slate-300 p-2 font-sans">آستنیتی</td><td class="border border-slate-300 p-2 font-sans">منگنز بالا / نیکل کم</td></tr>
                      <tr><td class="border border-slate-300 p-2 font-bold font-sans">2205</td><td class="border border-slate-300 p-2 text-[#84012B] font-bold">1.4462</td><td class="border border-slate-300 p-2">X2CrNiMoN22-5-3</td><td class="border border-slate-300 p-2">SUS 329J3L</td><td class="border border-slate-300 p-2 font-sans">داپلکس</td><td class="border border-slate-300 p-2 font-sans">استحکام مکانیکی دو برابر</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- محتوای اختصاصی کاتالوگ ۳: هندبوک مقاومت به خوردگی -->
            <div v-else-if="activeModal === 'corrosion'" class="space-y-6">
              <div class="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-xl text-xs md:text-sm leading-relaxed">
                <strong>شاخص مقاومت به خوردگی حفره‌ای (PREN):</strong><br>
                $PREN = \%Cr + 3.3 	imes (\%Mo) + 16 	imes (\%N)$<br>
                • استیل ۳۰۴: PREN حدود ۱۸ تا ۲۰ (محیط‌های کم‌کلر و آب شیرین)<br>
                • استیل ۳۱۶: PREN حدود ۲۳ تا ۲۵ (محیط‌های کلریدی، ساحلی و آب دریا)<br>
                • سوپر داپلکس ۲۵۰۷: PREN بالای ۴۲ (سخت‌ترین شرایط اسیدی و پتروشیمی)
              </div>

              <div>
                <h3 class="text-sm font-black text-slate-900 border-r-4 border-[#84012B] pr-2.5 mb-3">جدول مقاومت شیمیایی در برابر واکنش‌گرهای پرکاربرد صنعتی</h3>
                <div class="overflow-x-auto">
                  <table class="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr class="bg-slate-100 text-slate-700">
                        <th class="border border-slate-300 p-2.5 font-bold">محیط شیمیایی و اسید</th>
                        <th class="border border-slate-300 p-2.5 font-bold">استیل ۳۰۴</th>
                        <th class="border border-slate-300 p-2.5 font-bold">استیل ۳۱۶</th>
                        <th class="border border-slate-300 p-2.5 font-bold">استیل ۳۱۰s نسوز</th>
                        <th class="border border-slate-300 p-2.5 font-bold">توصیه مهندسی مهفا</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 text-slate-800 text-[11px]">
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-sans">اسید استیک (سرکه صنعتی و خوراکی)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">عالی (🟢)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">عالی (🟢)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">عالی (🟢)</td>
                        <td class="border border-slate-300 p-2 font-sans">استیل ۳۰۴ کاملاً اقتصادی و بدون تغییر طعم غذاست.</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-sans">آب دریا و محیط‌های نمکی کلردار</td>
                        <td class="border border-slate-300 p-2 text-amber-700 font-bold bg-amber-50">حفره‌دار می‌شود (🟡)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">عالی تا 25°C (🟢)</td>
                        <td class="border border-slate-300 p-2 text-amber-700 font-bold bg-amber-50">متوسط (🟡)</td>
                        <td class="border border-slate-300 p-2 font-sans">در ساحل دریا و آب شور الزاماً از ۳۱۶ یا ۲۲۰۵ استفاده کنید.</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-sans">اسید نیتریک (اکسیدکننده قوی)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">بسیار عالی (🟢)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">بسیار عالی (🟢)</td>
                        <td class="border border-slate-300 p-2 text-emerald-700 font-bold bg-emerald-50">فوق‌العاده (🟢)</td>
                        <td class="border border-slate-300 p-2 font-sans">بهترین گزینه برای اسید نیتریک استیل ۳۰۴L یا ۳۰۴ است.</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-sans">اسید سولفوریک (غیر اکسیدکننده)</td>
                        <td class="border border-slate-300 p-2 text-rose-700 font-bold bg-rose-50">تخریب شدید (🔴)</td>
                        <td class="border border-slate-300 p-2 text-amber-700 font-bold bg-amber-50">غلظت پایین سرد (🟡)</td>
                        <td class="border border-slate-300 p-2 text-rose-700 font-bold bg-rose-50">نامناسب (🔴)</td>
                        <td class="border border-slate-300 p-2 font-sans">برای اسید سولفوریک داغ فقط آلیاژ 904L یا Hastelloy توصیه می‌شود.</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-sans">اسید کلریدریک (جوهر نمک)</td>
                        <td class="border border-slate-300 p-2 text-rose-700 font-bold bg-rose-50">خوردگی آنی (🔴)</td>
                        <td class="border border-slate-300 p-2 text-rose-700 font-bold bg-rose-50">حفره‌دار شدید (🔴)</td>
                        <td class="border border-slate-300 p-2 text-rose-700 font-bold bg-rose-50">نامناسب (🔴)</td>
                        <td class="border border-slate-300 p-2 font-sans">هیچ گرید استاندارد استیل در برابر جوهر نمک غلیظ دوام ندارد.</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-sans">مواد شوینده کلردار و وایتکس</td>
                        <td class="border border-slate-300 p-2 text-rose-700 font-bold bg-rose-50">لکه‌دار و سوراخ (🔴)</td>
                        <td class="border border-slate-300 p-2 text-amber-700 font-bold bg-amber-50">حداکثر 200ppm (🟡)</td>
                        <td class="border border-slate-300 p-2 text-amber-700 font-bold bg-amber-50">متوسط (🟡)</td>
                        <td class="border border-slate-300 p-2 font-sans">پس از ضدعفونی سطوح باید بلافاصله شستشو با آب انجام گیرد.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- محتوای اختصاصی کاتالوگ ۴: مشخصات سطوح و تلورانس‌ها -->
            <div v-else-if="activeModal === 'finishes'" class="space-y-6">
              <div class="bg-purple-50 border border-purple-200 text-purple-900 p-4 rounded-xl text-xs md:text-sm leading-relaxed">
                <strong>استاندارد زبری سطح Ra (Roughness Average):</strong><br>
                زبری سطح با شاخص Ra به میکرومتر (µm) سنجیده می‌شود. هرچه Ra کمتر باشد، چسبندگی باکتری، آلودگی و رسوبات شیمیایی به حداقل می‌رسد.
              </div>

              <div>
                <h3 class="text-sm font-black text-slate-900 border-r-4 border-[#84012B] pr-2.5 mb-3">مشخصات پرداخت‌های سطحی استنلس استیل طبق ASTM A480</h3>
                <div class="overflow-x-auto">
                  <table class="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr class="bg-slate-100 text-slate-700">
                        <th class="border border-slate-300 p-2.5 font-bold">کد سطح</th>
                        <th class="border border-slate-300 p-2.5 font-bold">نام تجاری پرداخت</th>
                        <th class="border border-slate-300 p-2.5 font-bold">میانگین زبری (Ra)</th>
                        <th class="border border-slate-300 p-2.5 font-bold">روش فرآوری در خط نورد</th>
                        <th class="border border-slate-300 p-2.5 font-bold">کاربردهای اصلی</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 text-slate-800 text-[11px]">
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-mono">No.1 (1D)</td>
                        <td class="border border-slate-300 p-2 font-bold font-sans">مات نورد گرم</td>
                        <td class="border border-slate-300 p-2 font-mono">۳ تا ۶ µm</td>
                        <td class="border border-slate-300 p-2 font-sans">نورد گرم، آنیل و اسیدشویی شیمیایی</td>
                        <td class="border border-slate-300 p-2 font-sans">مخازن صنعتی سنگین، سازه‌های فلزی، خطوط لوله پتروشیمی</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-mono">2B</td>
                        <td class="border border-slate-300 p-2 font-bold font-sans">مات صیقلی نورد سرد</td>
                        <td class="border border-slate-300 p-2 font-mono">۰.۱ تا ۰.۵ µm</td>
                        <td class="border border-slate-300 p-2 font-sans">نورد سرد، آنیل، اسیدشویی و پاس پوسته نهایی (Skin Pass)</td>
                        <td class="border border-slate-300 p-2 font-sans">صنایع لبنی، داروسازی، مخازن شراب و سرکه، کارخانجات غذایی</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-mono">BA (2R)</td>
                        <td class="border border-slate-300 p-2 font-bold font-sans">براق درخشان (Bright Annealed)</td>
                        <td class="border border-slate-300 p-2 font-mono">۰.۰۵ تا ۰.۱ µm</td>
                        <td class="border border-slate-300 p-2 font-sans">آنیل در کوره اتمسفر کنترل‌شده هیدروژن بدون اکسیداسیون</td>
                        <td class="border border-slate-300 p-2 font-sans">لوازم خانگی (اجاق گاز، ماشین ظرفشویی)، قطعات لوکس خودرو</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-mono">No.4</td>
                        <td class="border border-slate-300 p-2 font-bold font-sans">خش‌دار صنعتی (Satin / Hairline)</td>
                        <td class="border border-slate-300 p-2 font-mono">۰.۲ تا ۰.۶ µm</td>
                        <td class="border border-slate-300 p-2 font-sans">سنباده‌زنی یک‌جهته با تسمه سنباده مش ۱۵۰ الی ۲۴۰</td>
                        <td class="border border-slate-300 p-2 font-sans">کابین آسانسور، درب اتوماتیک، هود آشپزخانه، پله‌برقی، نمای مدرن</td>
                      </tr>
                      <tr>
                        <td class="border border-slate-300 p-2 font-bold font-mono">No.8 (8K)</td>
                        <td class="border border-slate-300 p-2 font-bold font-sans">سوپر میرور (Super Mirror)</td>
                        <td class="border border-slate-300 p-2 font-mono">کمتر از ۰.۰۲ µm</td>
                        <td class="border border-slate-300 p-2 font-sans">پولیش مکانیکی فوق‌العاده با خمیر آلومینا بدون خط و خش</td>
                        <td class="border border-slate-300 p-2 font-sans">آینه‌های ایمنی نشکن، المان‌های معماری دکوراتیو لوکس</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- پاورقی رسمی سند -->
            <div class="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
              <div>شرکت استیل مهفا - مرجع واردات و توزیع مقاطع استنلس استیل</div>
              <div>تهران، بازار آهن شادآباد | ۰۲۱-۶۶۳۹۳۷۵۵ | mohafa.com</div>
              <div>گواهی فنی معتبر</div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </main>
</template>

<style scoped>
@media print {
  /* مخفی کردن کامل ساختار اصلی سایت در حالت پرینت */
  header, nav, section, footer {
    display: none !important;
  }
  
  body, html {
    background-color: #ffffff !important;
    color: #000000 !important;
  }
  
  .print\:hidden {
    display: none !important;
  }
  
  .printable-doc-sheet {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
    background: #ffffff !important;
    color: #000000 !important;
  }
  
  table {
    border-collapse: collapse !important;
    width: 100% !important;
    font-size: 8.5pt !important;
  }
  
  th, td {
    border: 1px solid #94a3b8 !important;
    padding: 4px 6px !important;
    color: #000000 !important;
  }
  
  th {
    background-color: #f1f5f9 !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
}
</style>
