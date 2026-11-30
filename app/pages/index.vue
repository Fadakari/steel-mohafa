<template>
  <main class="bg-[#050505] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#84012b7a]">
    
    <section class="relative min-h-[85vh] flex flex-col justify-center pt-24 pb-12">
      
      <div class="absolute mt-30 z-0 pointer-events-none">
        <picture class="block w-full h-full">
          <source media="(max-width: 767px)" :srcset="img('/hero-mobile.webp', { width: 768, format: 'webp', quality: 80 })">
          <NuxtImg 
            src="/hero-bg.webp" 
            alt="استیل مهفا مرجع تخصصی خرید و قیمت روز ورق و لوله استیل در ایران" 
            title="استیل مهفا - فروشنده و تامین‌کننده بی‌واسطه فولاد ضد زنگ"
            class="w-full h-full object-cover object-left opacity-80"
            format="webp"
            quality="90"
            sizes="1vw"
            fetchpriority="high"
          />
        </picture>
        <div class="absolute inset-0 bg-gradient-to-l from-[#050505ee] via-[#050505]/90 to-transparent"></div>

        <div class="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent"></div>
      </div>

      <div class="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        
        <div class="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-right mt-12 lg:mt-0">
          
          <div 
            ref="heroTagsRef" 
            :class="['flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6 transition-all duration-1000 ease-out', 
                     isHeroTagsVisible ? 'opacity-100 translate-y-0' : (isFirstLoad ? 'opacity-0 translate-y-12' : 'opacity-0 -translate-y-12')]"
          >
            <span class="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs font-medium rounded-full">تامین مستقیم</span>
            <span class="px-3 py-1 bg-[#84012B]/20 border border-[#84012B]/30 text-[#ff477e] text-xs font-medium rounded-full flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-[#ff477e] animate-pulse"></span>
              قیمت لحظه‌ای
            </span>
          </div>

          <h1 
            ref="heroTitleRef" 
            :class="['text-4xl md:text-5xl lg:text-[3.5rem] font-black tracking-tight text-white leading-tight mb-6 transition-all duration-1000 ease-out delay-100', 
                     isHeroTitleVisible ? 'opacity-100 translate-y-0' : (isFirstLoad ? 'opacity-0 translate-y-12' : 'opacity-0 -translate-y-12')]"
          >
            تامین پایدار <span class="text-transparent text-4xl bg-clip-text bg-gradient-to-l pb-2 from-[#84012B] to-[#ff477e] selection:bg-[#84012b7a]">ورق و لوله استیل</span>
            بدون واسطه‌ در ایران
          </h1>

          <p 
            ref="heroDescRef" 
            :class="['text-base md:text-lg text-gray-400 max-w-xl leading-relaxed mb-10 transition-all duration-1000 ease-out delay-200', 
                     isHeroDescVisible ? 'opacity-100 translate-y-0' : (isFirstLoad ? 'opacity-0 translate-y-12' : 'opacity-0 -translate-y-12')]"
          >
            استیل مهفا، مرجع تخصصی تامین انواع مقاطع استنلس استیل دکوراتیو و صنعتی (گرید ۳۰۴، ۳۱۶ و...). با ضمانت اصالت آلیاژ، بارگیری مستقیم از انبار تهران (شادآباد) و استعلام قیمت لحظه‌ای بازار استیل.
          </p>

          <div 
            ref="heroBtnsRef" 
            :class="['flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto transition-all duration-1000 ease-out delay-300', 
                     isHeroBtnsVisible ? 'opacity-100 translate-y-0' : (isFirstLoad ? 'opacity-0 translate-y-12' : 'opacity-0 -translate-y-12')]"
          >
            <NuxtLink to="/category/ورق-استیل" class="w-full sm:w-auto px-8 py-3.5 bg-[#84012B] hover:bg-[#a30034] text-white text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#84012B]/20">
              مشاهده محصولات
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </NuxtLink>
            
            <NuxtLink to="/calculator" class="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white/20 hover:bg-white/5 text-white text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
              محاسبه‌گر وزن
            </NuxtLink>
          </div>
          
        </div>
      </div>
    </section>

    <section class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pb-24 -mt-10 lg:-mt-20">
      <div class="bg-[#09090b66] lg:backdrop-blur-xl backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl opacity-0 animate-fade-in animation-delay-800 relative overflow-hidden">

        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#84012B] to-transparent opacity-50"></div>

        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-white/5 pb-4">
          <div>
            <h2 class="text-xl font-bold text-white flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              تابلوی معاملات زنده
            </h2>
            <p class="text-xs text-gray-400 mt-1">آخرین به‌روزرسانی: نرخ روز بازار استیل و مبادی واردات</p>
          </div>
          <button class="text-xs font-medium text-[#ff477e] hover:text-white transition-colors flex items-center gap-1">
            مشاهده لیست کامل
            <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-white/5">
          <div v-for="product in products" :key="product.id" class="flex flex-col pt-4 md:pt-0 md:px-6">
            <span class="text-gray-400 text-sm mb-2">{{ product.name }}</span>
            <div class="flex items-end gap-2 mb-1">
              <span class="text-3xl font-mono font-bold text-white tracking-tight">{{ product.price.toLocaleString('fa-IR') }}</span>
              <span class="text-gray-400 text-xs mb-1">تومان / کیلو</span>
            </div>

            <span :class="['text-xs pb-3 font-medium flex items-center gap-1', product.trend === 'up' ? 'text-green-400' : product.trend === 'down' ? 'text-red-400' : 'text-gray-400']">
              <svg v-if="product.trend !== 'stable'" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path v-if="product.trend === 'up'" fill-rule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clip-rule="evenodd" />
                <path v-else fill-rule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clip-rule="evenodd" />
              </svg>
              {{ product.trend === 'up' ? product.priceDiffPercentage + '% افزایش' : product.trend === 'down' ? product.priceDiffPercentage + '% کاهش' : 'بدون تغییر' }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- بخش ابزارهای تعاملی مهندسی و استانداردهای مهفا (Interactive Engineering Suite) -->
    <section class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pb-20">
      <div class="bg-gradient-to-b from-[#0c0c0e] to-[#070709] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-96 h-96 bg-[#84012B]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/10 relative z-10">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff477e]/10 border border-[#ff477e]/25 text-[#ff477e] text-xs font-mono font-bold mb-3">
              ⚡ INTERACTIVE ENGINEERING WORKBENCH
            </div>
            <h2 class="text-2xl md:text-4xl font-black text-white tracking-tight">
              میز ابزارهای آنلاین و <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ff477e] to-[#ff8fa3]">استانداردهای مهندسی</span>
            </h2>
            <p class="text-zinc-400 text-sm max-w-2xl mt-2 leading-relaxed">
              ابزارهای محاسباتی دقیق، تحلیل شانه به شانه ترکیبات شیمیایی و کاتالوگ‌های مرجع جهت تصمیم‌گیری سریع خریداران و مهندسان صنایع.
            </p>
          </div>

          <div class="text-xs font-mono text-zinc-400 hidden lg:block shrink-0">
            توسعه‌یافته در دپارتمان متالورژی مهفا
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          
          <!-- کارت ۱: ماشین حساب وزن -->
          <NuxtLink 
            to="/calculator"
            class="group bg-[#050505] border border-white/10 hover:border-[#ff477e]/50 p-6 md:p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden hover:-translate-y-1 shadow-lg"
          >
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#84012B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div>
              <div class="w-14 h-14 rounded-2xl bg-[#84012B]/15 border border-[#ff477e]/30 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
                📐
              </div>
              <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-mono text-[#ff477e] font-bold">CALCULATOR v2.1</span>
              </div>
              <h3 class="text-xl font-black text-white mb-3 group-hover:text-[#ff477e] transition-colors">
                محاسبه‌گر وزن و قیمت استیل
              </h3>
              <p class="text-xs md:text-sm text-zinc-400 leading-relaxed mb-6 text-justify">
                محاسبه لحظه‌ای وزن ورق شیت، رول، لوله‌های درزدار و مانیسمان، قوطی‌های دکوراتیو و میلگرد با فرمول‌های دقیق متالورژیکی و چگالی ۷.۹۳.
              </p>
            </div>

            <div class="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-zinc-300 group-hover:text-white">
              <span>ورود به ماشین‌حساب</span>
              <span class="text-[#ff477e] group-hover:translate-x-[-4px] transition-transform">⟵</span>
            </div>
          </NuxtLink>

          <!-- کارت ۲: مقایسه‌گر آلیاژها -->
          <NuxtLink 
            to="/comparator"
            class="group bg-[#050505] border border-white/10 hover:border-cyan-500/50 p-6 md:p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden hover:-translate-y-1 shadow-lg"
          >
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div>
              <div class="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
                ⚖️
              </div>
              <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-mono text-cyan-400 font-bold">COMPARATOR TOOL</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 font-bold">جدید</span>
              </div>
              <h3 class="text-xl font-black text-white mb-3 group-hover:text-cyan-400 transition-colors">
                مقایسه‌گر تعاملی آلیاژها
              </h3>
              <p class="text-xs md:text-sm text-zinc-400 leading-relaxed mb-6 text-justify">
                مقایسه شانه به شانه درصد عناصر Cr, Ni, Mo، تحمل حرارتی تا ۱۱۵۰ درجه، مقاومت اسیدی و نگیر/بگیر بودن گریدهای ۳۰۴، ۳۱۶، ۳۱۰s، ۴۳۰ و ۲۰۱.
              </p>
            </div>

            <div class="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-zinc-300 group-hover:text-white">
              <span>مقایسه هوشمند گریدهای استیل</span>
              <span class="text-cyan-400 group-hover:translate-x-[-4px] transition-transform">⟵</span>
            </div>
          </NuxtLink>

          <!-- کارت ۳: استانداردها و کاتالوگ‌ها -->
          <NuxtLink 
            to="/standards"
            class="group bg-[#050505] border border-white/10 hover:border-emerald-500/50 p-6 md:p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden hover:-translate-y-1 shadow-lg"
          >
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div>
              <div class="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">
                📚
              </div>
              <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-mono text-emerald-400 font-bold">STANDARDS & PDF</span>
              </div>
              <h3 class="text-xl font-black text-white mb-3 group-hover:text-emerald-400 transition-colors">
                مرجع استانداردها و دانلود کاتالوگ
              </h3>
              <p class="text-xs md:text-sm text-zinc-400 leading-relaxed mb-6 text-justify">
                ماتریس معادل‌سازی کدهای ASTM به DIN آلمان و JIS ژاپن همراه با دانلود کاتالوگ‌های جامع اوزان، ابعاد و هندبوک‌های مقاومت شیمیایی مهفا.
              </p>
            </div>

            <div class="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-zinc-300 group-hover:text-white">
              <span>مشاهده و دانلود کاتالوگ‌ها</span>
              <span class="text-emerald-400 group-hover:translate-x-[-4px] transition-transform">⟵</span>
            </div>
          </NuxtLink>

        </div>
      </div>
    </section>

    <section ref="advSectionRef" class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pb-16 overflow-hidden">
      
      <div :class="['mb-12 border-b-2 border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 transition-all duration-700 ease-out', isAdvVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12']">
        <div>
          <h2 class="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase mb-2">قدرتِ تامین <span class="text-[#ff477e]">مهفا</span></h2>
          <p class="text-zinc-400 font-mono text-sm tracking-widest uppercase">Industrial Supply Infrastructure</p>
        </div>
        <p class="text-gray-400 max-w-md text-sm leading-relaxed text-justify">
          ما صرفا یک واسطه نیستیم؛ استیل مهفا با اتصال مستقیم به شبکه واردکنندگان تراز اول و تامین بدون واسطه، ریسک خرید مقاطع استنلس استیل را برای پروژه‌های صنعتی و دکوراتیو به صفر رسانده است.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-1 !md:auto-rows-[350px] !sm:auto-rows-[350px] bg-white/5 p-1 rounded-xl">
        
        <article :class="['md:col-span-2 group bg-[#050505] p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-700', isAdvVisible ? 'opacity-100' : 'opacity-0']">
          <div class="absolute top-0 right-0 w-16 h-16 bg-[#84012B]/10 group-hover:bg-[#84012B]/20 border-l border-b border-white/5 transition-colors flex items-center justify-center">
             <span class="font-mono text-zinc-400 text-xs">01</span>
          </div>
          <div class="relative z-10">
            <h3 class="text-2xl font-black text-white mb-3 tracking-tight">کفِ قیمت بازار (بدون واسطه)</h3>
            <p class="text-zinc-400 text-sm leading-relaxed">
              تامین مستقیم <strong>ورق استیل، لوله و پروفیل</strong> از مبادی اصلی (واردکنندگان معتبر و برندهای برتر جهانی). با حذف واسطه‌ها، ما بهترین نرخ خروجی از انبار تهران (شادآباد) را برای خریدهای خرد و تناژ بالا تضمین می‌کنیم.
            </p>
          </div>
          <div class="h-1 w-0 bg-[#84012B] group-hover:w-full transition-all duration-500 absolute bottom-0 left-0"></div>
        </article>

        <article :class="['md:col-span-1 group bg-[#050505] p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-700 delay-100', isAdvVisible ? 'opacity-100' : 'opacity-0']">
          <div class="absolute top-0 right-0 w-12 h-12 bg-white/5 border-l border-b border-white/5 flex items-center justify-center">
             <span class="font-mono text-zinc-400 text-xs">02</span>
          </div>
          <div class="relative z-10 mt-auto">
            <h3 class="text-lg font-black text-white mb-2">تضمین متالورژی</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">ارائه <strong>سرتیفیکیت معتبر</strong> و آنالیز شیمیایی دقیق برای تمامی گریدهای ۳۰۴، ۳۱۶ و نسوز.</p>
          </div>
        </article>

        <article :class="['md:col-span-1 group bg-[#050505] p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-700 delay-200', isAdvVisible ? 'opacity-100' : 'opacity-0']">
          <div class="absolute top-0 right-0 w-12 h-12 bg-white/5 border-l border-b border-white/5 flex items-center justify-center">
             <span class="font-mono text-zinc-400 text-xs">03</span>
          </div>
          <div class="relative z-10 mt-auto">
            <h3 class="text-lg font-black text-white mb-2">تنوع مقاطع</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">پوشش کامل نیاز پروژه: از <strong>لوله مانیسمان</strong> تا ورق‌های دکوراتیو میرور و PVD.</p>
          </div>
        </article>

        <article :class="['md:col-span-4 group bg-[#050505] p-8 flex flex-col md:flex-row items-start md:items-center justify-between relative overflow-hidden transition-all duration-700 delay-300', isAdvVisible ? 'opacity-100' : 'opacity-0']">
          
          <div class="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>

          <div class="relative z-10 md:w-2/3">
            <h3 class="text-xl font-black text-white mb-2 uppercase tracking-wide">لجستیک یکپارچه و فاکتور رسمی</h3>
            <p class="text-zinc-400 text-sm leading-relaxed">
              صدور پیش‌فاکتور آنی، امکان تسویه حساب منعطف برای شرکت‌ها، و ارسال بار از انبار شادآباد با <strong>بیمه‌نامه معتبر باربری</strong> به سراسر کارخانجات و سایت‌های پروژه‌های ساختمانی ایران.
            </p>
          </div>
          
          <div class="relative z-10 mt-6 md:mt-0 shrink-0 border-r-4 border-[#84012B] pr-4">
             <span class="block text-3xl font-mono font-bold text-white tracking-tighter">100%</span>
             <span class="block text-xs font-bold text-zinc-400 uppercase tracking-widest mt-1">تضمین اصالت بار</span>
          </div>
        </article>

      </div>
    </section>

    <div 
      ref="marqueeRef" 
      class="w-full bg-[#050505] border-y border-white/5 py-4 overflow-hidden relative flex items-center mb-24" 
      dir="rtl"
    >
      <div class="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-[#050505] to-transparent z-10"></div>
      <div class="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-[#050505] to-transparent z-10"></div>
      
      <div class="flex animate-marquee-rtl whitespace-nowrap items-center">
        <div class="flex items-center justify-around w-max min-w-full gap-12 md:gap-24 px-8">
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-2 h-2 bg-[#84012B]"></span> فولاد مبارکه اصفهان</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-2 h-2 rounded-full bg-zinc-600"></span> مجتمع فولاد گیلان</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-1 h-4 bg-[#ff477e]"></span> لوله و پروفیل صفا</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-2 h-2 border border-zinc-600"></span> فولاد اکسین خوزستان</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="font-mono text-xs border border-zinc-600 px-1">TS</span> تیسکو (TISCO)</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="font-mono text-xs border border-[#84012B] px-1 text-[#ff477e]">YK</span> یوسکو (YUSCO)</span>
        </div>
        <div class="flex items-center justify-around w-max min-w-full gap-12 md:gap-24 px-8" aria-hidden="true">
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-2 h-2 bg-[#84012B]"></span> فولاد مبارکه اصفهان</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-2 h-2 rounded-full bg-zinc-600"></span> مجتمع فولاد گیلان</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-1 h-4 bg-[#ff477e]"></span> لوله و پروفیل صفا</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="w-2 h-2 border border-zinc-600"></span> فولاد اکسین خوزستان</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="font-mono text-xs border border-zinc-600 px-1">TS</span> تیسکو (TISCO)</span>
          <span class="text-zinc-400 font-bold text-lg md:text-xl tracking-wide flex items-center gap-3"><span class="font-mono text-xs border border-[#84012B] px-1 text-[#ff477e]">YK</span> یوسکو (YUSCO)</span>
        </div>
      </div>
    </div>

    <section class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-white/5">
      
      <div 
        ref="processTitleRef" 
        :class="['mb-16 border-r-4 border-[#84012B] pr-6 transition-all duration-700 ease-out', isProcessTitleVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12']"
      >
        <h2 class="text-3xl md:text-4xl font-black text-white mb-4 uppercase tracking-tighter">الگوریتم <span class="text-[#ff477e]">تامین و لجستیک</span></h2>
        <p class="text-zinc-400 max-w-2xl text-sm md:text-base leading-relaxed">
          تبدیل فرآیند سنتی خرید مقاطع استیل به یک فلوچارت مهندسی‌شده؛ از سورسینگ مستقیم از واردکنندگان تا تحویل در سایت پروژه با تاییدیه متالورژی.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        <div class="hidden md:block absolute top-[3rem] left-0 right-0 h-px border-t border-dashed border-white/20 -z-10"></div>
        
        <article 
          ref="step1Ref" 
          :class="['group bg-[#050505] border border-white/10 hover:border-[#84012B] p-8 transition-all duration-700 ease-out relative overflow-hidden', isStep1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24']"
        >
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#84012B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
            <span class="font-mono text-2xl font-black text-white">01</span>
            <div class="absolute -right-2 -top-2 w-4 h-4 border-t border-r border-[#ff477e]"></div>
          </div>
          <h3 class="text-xl font-black text-white mb-4">سورسینگ و کشف قیمت</h3>
          <p class="text-zinc-400 text-sm leading-relaxed text-justify">
            رصد لحظه‌ای <strong>نرخ روز ارز، بورس فلزات لندن (LME)</strong> و انبار واردکنندگان برای ارائه <strong>بهترین قیمت ورق و لوله استیل</strong> در تناژ درخواستی شما.
          </p>
        </article>

        <article 
          ref="step2Ref" 
          :class="['group bg-[#050505] border border-white/10 hover:border-blue-500/50 p-8 transition-all duration-700 ease-out relative overflow-hidden md:mt-8', isStep2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24']"
        >
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
            <span class="font-mono text-2xl font-black text-white">02</span>
            <div class="absolute -right-2 -top-2 w-4 h-4 border-t border-r border-blue-500"></div>
          </div>
          <h3 class="text-xl font-black text-white mb-4">تاییدیه کنترل کیفی (QC)</h3>
          <p class="text-zinc-400 text-sm leading-relaxed text-justify">
            تطبیق بار با استانداردهای ASTM. بررسی <strong>سرتیفیکیت کارخانه</strong> و تایید درصد عناصر (کروم و نیکل) پیش از اجازه بارگیری مقاطع.
          </p>
        </article>

        <article 
          ref="step3Ref" 
          :class="['group bg-[#050505] border border-white/10 hover:border-emerald-500/50 p-8 transition-all duration-700 ease-out relative overflow-hidden', isStep3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24']"
        >
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
            <span class="font-mono text-2xl font-black text-white">03</span>
            <div class="absolute -right-2 -top-2 w-4 h-4 border-t border-r border-emerald-500"></div>
          </div>
          <h3 class="text-xl font-black text-white mb-4">لجستیک و صدور فاکتور</h3>
          <p class="text-zinc-400 text-sm leading-relaxed text-justify">
            بسته‌بندی استاندارد، صدور <strong>فاکتور رسمی</strong>، و ارسال بار با ناوگان ترابری مجهز به همراه <strong>بیمه‌نامه معتبر</strong> تا سایت پروژه.
          </p>
        </article>

      </div>
    </section>

    <section class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-white/5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmZmZmYwNSIvPjwvc3ZnPg==')]">
      
      <div 
        ref="prodTitleRef" 
        :class="['mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 transition-all duration-700 ease-out', isProdTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12']"
      >
        <div>
          <h2 class="text-3xl md:text-5xl font-black text-white mb-2 tracking-tight uppercase">دپارتمان <span class="text-transparent bg-clip-text bg-gradient-to-l pb-2 from-[#84012B] to-[#ff477e]">فروش مقاطع</span></h2>
          <p class="text-zinc-400 font-mono text-sm uppercase tracking-widest">Stainless Steel Portfolio</p>
        </div>
        <NuxtLink to="/category/ورق-استیل/ورق-استیل-316" class="shrink-0 px-6 py-3 border border-white/20 text-white text-sm font-bold hover:bg-white/10 transition-colors flex items-center gap-2">
          کاتالوگ محصولات
          <span class="font-mono">→</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <div ref="card1Ref" :class="['group bg-[#050505] border border-white/10 hover:border-[#84012B] p-8 transition-all duration-500 relative flex flex-col', isCard1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24']">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
            <h3 class="text-2xl font-black text-white group-hover:text-[#ff477e] transition-colors"><NuxtLink to="/category/ورق-استیل">انواع ورق استیل</NuxtLink></h3>
            <span class="font-mono text-zinc-400 text-sm">CAT.01</span>
          </div>
          <p class="text-zinc-400 text-sm mb-6 flex-grow leading-relaxed">تامین شیت فابریک و رول استیل در ضخامت‌های ۰.۳ تا ۵۰ میل. تضمین سطح بدون تاب و خط و خش.</p>
          
          <ul class="flex flex-wrap gap-2 mt-auto">
            <li><NuxtLink to="/category/ورق-استیل/ورق-استیل-304" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">ورق ۳۰۴ (نگیر)</NuxtLink></li>
            <li><NuxtLink to="/category/ورق-استیل/ورق-استیل-316" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">ورق ۳۱۶ (ضد اسید)</NuxtLink></li>
            <li><NuxtLink to="/category/ورق-استیل/ورق-استیل-براق" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">ورق استیل براق</NuxtLink></li>
            <li><NuxtLink to="/category/ورق-استیل/ورق-استیل-430" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">ورق ۴۳۰ (بگیر)</NuxtLink></li>
          </ul>
        </div>

        <div ref="card2Ref" :class="['group bg-[#050505] border border-white/10 hover:border-[#84012B] p-8 transition-all duration-500 delay-100 relative flex flex-col', isCard2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24']">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
            <h3 class="text-2xl font-black text-white group-hover:text-[#ff477e] transition-colors"><NuxtLink to="/category/لوله-استیل">لوله استیل</NuxtLink></h3>
            <span class="font-mono text-zinc-400 text-sm">CAT.02</span>
          </div>
          <p class="text-zinc-400 text-sm mb-6 flex-grow leading-relaxed">انتقال ایمن سیالات. واردات مستقیم لوله‌های بدون درز و درزدار با سرتیفیکیت‌های تست فشار و کشش.</p>
          
          <ul class="flex flex-wrap gap-2 mt-auto">
            <li><NuxtLink to="/category/لوله-استیل/لوله-استیل-201" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">لوله استیل 201</NuxtLink></li>
            <li><NuxtLink to="/category/لوله-استیل/لوله-استیل-304" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">لوله استیل 304</NuxtLink></li>
            <li><NuxtLink to="/category/لوله-استیل/لوله-صنایع-غذایی" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">لوله صنایع غذایی (Food Grade)</NuxtLink></li>
            <li><NuxtLink to="/category/لوله-استیل/لوله-استیل-316" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">لوله استیل 316</NuxtLink></li>
          </ul>
        </div>

        <div ref="card3Ref" :class="['group bg-[#050505] border border-white/10 hover:border-[#84012B] p-8 transition-all duration-500 delay-200 relative flex flex-col', isCard3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24']">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
            <h3 class="text-2xl font-black text-white group-hover:text-[#ff477e] transition-colors"><NuxtLink to="/category/پروفیل-استیل">پروفیل استیل (Profiles)</NuxtLink></h3>
            <span class="font-mono text-zinc-400 text-sm">CAT.03</span>
          </div>
          <p class="text-zinc-400 text-sm mb-6 flex-grow leading-relaxed">قوطی و پروفیل‌های استیل با دقت ابعادی بالا. جوش‌پذیری عالی جهت استفاده در سازه‌ها و معماری مدرن.</p>
          
          <ul class="flex flex-wrap gap-2 mt-auto">
            <li><NuxtLink to="/category/پروفیل-استیل/پروفیل-استیل-201" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">پروفیل استیل 201</NuxtLink></li>
            <li><NuxtLink to="/category/پروفیل-استیل/پروفیل-استیل-304" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">پروفیل استیل 304</NuxtLink></li>
            <li><NuxtLink to="/category/پروفیل-استیل/پروفیل-استیل-دکوراتیو" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">پروفیل استیل دکوراتیو</NuxtLink></li>
            <li><NuxtLink to="/category/پروفیل-استیل/پروفیل-استیل-316" class="px-3 py-1 bg-white/5 hover:bg-[#84012B]/20 border border-white/5 hover:border-[#84012B]/50 text-zinc-300 text-xs font-bold transition-colors">پروفیل استیل 316</NuxtLink></li>
          </ul>
        </div>

      </div>
    </section>



    <section ref="trustSectionRef" class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-white/5 overflow-hidden">
      
      <div :class="['mb-16 text-center md:text-right transition-all duration-700 ease-out', isTrustVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12']">
        <h2 class="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
          پشت پرده‌ی <span class="text-[#aa0e3f]">استیل مهفا</span>
        </h2>
        <p class="text-zinc-400 max-w-2xl text-sm md:text-base leading-relaxed md:ml-auto">
          ما یک پلتفرم مجازی نیستیم؛ استیل مهفا مجموعه‌ای فیزیکی متشکل از انبارهای مجهز در بازار آهن و تیمی از مهندسین متالورژی است که از لحظه استعلام تا تخلیه بار در سایت، در کنار شما هستند.
        </p>
      </div>

      <!-- گالری نامنظم و صنعتی بنتو گرید -->
      <div class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-3 lg:gap-4 auto-rows-[190px] grid-flow-dense mb-10">

        <!-- ۱. تصویر اصلی انبار (باکس عریض ۴ ستونه) -->
        <div class="md:col-span-4 lg:col-span-4 md:row-span-2 relative group overflow-hidden rounded-xl border border-zinc-700/50 bg-[#08080a] shadow-lg">
          <NuxtImg 
            src="/images/gallery/Mohafa-Steel-Warehouse-Direct-stainless-steel-price-and-purchase-reference.webp"
            alt="انبار مرکزی مگاسنتر استیل مهفا - بزرگترین فروشنده لوله و مقاطع استیل در بازار آهن شادآباد" 
            title="انبار استیل مهفا - مرجع قیمت و خرید بی‌واسطه استنلس استیل"
            class="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <!-- گریدینت سبک که روی واترمارک پایین-چپ نیاید -->
          <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-[#050505]/30 to-[#050505]/80 pointer-events-none"></div>
          <div class="absolute top-4 right-4 text-right">
            <span class="px-2.5 py-1 bg-[#84012B] text-white text-[10px] font-bold rounded mb-1 inline-block border border-red-500/30 shadow-md">مگاسنتر شادآباد</span>
            <h3 class="text-base font-black text-white drop-shadow-md">انبار مرکزی لوله و مقاطع</h3>
          </div>
        </div>
      
        <!-- ۲. بارگیری جرثقیل (باکس بسیار بلند ۳ ردیفه جهت شکستن تقارن) -->
        <div class="md:col-span-2 lg:col-span-2 md:row-span-3 relative group overflow-hidden rounded-xl border border-zinc-700/50 bg-[#08080a] shadow-lg">
          <NuxtImg 
            src="/images/gallery/Steel-sheet-unloading-and-loading-equipment-at-Mohafa-Steel.webp" 
            alt="عملیات بارگیری سنگین کویل ورق استیل با جرثقیل در انبارهای شرکت استیل مهفا" 
            title="تجهیزات تخلیه و بارگیری ورق استیل در استیل مهفا"
            class="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#050505]/70 pointer-events-none"></div>
          <div class="absolute top-4 right-4 text-right">
            <span class="px-2 py-0.5 bg-zinc-800/80 backdrop-blur-md text-zinc-300 text-[10px] font-bold rounded border border-zinc-600 mb-1 inline-block">تجهیزات تخلیه</span>
            <h3 class="text-sm font-bold text-white">عملیات بارگیری سنگین</h3>
          </div>
        </div>
      
        <!-- ۳. درب طلایی دکوراتیو (باکس ۲ در ۲) -->
        <div class="md:col-span-2 lg:col-span-2 md:row-span-3 relative group overflow-hidden rounded-xl border border-amber-500/20 bg-[#08080a] shadow-lg">
          <NuxtImg 
            src="/images/gallery/Buy-Golden-Mirror-Decorative-Steel-Sheet-from-Mohafa-Steel.webp" 
            alt="فروش ورق استیل طلایی طرح‌دار میرور دکوراتیو با بهترین قیمت روز در استیل مهفا" 
            title="خرید ورق استیل دکوراتیو میرور طلایی از استیل مهفا"
            class="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-transparent pointer-events-none"></div>
          <div class="absolute top-4 right-4 text-right">
            <span class="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold rounded mb-1 inline-block">محصولات خاص</span>
            <h3 class="text-sm font-bold text-white">ورق استیل طلایی دکوراتیو</h3>
          </div>
        </div>
      
        <!-- ۴. دپوی کویل (باکس تک‌ردیفه افقی) -->
        <div class="md:col-span-2 lg:col-span-2 md:row-span-1 relative group overflow-hidden rounded-xl border border-zinc-700/50 bg-[#08080a]">
          <NuxtImg 
            src="/images/gallery/Steel-coil-and-roll-inventory-with-valid-certificates-Mohafa-Steel.webp" 
            alt="دپوی تخصصی کویل و رول استیل ۳۰۴ و ۳۱۶ در مرکز فروش استیل مهفا" 
            title="موجودی کویل و رول استیل با سرتیفیکیت معتبر - استیل مهفا"
            class="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-l from-[#050505]/80 via-transparent to-transparent pointer-events-none"></div>
          <div class="absolute bottom-3 right-3 text-right">
            <h3 class="text-xs font-bold text-white">دپوی تخصصی کویل و رول</h3>
          </div>
        </div>
      
        <!-- ۵. ناوگان حمل و نقل (باکس عریض پایین) -->
        <div class="md:col-span-1 lg:col-span-1 md:row-span-2 relative group overflow-hidden rounded-xl border border-zinc-700/50 bg-[#08080a]">
          <NuxtImg 
            src="/images/gallery/Mohafa-Steel-Transport-Fleet-is-sending-steel-sheet-cargo-to-industrial-projects-and-buyers.webp" 
            alt="ناوگان حمل و نقل استیل مهفا در حال ارسال محموله ورق استیل به پروژه‌های صنعتی و خریداران" 
            title="ارسال مستقیم و مطمئن مقاطع استیل از تهران به سراسر ایران"
            class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-transparent to-[#050505]/60 pointer-events-none"></div>
          <div class="absolute top-3 right-3 text-right">
            <h3 class="text-xs font-bold text-white">ناوگان حمل و ارسال کشوری</h3>
          </div>
        </div>
      
        <!-- ۶. بارگیری بندل (باکس مکمل) -->
        <div class="md:col-span-2 lg:col-span-3 md:row-span-2 relative group overflow-hidden rounded-xl border border-zinc-700/50 bg-[#08080a]">
          <NuxtImg 
            src="/images/gallery/Immediate-delivery-and-competitive-prices-for-all-types-of-stainless-steel-sections.webp" 
            alt="بسته‌بندی استاندارد و تحویل سریع محموله لوله و ورق استیل توسط فروشندگان استیل مهفا" 
            title="تحویل فوری و قیمت رقابتی انواع مقاطع استنلس استیل"
            class="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-transparent to-[#050505]/60 pointer-events-none"></div>
          <div class="absolute top-3 right-3 text-right">
            <h3 class="text-xs font-bold text-white">بسته‌بندی و تحویل استاندارد</h3>
          </div>
        </div>
      
      </div>

      <!-- کاروسل تیم فروش -->
      <div class="mb-32">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-white/5 pb-6 gap-6">
          <div>
            <h2 class="text-3xl font-black text-white mb-2">تیم مهندسی و فروش</h2>
            <p class="text-zinc-400 text-sm">ارتباط مستقیم با کارشناسان متالورژی استیل مهفا.</p>
          </div>
          
          <!-- فلش‌های ناوبری کاستوم -->
          <div class="flex items-center gap-3">
            <button aria-label="?????? ????" class="team-swiper-prev w-12 h-12 rounded-xl bg-[#0a0a0c] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#84012B] hover:border-[#84012B] transition-all duration-300 focus:outline-none">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
            <button aria-label="?????? ????" class="team-swiper-next w-12 h-12 rounded-xl bg-[#0a0a0c] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#84012B] hover:border-[#84012B] transition-all duration-300 focus:outline-none">
              <svg class="w-5 h-5 transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        </div>
        
        <LazyTeamSwiper />
      </div>
    </section>


    <section class="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-white/5">

      <div class="mb-12 border-r-4 border-[#84012B] pr-6">
        <h2 class="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
          داستان شکل‌گیری <span class="text-[#e73a71]">استیل مهفا</span>
        </h2>
        <p class="text-zinc-400 font-mono text-sm tracking-widest uppercase">Since 1387 — Steel Mohafa</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

        <div class="lg:col-span-2 space-y-6 text-zinc-400 text-sm md:text-base leading-loose text-justify">
          <p>
            ریشه‌های <strong class="text-white">استیل مهفا</strong> در قلب تپنده‌ی صنعت فولاد ایران، یعنی بازار آهن شادآباد شکل گرفت.
            ما از سال ۱۳۸۷ با هدفِ ایجاد شفافیت در قیمت‌گذاری و حذف دلالانِ واسطه، فعالیت خود را آغاز کردیم. در بازاری که اصالتِ آلیاژ
            همواره یک دغدغه است، ما با تکیه بر دانشِ مهندسیِ متالورژی، به واردکننده و توزیع‌کننده‌ی تخصصیِ
            <NuxtLink to="/category/ورق-استیل" class="text-[#ff477e] hover:text-white transition-colors font-bold">ورق، لوله و پروفیل استیل ۳۰۴ و ۳۱۶</NuxtLink> تبدیل شدیم.
          </p>
          <p>
            امروز، استیل مهفا با در اختیار داشتنِ انبارهای مجهز و شبکه‌ی تامینِ مستقیم از برترین کارخانجاتِ جهانی نظیر
            <strong class="text-white">YUSCO و TISCO</strong>، مرجعِ تامینِ متریالِ پروژه‌های پتروشیمی، صنایع دارویی، غذایی و
            ماشین‌سازیِ کشور است. تعهد ما ارائه‌ی بارهایی با سرتیفیکیت معتبر (MTC) و آنالیزِ شیمیاییِ دقیق است تا امنیتِ سازه‌های شما تضمین شود.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-[#09090b] border border-white/5 rounded-2xl p-5 text-center hover:border-[#84012B]/50 transition-colors">
            <span class="block text-3xl font-mono font-black text-white">1398</span>
            <span class="block text-xs text-zinc-400 mt-1">سال تاسیس</span>
          </div>
          <div class="bg-[#09090b] border border-white/5 rounded-2xl p-5 text-center hover:border-[#84012B]/50 transition-colors">
            <span class="block text-3xl font-mono font-black text-white">MTC</span>
            <span class="block text-xs text-zinc-400 mt-1">سرتیفیکیت معتبر</span>
          </div>
          <div class="bg-[#09090b] border border-white/5 rounded-2xl p-5 text-center hover:border-[#84012B]/50 transition-colors">
            <span class="block text-lg font-mono font-black text-white">YUSCO/TISCO</span>
            <span class="block text-xs text-zinc-400 mt-1">تامین مستقیم کارخانه</span>
          </div>
          <div class="bg-[#09090b] border border-white/5 rounded-2xl p-5 text-center hover:border-[#84012B]/50 transition-colors">
            <span class="block text-3xl font-mono font-black text-white">304/316</span>
            <span class="block text-xs text-zinc-400 mt-1">گریدهای تخصصی</span>
          </div>
        </div>

      </div>
    </section>


    <section ref="faqSectionRef" class="relative z-20 max-w-4xl mx-auto px-6 py-24">
      <div :class="['mb-16 text-center transition-all duration-700 ease-out', isFaqSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12']">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-4">پاسخ به ابهامات شما</h2>
        <p class="text-gray-400">مهم‌ترین سوالات خریداران صنعتی و همکاران بازار آهن</p>
      </div>
    
      <div class="space-y-4">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          :class="[
            'bg-[#09090b] border transition-all duration-[600ms] ease-out rounded-2xl overflow-hidden', 
            isFaqSectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12',
            activeFaq === index ? 'border-[#84012B]/50 shadow-[0_0_20px_rgba(132,1,43,0.1)]' : 'border-white/5'
          ]"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >
          <div @click="toggleFaq(index)" class="group flex justify-between items-center p-6 cursor-pointer text-white font-bold text-base md:text-lg hover:bg-white/5 transition-colors relative">
            <span class="relative z-10 flex items-center gap-3">
              <span :class="['w-2 h-2 rounded-full transition-colors shrink-0', activeFaq === index ? 'bg-[#ff477e]' : 'bg-gray-600']"></span>
              <h3 class="m-0 p-0 text-base md:text-lg">{{ faq.question }}</h3>
            </span>
            <span :class="['transition-transform duration-500 text-2xl relative z-10 shrink-0 ml-2', activeFaq === index ? 'rotate-45 text-[#ff477e]' : 'text-gray-400 group-hover:text-white']">+</span>
          </div>
          <div :class="['faq-custom-grid', activeFaq === index ? 'is-open' : '']">
            <div class="overflow-hidden">
              <p class="px-6 pb-6 text-gray-400 text-sm md:text-base leading-relaxed border-t border-white/5 pt-4 mt-2 mx-6">
                {{ faq.answer }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
      <div class="bg-[#09090b]/50 border border-white/5 rounded-3xl p-6 md:p-10 relative overflow-hidden transition-all duration-500 hover:border-white/10 shadow-2xl">
        
        <div class="flex items-center gap-3 mb-8">
          <div class="w-2 h-10 bg-gradient-to-b from-[#84012B] to-[#ff477e] rounded-full shadow-[0_0_15px_rgba(132,1,43,0.5)]"></div>
          <h2 class="text-2xl md:text-3xl font-black text-white leading-tight">قیمت روز و خرید بی‌واسطه استنلس استیل؛ مرجع تخصصی فولاد ضد زنگ</h2>
        </div>

        <!-- کانتینر متن با قابلیت باز و بسته شدن -->
        <div :class="['relative transition-all duration-[800ms] overflow-hidden', isSeoTextExpanded ? 'max-h-[2500px]' : 'max-h-[160px]']">
          
          <div class="text-zinc-400 text-sm md:text-base leading-loose space-y-7 text-justify pb-12">
            <p>
              صنعت فولاد نیازمند شفافیت در قیمت‌گذاری و تضمین اصالت متریال است. مجموعه <strong>استیل مهفا</strong> به عنوان یکی از مراجع اصلی تامین و توزیع مقاطع استنلس استیل در بازار آهن شادآباد و پامنار، بستری امن برای <strong>خرید ورق استیل</strong>، لوله، پروفیل و اتصالات صنعتی فراهم کرده است. ما با حذف واسطه‌های سنتی، امکان استعلام لحظه‌ای <strong>قیمت روز استیل و آهن‌آلات</strong> را بر اساس نوسانات بازار فلزات، نرخ روز ارز و استعلام مستقیم از انبار واردکنندگان برای پیمانکاران، کارخانجات و کارگاه‌های تولیدی مهیا ساخته‌ایم.
            </p>
            
            <h3 class="text-xl font-bold text-zinc-200 mt-8 mb-4 border-b border-white/5 pb-2 inline-block">تنوع گریدها در خرید ورق استیل (شیت و رول)</h3>
            <p>
              تامین متریال پایه برای صنایع حساس نیازمند دقت متالورژیکی است. سبد محصولات ما شامل <NuxtLink to="/category/ورق-استیل/ورق-استیل-304" class="text-[#ff477e] hover:text-white transition-colors font-bold">ورق استیل ۳۰۴ (نگیر)</NuxtLink> به عنوان پرکاربردترین آلیاژ بازار، و <NuxtLink to="/category/ورق-استیل" class="text-[#ff477e] hover:text-white transition-colors font-bold">ورق استیل ۳۱۶ (ضد اسید)</NuxtLink> ویژه صنایع پتروشیمی، دارویی و محیط‌های خورنده می‌باشد. افزون بر این، گریدهای تخصصی نظیر <strong>ورق استیل نسوز ۳۰۹ و ۳۱۰</strong> (مقاوم تا دمای ۱۱۵۰ درجه) و گریدهای اقتصادی <strong>ورق ۲۰۱ و ۴۳۰ (بگیر)</strong> به صورت رول، شیت‌ فابریک و برشی با پرداخت‌های سطحی براق (BA)، مات (2B)، خش‌دار (No.4) و آینه‌ای (Mirror) قابل عرضه می‌باشند.
            </p>

            <h3 class="text-xl font-bold text-zinc-200 mt-8 mb-4 border-b border-white/5 pb-2 inline-block">پروفیل دکوراتیو و لوله استیل صنعتی</h3>
            <p>
              در معماری مدرن و سازه‌های دکوراتیو، کیفیت سطح و جوش‌پذیری حرف اول را می‌زند. استیل مهفا تنوع بی‌نظیری از <strong>پروفیل استیل دکوراتیو</strong> و لوله‌های درزدار را با روکش‌های تیتانیوم PVD در رنگ‌های طلایی، رزگلد، مشکی و برنز تامین می‌کند. همچنین در بخش انتقال سیالات تحت فشار، امکان تامین <strong>لوله مانیسمان استیل (بدون درز)</strong> در رده‌های ۱۰، ۴۰ و ۸۰ به همراه لوله‌های صنایع غذایی (پولیش دارویی) با تاییدیه سلامت و سرتیفیکیت معتبر فراهم است.
            </p>

            <h3 class="text-xl font-bold text-zinc-200 mt-8 mb-4 border-b border-white/5 pb-2 inline-block">اتصالات استیل و خدمات ارزش افزوده</h3>
            <p>
              تکمیل زنجیره تامین شما رسالت ماست. انواع <strong>اتصالات استیل جوشی و دنده‌ای</strong> (شامل زانو، سه‌راهی، فلنج، تبدیل و گسکت) با آلیاژهای منطبق بر استانداردهای ASTM و DIN در انبار ما موجود است. ما تنها یک فروشنده نیستیم؛ با ارائه خدمات ارزش افزوده نظیر <strong>برش لیزر CNC</strong>، نواربری (Slitting)، خدمات پولیش و روکش‌دار کردن مقاطع، متریال را دقیقاً مطابق نقشه‌های مهندسی شما آماده‌سازی و ارسال می‌کنیم. 
            </p>

            <div class="bg-white/5 border-l-2 border-[#84012B] p-4 rounded-r-lg mt-6">
              <strong class="text-white">لجستیک یکپارچه:</strong> تمامی سفارشات، پس از صدور پیش‌فاکتور و تاییدیه کنترل کیفیت (QC)، از انبارهای تهران بارگیری شده و همراه با فاکتور رسمی و بیمه‌نامه معتبر، در کوتاه‌ترین زمان به سراسر ایران ارسال می‌گردند.
            </div>
          </div>

          <!-- هاله محو‌کننده متن در حالت بسته -->
          <div v-show="!isSeoTextExpanded" class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent pointer-events-none"></div>
        </div>

        <!-- دکمه باز و بسته کردن -->
        <div class="mt-2 flex justify-center relative z-10">
          <button 
            @click="isSeoTextExpanded = !isSeoTextExpanded" 
            class="group flex items-center gap-2 text-sm font-bold text-zinc-300 hover:text-white bg-[#0a0a0c] hover:bg-[#84012B]/20 border border-white/10 hover:border-[#84012B]/50 px-8 py-3 rounded-full transition-all duration-300"
          >
            {{ isSeoTextExpanded ? 'بستن توضیحات' : 'مطالعه کامل درباره استیل مهفا' }}
            <svg :class="['w-4 h-4 transition-transform duration-500', isSeoTextExpanded ? 'rotate-180 text-[#ff477e]' : 'group-hover:translate-y-1 text-zinc-400']" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
        </div>
        
      </div>
    </section>

    <section class="max-w-4xl mx-auto px-6 pb-24">
      <div class="bg-gradient-to-br from-[#84012B] to-[#4a0017] rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>

        <div class="relative z-10">
          <h3 class="text-2xl md:text-4xl font-black text-white mb-6">همین حالا مشاوره رایگان بگیرید</h3>
          <p class="text-white/80 mb-10 text-lg">کارشناسان ما پشت خط هستند تا بهترین قیمت بازار را به شما اعلام کنند.</p>

          <div class="flex flex-col md:flex-row gap-6 justify-center mt-8">
            <a href="tel:02166393755" aria-label="تماس با دفتر فروش خط یک" class="flex items-center justify-center gap-3 px-8 py-4 bg-white text-[#ff477e] font-black rounded-xl text-xl hover:scale-105 transition-transform shadow-lg shadow-white/10">
              <svg class="w-6 h-6 animate-bounce" fill="currentColor" viewBox="0 0 24 24"><path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.2c-2.8-1.4-5.1-3.6-6.6-6.6l2.2-2.2c.3-.3.4-.7.2-1-.4-1.2-.6-2.4-.6-3.6 0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2 0 10.5 8.5 19 19 19 1.1 0 2-.9 2-2v-3.5c0-1.1-.9-2-2-2z"/></svg>
              <span dir="ltr">۰۲۱ - ۶۶۳۹ ۳۷۵۵</span>
            </a>
            <a href="tel:02166391417" aria-label="تماس با دفتر فروش خط دو" class="flex items-center justify-center gap-3 px-8 py-4 bg-white/10 text-white font-bold rounded-xl text-xl border border-white/20 hover:bg-white/20 transition-all">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.7 0-1 .2l-2.2 2.2c-2.8-1.4-5.1-3.6-6.6-6.6l2.2-2.2c.3-.3.4-.7.2-1-.4-1.2-.6-2.4-.6-3.6 0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2 0 10.5 8.5 19 19 19 1.1 0 2-.9 2-2v-3.5c0-1.1-.9-2-2-2z"/></svg>
              <span dir="ltr">۰۲۱ - ۶۶۳۹ ۱۴۱۷</span>
            </a>
          </div>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const img = useImage()
const isSeoTextExpanded = ref(false)

const teamMembers = ref([
  { id: 1, name: 'مریم مرادی', role: 'مدیر فروش ورق و مقاطع استیل', phone: '021-66391417', ext: '101', image: '/team/maryam-moradi-steel-sales-manager.webp' },
  { id: 2, name: 'حاج مالک فرخ نیا', role: 'مدیر فروش لوله و پروفیل', phone: '021-66391417', ext: '102', image: '/team/malek-farahnia-sales-manager.webp' },
  { id: 3, name: 'کیمیا نجف زاده', role: 'ورق استیل و مقاطع ضخیم بار', phone: '021-66391417', ext: '103', image: '/team/kimia-najafzadeh-heavy-sections-sales.webp' },
  { id: 4, name: 'ریحانه درخشان زاده', role: 'مدیر فروش ورق و مقاطع استیل', phone: '021-66391417', ext: '104', image: '/team/reyhaneh-derakhshanzadeh-sales-manager.webp' },
  { id: 5, name: 'افسانه مرادی', role: 'مدیر فروش ورق و مقاطع استیل', phone: '021-66391417', ext: '105', image: '/team/afsaneh-moradi-quality-control-manager.jpg' },
  { id: 6, name: 'حسابداری', role: 'حسابداری', phone: '021-66391417', ext: '201', image: '/header-logo.webp' },
  { id: 7, name: 'مدیریت', role: 'مدیریت', phone: '021-66391417', ext: '301 و 302', image: '/header-logo.webp' }
]);



// Observer برای انیمیشن بخش اعتماد
const trustSectionRef = ref(null)
const isTrustVisible = ref(false)


const faqs = ref([
  {
    question: 'قیمت ورق و لوله استیل در سایت به‌روز است یا نیاز به استعلام دارد؟',
    answer: 'با توجه به نوسانات لحظه‌ای نرخ ارز و قیمت روز بازار استیل، قیمت‌های تابلوی معاملات زنده استیل مهفا به صورت روزانه آپدیت می‌شوند. با این حال، برای ثبت سفارش نهایی و دریافت پیش‌فاکتور دقیق همراه با تخفیف تناژ، تماس با دفتر فروش الزامی است.'
  },
  {
    question: 'چطور از اصالت آلیاژ استیل (۳۰۴، ۳۱۶ و...) مطمئن شویم؟',
    answer: 'تمامی مقاطع استیل صنعتی و دکوراتیو در استیل مهفا همراه با سرتیفیکیت معتبر کارخانه (آنالیز شیمیایی) ارائه می‌شوند. همچنین امکان ارسال نمونه (Sample) برای تست در آزمایشگاه‌های متالورژی پیش از بارگیری اصلی فراهم است.'
  },
  {
    question: 'آیا استیل مهفا فروش خرد (شاخه‌ای یا برشی) هم دارد؟',
    answer: 'تمرکز اصلی ما بر روی تامین بار پروژه‌ها و فروش عمده (بندیلی و پالتی) است. اما در بخش مقاطع دکوراتیو (مثل لوله و پروفیل‌های طلایی و میرور)، امکان فروش شاخه‌ای برای همکاران و کارگاه‌ها وجود دارد.'
  },
  {
    question: 'شرایط تسویه حساب و پرداخت برای پروژه‌های بزرگ چگونه است؟',
    answer: 'تسویه حساب به صورت نقدی پیش از بارگیری انجام می‌شود. برای شرکت‌های معتبر و پروژه‌های ملی، پس از اعتبارسنجی مالی، امکان عقد قرارداد با شرایط پرداخت مرحله‌ای (چک صیادی معتبر) قابل مذاکره می‌باشد.'
  },
  {
    question: 'تفاوت ورق استیل ۳۰۴ و ۳۱۶ در چیست و کدام را بخرم؟',
    answer: 'گرید ۳۰۴ (نگیر) پرکاربردترین استیل بازار برای محیط‌های معمولی است. اما گرید ۳۱۶ (ضد اسید) به دلیل داشتن مولیبدن، در برابر خوردگیِ اسیدی و محیط‌های دریایی مقاومت بسیار بالاتری دارد و برای صنایع پتروشیمی و غذایی حساس پیشنهاد می‌شود.'
  },
  {
    question: 'آیا خدمات برش لیزر، خم‌کاری و پولیش استیل هم انجام می‌دهید؟',
    answer: 'بله؛ استیل مهفا با در اختیار داشتن مجهزترین کارگاه‌های خدمات فولادی، تمامی درخواست‌های برش لیزر CNC، نواربری (Slitting)، روکش‌دار کردن ورق و پولیش مقاطع را با بالاترین دقت انجام می‌دهد.'
  },
  {
    question: 'ارسال بار به شهرستان‌ها چقدر زمان می‌برد؟',
    answer: 'پس از تایید مالی پیش‌فاکتور، فرآیند بارگیری از انبارهای تهران (شادآباد یا شورآباد) بلافاصله آغاز شده و از طریق معتبرترین باربری‌ها همراه با بیمه‌نامه رسمی، نهایتاً ظرف ۲۴ تا ۴۸ ساعت به تمام نقاط ایران ارسال می‌گردد.'
  }
])

const faqSchema = computed(() => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.value.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }
})

// اسکیمای سازمان (Organization) — پیوند رسمی نام فارسی/انگلیسی برند و لوگو به
// نمودار دانش گوگل (Knowledge Graph)؛ مهم‌ترین سیگنال برای شناسایی «استیل مهفا / Steel Mohafa»
// به‌عنوان یک برند مستقل، جدا از این‌که کاربر چه کلمه‌ای سرچ کرده.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "استیل مهفا",
  "alternateName": "Steel Mohafa",
  "url": "https://mohafa.com",
  "foundingDate": "2019",
  "logo": "https://mohafa.com/logo.png",
  "sameAs": [
    // TODO: هر پروفایل رسمی و فعال دیگری (لینکدین، آپارات، واتس‌اپ بیزینس و ...) را اضافه کنید
    "https://instagram.com/steelmahfa",
  ]
}

// اسکیمای وب‌سایت (WebSite) — هویت خودِ سایت را (مستقل از کسب‌وکار) به گوگل معرفی می‌کند
// و پیش‌نیاز نمایش Sitelinks در نتایج جست‌وجوی برند است.
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "استیل مهفا",
  "alternateName": "Steel Mohafa",
  "url": "https://mohafa.com"
  // اگر جست‌وجوی داخلی سایت دارید (مثلا /products?search=...) آدرس دقیقش را بگو
  // تا potentialAction (SearchAction) هم اضافه بشه؛ این باعث Sitelinks Search Box در گوگل می‌شود.
}

// اسکیمای شرکت و کسب‌وکار محلی (LocalBusiness) — منبع اصلی NAP (نام/آدرس/تلفن) برای
// نقشه گوگل و پنل اطلاعات محلی + کاتالوگ محصولات برای تقویت ربط موضوعی (topical relevance)
const localBusinessSchema = computed(() => {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "استیل مهفا",
    "alternateName": "Steel Mohafa",
    "description": "تامین‌کننده و فروشنده مستقیم ورق، لوله و پروفیل استنلس استیل (۳۰۴، ۳۱۶ و دکوراتیو) در ایران با ارسال به سراسر کشور.",
    "image": "https://mohafa.com/logo.png",
    "@id": "https://mohafa.com",
    "url": "https://mohafa.com",
    "telephone": "+982166393755",
    "areaServed": {
      "@type": "Country",
      "name": "Iran"
    },
    "knowsAbout": [
      "ورق استیل",
      "لوله استیل",
      "پروفیل استیل",
      "استنلس استیل 304",
      "استنلس استیل 316",
      "قیمت آهن‌آلات"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+982166393755",
        "contactType": "sales",
        "areaServed": "IR",
        "availableLanguage": ["fa"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+982166391417",
        "contactType": "sales",
        "areaServed": "IR",
        "availableLanguage": ["fa"]
      }
    ],
    "employee": teamMembers.value.map(member => ({
        "@type": "Person",
        "name": member.name,
        "jobTitle": member.role,
        "telephone": member.ext ? `${member.phone} ext. ${member.ext}` : member.phone,
        "image": `https://mohafa.com${member.image}`
      })),
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Tehran Province, Tehran، بزرگراه فتح٫، M8G2+27M مجتمع استیل، فتح یازده, Iran", // TODO: آدرس دقیق و نهایی را تایید/تکمیل کنید
      "addressLocality": "تهران",
      "addressRegion": "استان تهران",
      "addressCountry": "IR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 35.67383406781865, // TODO: مختصات دقیق گوگل‌مپ را تایید کنید
      "longitude": 51.300444117791024
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "دسته‌بندی محصولات استیل مهفا",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "فروش و تامین ورق استیل",
            "url": "https://mohafa.com/category/ورق-استیل"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "فروش و تامین لوله استیل صنعتی",
            "url": "https://mohafa.com/category/لوله-استیل"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "فروش و تامین پروفیل و دکوراتیو استیل",
            "url": "https://mohafa.com/category/پروفیل-استیل/پروفیل-استیل-دکوراتیو"
          }
        }
      ]
    },
    "sameAs": [
      // TODO: هر پروفایل رسمی و فعال دیگری (لینکدین، آپارات، واتس‌اپ بیزینس و ...) را اضافه کنید
      "https://instagram.com/steelmahfa",
    ]
  }
})

