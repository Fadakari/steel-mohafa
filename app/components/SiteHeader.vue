<script setup lang="ts">
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)
const isDesktopProductsHovered = ref(false)
const isMobileProductsOpen = ref(false)
const isDesktopToolsHovered = ref(false)

// گرفتن داینامیک دسته‌ها از دیتابیس
const { data: categories } = await useFetch('/api/categories')

// مدیریت باز و بسته بودن زیردسته‌ها در موبایل
const openMobileSubcategories = ref<Record<number, boolean>>({})

const toggleMobileSubcategory = (id: number) => {
  openMobileSubcategories.value[id] = !openMobileSubcategories.value[id]
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  isMobileProductsOpen.value = false
  isDesktopToolsHovered.value = false
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-[#050505]/90 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
    <nav itemscope itemtype="https://schema.org/SiteNavigationElement" aria-label="منوی اصلی" class="max-w-7xl mx-auto px-4 md:px-6 h-[80px] flex items-center justify-between">
      
      <NuxtLink to="/" class="flex items-center gap-2 z-50" aria-label="صفحه اصلی استیل مهفا">
        <NuxtImg src="/header-logo.webp" alt="لوگوی مهفا" width="158" height="105" class="brand-logo w-auto h-15"
          format="webp"
          quality="90"
          loading="eager"
          fetchpriority="high"
          decoding="async" />
        <span class="text-xl font-black text-white tracking-tight">استیل مهفا</span>
      </NuxtLink>

      <ul class="hidden md:flex items-center gap-8 h-full">
        <li itemprop="name">
          <NuxtLink itemprop="url" to="/" class="text-sm font-bold text-zinc-300 hover:text-white transition-colors">خانه</NuxtLink>
        </li>
        
        <li 
          class="h-full flex items-center relative"
          @mouseenter="isDesktopProductsHovered = true"
          @mouseleave="isDesktopProductsHovered = false"
        >
          <button type="button" class="cursor-pointer text-sm font-bold text-zinc-300 hover:text-white transition-colors flex items-center gap-1">
            <span itemprop="name">محصولات</span>
            <svg class="w-4 h-4 transition-transform duration-300" :class="isDesktopProductsHovered ? 'rotate-180 text-[#ff477e]' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </button>

          <!-- مگامنوی بهینه‌شده: عرض ۸۰۰ پیکسل، سه ستونه، همراه با محدودیت ارتفاع -->
          <Transition name="dropdown">
            <div v-show="isDesktopProductsHovered" class="absolute top-[70px] right-0 w-[800px] max-h-[calc(100vh-90px)] overflow-y-auto custom-scrollbar bg-[#0a0a0c]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-6 cursor-default">
              
              <div class="mb-5 border-b border-white/5 pb-4 flex justify-between items-center shrink-0">
                <span class="text-zinc-400 text-xs font-mono">دسته‌بندی جامع محصولات</span>
                <NuxtLink itemprop="url" to="/category/ورق-استیل" class="inline-flex items-center gap-1 text-sm font-black text-white hover:text-[#ff477e] transition-colors">
                  <span>مشاهده همه محصولات</span>
                  <span>⟵</span>
                </NuxtLink>
              </div>
              
              <!-- تغییر به ۳ ستون برای کاهش شدید ارتفاع -->
              <ul class="grid grid-cols-3 gap-x-6 gap-y-5">
                <li v-for="cat in categories" :key="cat.id" itemprop="name" class="flex flex-col">
                  <NuxtLink 
                    itemprop="url" 
                    :to="`/category/${cat.slug}`" 
                    class="text-sm font-bold text-zinc-100 hover:text-[#ff477e] transition-colors mb-1.5 inline-block"
                  >
                    {{ cat.name }}
                  </NuxtLink>
                  
                  <ul v-if="cat.children && (cat.children as any[]).length > 0" class="flex flex-col gap-1">
                    <li v-for="child in (cat.children as any[])" :key="child.id" itemprop="name">
                      <NuxtLink 
                        itemprop="url" 
                        :to="`/category/${cat.slug}/${child.slug}`" 
                        class="text-xs font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 before:content-[''] before:w-1 before:h-1 before:bg-zinc-700 before:rounded-full hover:before:bg-[#84012B]"
                      >
                        {{ child.name }}
                      </NuxtLink>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </Transition>
        </li>

        <li itemprop="name">
          <NuxtLink itemprop="url" to="/blog" class="text-sm font-bold text-zinc-300 hover:text-white transition-colors">وبلاگ</NuxtLink>
        </li>
        <li itemprop="name">
          <NuxtLink itemprop="url" to="/about" class="text-sm font-bold text-zinc-300 hover:text-white transition-colors">درباره ما</NuxtLink>
        </li>
        <li itemprop="name">
          <NuxtLink itemprop="url" to="/contact" class="text-sm font-bold text-zinc-300 hover:text-white transition-colors">تماس با ما</NuxtLink>
        </li>
        <li 
          class="h-full flex items-center relative"
          @mouseenter="isDesktopToolsHovered = true"
          @mouseleave="isDesktopToolsHovered = false"
        >
          <button 
            type="button" 
            class="cursor-pointer text-xs font-bold text-white transition-all py-2 px-3.5 bg-[#84012B]/40 hover:bg-[#84012B] border border-[#ff477e]/40 rounded-lg flex items-center gap-1.5 shadow-[0_2px_10px_rgba(132,1,43,0.3)]"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-[#ff477e] animate-pulse"></span>
            <span>ابزارهای مهندسی</span>
            <svg class="w-3.5 h-3.5 transition-transform duration-200" :class="isDesktopToolsHovered ? 'rotate-180 text-[#ff477e]' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </button>

          <Transition name="dropdown">
            <div 
              v-show="isDesktopToolsHovered" 
              class="absolute top-[68px] left-0 w-80 bg-[#0a0a0c]/98 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-3.5 cursor-default z-50"
            >
              <div class="px-2.5 py-1.5 border-b border-white/5 mb-2 flex items-center justify-between">
                <span class="text-[11px] font-mono text-zinc-400 font-bold uppercase tracking-wider">Engineering Suite</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#ff477e]/15 text-[#ff477e] border border-[#ff477e]/20 font-bold">آنلاین و رایگان</span>
              </div>

              <div class="flex flex-col gap-1.5">
                <NuxtLink 
                  to="/calculator" 
                  class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  @click="isDesktopToolsHovered = false"
                >
                  <div class="w-9 h-9 rounded-xl bg-[#84012B]/20 border border-[#ff477e]/30 flex items-center justify-center shrink-0 text-base group-hover:scale-110 transition-transform">
                    📐
                  </div>
                  <div>
                    <div class="text-xs font-bold text-white group-hover:text-[#ff477e] transition-colors flex items-center gap-1.5">
                      <span>محاسبه‌گر وزن استیل</span>
                      <span class="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-amber-300 font-mono">v2.1</span>
                    </div>
                    <p class="text-[11px] text-zinc-400 leading-snug mt-0.5">محاسبه آنلاین وزن ورق، لوله، قوطی و میلگرد</p>
                  </div>
                </NuxtLink>

                <NuxtLink 
                  to="/comparator" 
                  class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  @click="isDesktopToolsHovered = false"
                >
                  <div class="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 text-base group-hover:scale-110 transition-transform">
                    ⚖️
                  </div>
                  <div>
                    <div class="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                      <span>مقایسه‌گر تعاملی آلیاژها</span>
                      <span class="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-bold">جدید</span>
                    </div>
                    <p class="text-[11px] text-zinc-400 leading-snug mt-0.5">آنالیز و مقایسه ۳۰۴، ۳۱۶، ۳۱۰s، ۴۳۰ و ۲۰۱</p>
                  </div>
                </NuxtLink>

                <NuxtLink 
                  to="/standards" 
                  class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                  @click="isDesktopToolsHovered = false"
                >
                  <div class="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 text-base group-hover:scale-110 transition-transform">
                    📚
                  </div>
                  <div>
                    <div class="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                      <span>استانداردها و دانلود کاتالوگ</span>
                      <span class="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">PDF</span>
                    </div>
                    <p class="text-[11px] text-zinc-400 leading-snug mt-0.5">جدول ASTM به DIN و جدول اشتال اختصاصی</p>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </li>
      </ul>

      <div class="flex items-center gap-4 z-50">
        <NuxtLink to="/contact" class="hidden lg:block px-4 py-2.5 text-zinc-300 hover:text-white text-sm font-bold transition-colors">
          استعلام آنلاین
        </NuxtLink>

        <a href="tel:02166393755" class="hidden md:flex items-center gap-2 px-5 py-2.5 bg-[#84012B] hover:bg-[#a30034] text-white text-sm font-bold rounded-lg transition-all shadow-[0_4px_14px_0_rgba(132,1,43,0.39)] group">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
          <span dir="ltr">۰۲۱ - ۶۶۳۹ ۳۷۵۵</span>
        </a>

        <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden p-2 text-white relative w-10 h-10 focus:outline-none bg-white/5 rounded-lg" aria-label="منوی موبایل">
          <div class="absolute left-1/2 top-1/2 block w-5 -translate-x-1/2 -translate-y-1/2 transform">
            <span aria-hidden="true" :class="{'rotate-45': isMobileMenuOpen, '-translate-y-1.5': !isMobileMenuOpen}" class="block absolute h-0.5 w-5 bg-current transform transition duration-300 ease-in-out rounded-full"></span>
            <span aria-hidden="true" :class="{'opacity-0': isMobileMenuOpen }" class="block absolute h-0.5 w-5 bg-current transform transition duration-300 ease-in-out rounded-full"></span>
            <span aria-hidden="true" :class="{'-rotate-45': isMobileMenuOpen, 'translate-y-1.5': !isMobileMenuOpen}" class="block absolute h-0.5 w-5 bg-current transform transition duration-300 ease-in-out rounded-full"></span>
          </div>
        </button>
      </div>
    </nav>

    <!-- منوی موبایل (فول‌اسکرین) -->
    <Transition name="mobile-menu">
      <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 z-40 bg-[#050505] overflow-y-auto pt-[80px] pb-12 min-h-screen">
        <!-- یک بلاکر رنگی ثابت برای بالای منو تا آیتم‌ها موقع اسکرول برن زیرش و کثیف دیده نشه -->
        <div class="fixed top-0 left-0 right-0 h-[80px] bg-[#050505] z-10 border-b border-white/10"></div>
        
        <ul class="flex flex-col p-6 gap-2 relative z-0">
          <li>
            <NuxtLink to="/" class="mobile-link block py-3 text-lg font-bold text-zinc-200 border-b border-white/5" @click="closeMobileMenu">خانه</NuxtLink>
          </li>
          
          <li>
            <button @click="isMobileProductsOpen = !isMobileProductsOpen" class="mobile-link w-full flex items-center justify-between py-3 text-lg font-bold text-zinc-200 border-b border-white/5">
              <span>محصولات</span>
              <svg class="w-5 h-5 transition-transform duration-300" :class="isMobileProductsOpen ? 'rotate-180 text-[#ff477e]' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            
            <Transition name="accordion">
              <ul v-show="isMobileProductsOpen" class="bg-[#0a0a0c] rounded-lg mt-2 border border-white/10 overflow-hidden">
                <li>
                  <NuxtLink to="/category/ورق-استیل" class="block py-4 px-4 text-sm font-black text-white bg-[#84012B] shadow-[0_4px_14px_0_rgba(132,1,43,0.39)]" @click="closeMobileMenu">
                    مشاهده همه محصولات ⟵
                  </NuxtLink>
                </li>
                
                <li v-for="cat in categories" :key="cat.id" class="border-b border-white/5 last:border-none">
                  <button @click="toggleMobileSubcategory(cat.id)" class="w-full flex items-center justify-between px-4 py-3.5 group">
                    <span class="text-sm font-bold text-zinc-300 group-hover:text-white transition-colors">
                      {{ cat.name }}
                    </span>
                    <svg v-if="cat.children && (cat.children as any[]).length > 0" class="w-4 h-4 text-zinc-400 transition-transform duration-300" :class="openMobileSubcategories[cat.id] ? 'rotate-180 text-[#ff477e]' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  
                  <Transition name="accordion">
                    <ul v-show="openMobileSubcategories[cat.id]" class="bg-[#050505]/50 pb-2 flex flex-col">
                      <li>
                        <NuxtLink :to="`/category/${cat.slug}`" class="block py-2.5 pr-6 pl-4 text-xs font-bold text-[#ff477e] hover:text-white transition-colors" @click="closeMobileMenu">
                          مشاهده همه {{ cat.name }} ⟵
                        </NuxtLink>
                      </li>
                      <li v-for="child in (cat.children as any[])" :key="child.id">
                        <NuxtLink :to="`/category/${cat.slug}/${child.slug}`" class="block py-2 pr-8 pl-4 text-xs font-medium text-zinc-400 hover:text-white transition-colors before:content-['•'] before:text-zinc-400 before:ml-2" @click="closeMobileMenu">
                          {{ child.name }}
                        </NuxtLink>
                      </li>
                    </ul>
                  </Transition>
                </li>
              </ul>
            </Transition>
          </li>

          <li>
            <NuxtLink to="/blog" class="mobile-link block py-3 text-lg font-bold text-zinc-200 border-b border-white/5" @click="closeMobileMenu">وبلاگ</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about" class="mobile-link block py-3 text-lg font-bold text-zinc-200 border-b border-white/5" @click="closeMobileMenu">درباره ما</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact" class="mobile-link block py-3 text-lg font-bold text-zinc-200" @click="closeMobileMenu">تماس با ما</NuxtLink>
          </li>
        </ul>

        <!-- جعبه‌ابزار مهندسی در موبایل -->
        <div class="mx-6 my-2 p-4 bg-[#0a0a0c] rounded-2xl border border-white/10 shadow-lg">
          <span class="text-xs font-mono text-[#ff477e] font-bold block mb-3">⚡ جعبه‌ابزار و استانداردهای مهندسی:</span>
          <div class="flex flex-col gap-2">
            <NuxtLink 
              to="/calculator" 
              class="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white transition-colors" 
              @click="closeMobileMenu"
            >
              <span class="flex items-center gap-2.5">
                <span class="text-base">📐</span>
                <span>محاسبه‌گر آنلاین وزن استیل</span>
              </span>
              <span class="text-[#ff477e] font-mono">⟵</span>
            </NuxtLink>

            <NuxtLink 
              to="/comparator" 
              class="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white transition-colors" 
              @click="closeMobileMenu"
            >
              <span class="flex items-center gap-2.5">
                <span class="text-base">⚖️</span>
                <span>مقایسه‌گر تعاملی آلیاژها (304 vs 316)</span>
              </span>
              <span class="text-cyan-400 font-mono">⟵</span>
            </NuxtLink>

            <NuxtLink 
              to="/standards" 
              class="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white transition-colors" 
              @click="closeMobileMenu"
            >
              <span class="flex items-center gap-2.5">
                <span class="text-base">📚</span>
                <span>مرجع استانداردها و کاتالوگ‌ها (ASTM/DIN)</span>
              </span>
              <span class="text-emerald-400 font-mono">⟵</span>
            </NuxtLink>
          </div>
        </div>

        <div class="px-6 mt-4 flex flex-col gap-3">
          <a href="tel:02166393755" class="block w-full py-4 text-center bg-[#84012B] text-white font-bold rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-2" @click="closeMobileMenu">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            تماس مستقیم با دفتر
          </a>
          <NuxtLink to="/contact" class="block w-full py-4 text-center bg-white/5 text-white border border-white/10 font-bold rounded-xl active:scale-95 transition-transform" @click="closeMobileMenu">
            اطلاعات تماس و استعلام آنلاین
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.brand-logo{
  filter:
    drop-shadow(0 2px 5px rgba(142, 141, 141, 0.35))
    drop-shadow(0 0 7px rgba(177,15,79,.18));
    transition: all 0.5 ease;
}
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease-in-out;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease;
  max-height: 800px;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #3f3f46;
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #84012B;
}
</style>