useSeoMeta({
  title: 'استیل مهفا (Steel Mohafa) | خرید و قیمت روز ورق، لوله و پروفیل استیل',
  description: 'استیل مهفا؛ تامین‌کننده مستقیم و بدون واسطه ورق، لوله و پروفیل استنلس استیل (۳۰۴، ۳۱۶، دکوراتیو و صنعتی) در ایران. قیمت روز، فروش عمده، ارسال سراسری و سرتیفیکیت معتبر کارخانه.',
  keywords: 'استیل مهفا,Steel Mohafa,قیمت ورق استیل,خرید ورق استیل,لوله استیل,پروفیل استیل,ورق استیل 304,ورق استیل 316,قیمت روز آهن آلات,فروش عمده استیل,استنلس استیل,بورس استیل,خرید استیل بدون واسطه',
  robots: 'index,follow',
  author: 'استیل مهفا',
  ogType: 'website',
  ogLocale: 'fa_IR',
  ogSiteName: 'استیل مهفا',
  ogTitle: 'استیل مهفا (Steel Mohafa) - مرجع تخصصی تامین استیل در ایران',
  ogDescription: 'تامین یکپارچه سبد محصولات استیل پروژه‌های صنعتی و ساختمانی با قیمت رقابتی و بدون واسطه.',
  ogUrl: 'https://mohafa.com',
  ogImage: 'https://mohafa.com/logo.png',
  twitterCard: 'summary_large_image',
  twitterTitle: 'استیل مهفا (Steel Mohafa) - خرید ورق، لوله و پروفیل استیل',
  twitterDescription: 'قیمت روز و خرید مستقیم انواع مقاطع استنلس استیل با سرتیفیکیت معتبر.',
  twitterImage: 'https://mohafa.com/logo.png',
})

useHead({
  htmlAttrs: {
    lang: 'fa',
    dir: 'rtl'
  },
  link: [
    { rel: 'canonical', href: 'https://mohafa.com' }
  ],
  script: [
    {
      // 1. اسکیما سازمان (Organization) - پیوند نام فارسی/انگلیسی برند و لوگو به گوگل
      type: 'application/ld+json',
      innerHTML: JSON.stringify(organizationSchema)
    },
    {
      // 2. اسکیما وب‌سایت (WebSite)
      type: 'application/ld+json',
      innerHTML: JSON.stringify(websiteSchema)
    },
    {
      // 3. اسکیما شرکت و کسب‌وکار محلی (LocalBusiness) - برای لینک شدن به مپ، شماره تماس و کاتالوگ محصولات
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(localBusinessSchema.value))
    },
    {
      // 4. اسکیما سوالات متداول (FAQ) - باعث می‌شود سوالات زیر لینک شما در گوگل نمایش داده شوند
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify(faqSchema.value))
    }
  ]
})

const { data: products } = await useFetch('/api/products/best-sellers', {
  headers: {
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache'
  },

})
// فقط متغیرها در فضای باز تعریف می‌شوند
const advSectionRef = ref(null)
const isAdvVisible = ref(false)
const processSectionRef = ref(null)
const isProcessVisible = ref(false)
const marqueeRef = ref(null)
const isMarqueeVisible = ref(false)

const processTitleRef = ref(null)
const isProcessTitleVisible = ref(false)

const step1Ref = ref(null)
const isStep1Visible = ref(false)

const step2Ref = ref(null)
const isStep2Visible = ref(false)

const step3Ref = ref(null)
const isStep3Visible = ref(false)
const prodTitleRef = ref(null)
const isProdTitleVisible = ref(false)

const card1Ref = ref(null)
const isCard1Visible = ref(false)

const card2Ref = ref(null)
const isCard2Visible = ref(false)

const card3Ref = ref(null)
const isCard3Visible = ref(false)

const faqTitleRef = ref(null)
const isFaqTitleVisible = ref(false)

const faq1Ref = ref(null)
const isFaq1Visible = ref(false)

const faq2Ref = ref(null)
const isFaq2Visible = ref(false)

const faq3Ref = ref(null)
const isFaq3Visible = ref(false)

const ctaRef = ref(null)
const isCtaVisible = ref(false)

const isFirstLoad = ref(true)

// رفرنس‌های تفکیک‌شده برای هیرو
const heroTagsRef = ref(null)
const isHeroTagsVisible = ref(false)

const heroTitleRef = ref(null)
const isHeroTitleVisible = ref(false)

const heroDescRef = ref(null)
const isHeroDescVisible = ref(false)

const heroBtnsRef = ref(null)
const isHeroBtnsVisible = ref(false)

// وضعیت مدیریت آکاردئون‌های FAQ (برای باز و بسته شدن نرم)
const activeFaq = ref(null)
const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index
}
const faqSectionRef = ref(null)
const isFaqSectionVisible = ref(false)

onMounted(() => {
  const advObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isAdvVisible.value = entry.isIntersecting
    })
  }, { threshold: 0.20 })

  if (advSectionRef.value) {
    advObserver.observe(advSectionRef.value)
  }

  const elementsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // بررسی می‌کند کدام عنصر دیده شده و وضعیت همان را true می‌کند
      if (entry.target === marqueeRef.value) isMarqueeVisible.value = entry.isIntersecting
      if (entry.target === processTitleRef.value) isProcessTitleVisible.value = entry.isIntersecting
      if (entry.target === step1Ref.value) isStep1Visible.value = entry.isIntersecting
      if (entry.target === step2Ref.value) isStep2Visible.value = entry.isIntersecting
      if (entry.target === step3Ref.value) isStep3Visible.value = entry.isIntersecting
    })
  }, { threshold: 0.10 }) // وقتی ۱۵ درصد از هر کادر دیده شد فعال می‌شود

  // متصل کردن عناصر به Observer
  if (marqueeRef.value) elementsObserver.observe(marqueeRef.value)
  if (processTitleRef.value) elementsObserver.observe(processTitleRef.value)
  if (step1Ref.value) elementsObserver.observe(step1Ref.value)
  if (step2Ref.value) elementsObserver.observe(step2Ref.value)
  if (step3Ref.value) elementsObserver.observe(step3Ref.value)

  const productObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.target === prodTitleRef.value) isProdTitleVisible.value = entry.isIntersecting
      if (entry.target === card1Ref.value) isCard1Visible.value = entry.isIntersecting
      if (entry.target === card2Ref.value) isCard2Visible.value = entry.isIntersecting
      if (entry.target === card3Ref.value) isCard3Visible.value = entry.isIntersecting
    })
  }, { threshold: 0.1 })

  if (prodTitleRef.value) productObserver.observe(prodTitleRef.value)
  if (card1Ref.value) productObserver.observe(card1Ref.value)
  if (card2Ref.value) productObserver.observe(card2Ref.value)
  if (card3Ref.value) productObserver.observe(card3Ref.value)


  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.target === heroTagsRef.value) isHeroTagsVisible.value = entry.isIntersecting
      if (entry.target === heroTitleRef.value) isHeroTitleVisible.value = entry.isIntersecting
      if (entry.target === heroDescRef.value) isHeroDescVisible.value = entry.isIntersecting
      if (entry.target === heroBtnsRef.value) isHeroBtnsVisible.value = entry.isIntersecting

      if (!entry.isIntersecting && entry.boundingClientRect.y < 0) {
        isFirstLoad.value = false
      }
    })
  }, { threshold: 0.15 })

  if (heroTagsRef.value) heroObserver.observe(heroTagsRef.value)
  if (heroTitleRef.value) heroObserver.observe(heroTitleRef.value)
  if (heroDescRef.value) heroObserver.observe(heroDescRef.value)
  if (heroBtnsRef.value) heroObserver.observe(heroBtnsRef.value)


  const faqObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.target === faqSectionRef.value) isFaqSectionVisible.value = entry.isIntersecting
    })
  }, { threshold: 0.1 })
  
  if (faqSectionRef.value) faqObserver.observe(faqSectionRef.value)

  const trustObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.target === trustSectionRef.value) isTrustVisible.value = entry.isIntersecting
    })
  }, { threshold: 0.1 })
  
  if (trustSectionRef.value) trustObserver.observe(trustSectionRef.value)
})
</script>

<style scoped>
.animate-fade-in {
  animation: fade-in-up 0.8s ease-out forwards;
}
.faq-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: all 0.3s ease-out;
}
details[open] .faq-content {
  grid-template-rows: 1fr;
}
.animation-delay-200 { animation-delay: 0.2s; }
.animation-delay-400 { animation-delay: 0.4s; }
.animation-delay-600 { animation-delay: 0.6s; }
.animation-delay-800 { animation-delay: 0.8s; }

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scan-path {
  0% { stroke-dashoffset: 200; }
  50% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -200; }
}
.animate-scan-path {
  animation: scan-path 3s linear infinite;
}
@keyframes marquee-rtl {
  0% { transform: translateX(0%); }
  100% { transform: translateX(100%); }
}
.animate-marquee-rtl {
  animation: marquee-rtl 40s linear infinite;
  display: flex;
  width: max-content;
}
.animate-marquee {
  animation: marquee 35s linear infinite;
  display: flex;
  width: max-content;
}

.faq-custom-grid {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.faq-custom-grid.is-open {
  grid-template-rows: 1fr;
}
</style>
