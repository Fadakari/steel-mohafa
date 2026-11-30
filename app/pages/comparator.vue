<script setup lang="ts">
import { ref, computed } from 'vue'

// سئو و متادیتاهای فوق‌العاده قوی برای جذب ترافیک مهندسی و بازاری
useSeoMeta({
  title: 'ابزار مقایسه‌گر تعاملی آلیاژهای استیل | مقایسه ۳۰۴، ۳۱۶، ۳۱۰s، ۳۲۱، ۴۳۰ و ۲۰۱ - استیل مهفا',
  description: 'ابزار آنلاین و تخصصی مقایسه آنالیز شیمیایی، خواص مکانیکی، مقاومت به خوردگی، دما، جوش‌پذیری و قیمت آلیاژهای استنلس استیل (304 vs 316, 310s, 430, 201).',
  keywords: 'مقایسه استیل 304 و 316,تفاوت استیل نگیر و بگیر,آنالیز استیل 310,استیل نسوز,استیل ضد اسید,استیل 201,جدول آنالیز استنلس استیل,استیل مهفا',
  ogTitle: 'مقایسه‌گر هوشمند آلیاژهای استنلس استیل | استیل مهفا',
  ogDescription: 'بررسی شانه به شانه ترکیبات شیمیایی، مقاومت حرارتی، خوردگی و قیمت روز انواع گریدهای استیل صنعتی و دکوراتیو.',
  ogImage: 'https://mohafa.com/header-logo.webp',
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

const canonicalUrl = 'https://mohafa.com/comparator'

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': 'ابزار مقایسه‌گر آلیاژهای استنلس استیل',
        'operatingSystem': 'Web Browser',
        'applicationCategory': 'EngineeringTool',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'IRR'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'استیل مهفا',
          'url': 'https://mohafa.com'
        },
        'description': 'ابزار تخصصی مقایسه خواص متالورژی، آنالیز شیمیایی و شاخص‌های کاربردی گریدهای استیل ضد زنگ.'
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
          { '@type': 'ListItem', 'position': 3, 'name': 'مقایسه‌گر آلیاژها', 'item': canonicalUrl }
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
            'name': 'مهم‌ترین تفاوت استیل ۳۰۴ و ۳۱۶ در چیست؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استیل ۳۱۶ حاوی ۲ تا ۳ درصد عنصر مولیبدن (Mo) است که مقاومت آن را در برابر یون کلراید، اسیدها و آب دریا به شدت افزایش می‌دهد. استیل ۳۰۴ فاقد مولیبدن بوده و برای مصارف عمومی، غذایی و رطوبت معمولی مناسب‌تر و اقتصادی‌تر است.'
            }
          },
          {
            '@type': 'Question',
            'name': 'چرا استیل ۳۰۴ نگیر و استیل ۴۳۰ بگیر است؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استیل ۳۰۴ دارای ساختار بلوری آستنیتی (به دلیل حضور حداقل ۸ درصد نیکل) است و جذب آهنربا نمی‌شود (نگیر). در حالی که استیل ۴۳۰ نیکل ندارد و دارای ساختار فریتی است که خاصیت مغناطیسی داشته و آهنربا به آن می‌چسبد (بگیر).'
            }
          },
          {
            '@type': 'Question',
            'name': 'کدام گرید استیل برای دمای بالای ۱۰۰۰ درجه مناسب است؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استیل نسوز ۳۱۰s (310S) با دارا بودن ۲۵٪ کروم و ۲۰٪ نیکل، بالاترین مقاومت در برابر اکسیداسیون و حرارت مداوم را تا دمای ۱۱۵۰ درجه سانتی‌گراد ارائه می‌دهد و انتخاب اول کوره‌ها و دیگ‌های بخار است.'
            }
          }
        ]
      })
    }
  ]
})

// دیتابیس جامع متالورژی گریدهای استیل در بازار ایران
interface AlloyData {
  id: string
  name: string
  code: string
  din: string
  structure: string
  magnet: 'نگیر (غیرمغناطیسی)' | 'بگیر (مغناطیسی)'
  badgeColor: string
  tagline: string
  summary: string
  maxTemp: string
  density: number // g/cm3
  priceLevel: 'اقتصادی' | 'میان‌رده' | 'تخصصی' | 'پرمیوم بالا'
  priceTagClass: string
  scores: {
    corrosion: number
    acid: number
    heat: number
    weldability: number
    machinability: number
    formability: number
  }
  composition: {
    Cr: string
    Ni: string
    Mo: string
    C: string
    Mn: string
    Si: string
    other: string
  }
  mechanical: {
    tensile: string // MPa
    yield: string   // MPa
    elongation: string // %
    hardness: string // Max HB
  }
  pros: string[]
  cons: string[]
  bestFor: string[]
  buyUrl: string
}

const alloys: Record<string, AlloyData> = {
  '304': {
    id: '304',
    name: 'استیل ۳۰۴ (304 / 304L)',
    code: 'AISI 304 / 1.4301',
    din: 'X5CrNi18-10',
    structure: 'آستنیتی (Austenitic)',
    magnet: 'نگیر (غیرمغناطیسی)',
    badgeColor: 'text-[#ff477e] bg-[#ff477e]/10 border-[#ff477e]/30',
    tagline: 'پرمصرف‌ترین و همه‌کاره‌ترین آلیاژ استیل جهان',
    summary: 'تعادل بی‌نظیر بین مقاومت به زنگ‌زدگی، فرم‌پذیری فوق‌العاده و قیمت به‌صرفه. مناسب ۸۰٪ پروژه‌های صنعتی و دکوراتیو استاندارد.',
    maxTemp: '۸۷۰ درجه سانتی‌گراد',
    density: 7.93,
    priceLevel: 'میان‌رده',
    priceTagClass: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    scores: {
      corrosion: 8,
      acid: 6,
      heat: 7,
      weldability: 9,
      machinability: 6,
      formability: 9
    },
    composition: {
      Cr: '۱۸.۰ - ۲۰.۰ %',
      Ni: '۸.۰ - ۱۰.۵ %',
      Mo: 'ندارد',
      C: 'حداکثر ۰.۰۸ % (در 304L max 0.03%)',
      Mn: 'حداکثر ۲.۰ %',
      Si: 'حداکثر ۰.۷۵ %',
      other: 'P: 0.045%, S: 0.03%'
    },
    mechanical: {
      tensile: '۵۱۵ - ۷۰۰ MPa',
      yield: 'حداقل ۲۰۵ MPa',
      elongation: 'حداقل ۴۰ %',
      hardness: 'حداکثر ۲۰۱ HB'
    },
    pros: [
      'جوش‌پذیری و فرم‌دهی سرد فوق‌العاده',
      'مقاومت عالی در برابر رطوبت جوی و مواد غذایی',
      'دسترسی دائمی و تنوع کامل مقاطع در بازار',
      'قابلیت پولیش عالی (مات، براق و آینه‌ای)'
    ],
    cons: [
      'حساس به محیط‌های کلریدی و آب شور دریا (خوردگی حفره‌ای)',
      'عدم مقاومت در برابر اسیدهای قوی نظیر سولفوریک و هیدروکلریک'
    ],
    bestFor: [
      'مخازن و لوله‌های صنایع غذایی و لبنی',
      'دکوراسیون داخلی و نمای بیرونی ساختمان',
      'تجهیزات آشپزخانه‌های صنعتی و بیمارستانی',
      'پروفیل و لوله‌های درزدار دکوراتیو'
    ],
    buyUrl: '/category/ورق-استیل/ورق-استیل-304'
  },

  '316': {
    id: '316',
    name: 'استیل ۳۱۶ (316 / 316L)',
    code: 'AISI 316 / 1.4401',
    din: 'X2CrNiMo17-12-2',
    structure: 'آستنیتی ضد اسید (Marine Grade)',
    magnet: 'نگیر (غیرمغناطیسی)',
    badgeColor: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
    tagline: 'پادشاه مقاومت به اسید، کلراید و آب دریا',
    summary: 'حاوی ۲ تا ۳ درصد مولیبدن که مقاومت به خوردگی حفره‌ای و شیاری در محیط‌های شور و اسیدی را به حداکثر ممکن می‌رساند.',
    maxTemp: '۸۵۰ درجه سانتی‌گراد',
    density: 7.98,
    priceLevel: 'تخصصی',
    priceTagClass: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
    scores: {
      corrosion: 9.5,
      acid: 9,
      heat: 7,
      weldability: 8.5,
      machinability: 6,
      formability: 8.5
    },
    composition: {
      Cr: '۱۶.۰ - ۱۸.۰ %',
      Ni: '۱۰.۰ - ۱۴.۰ %',
      Mo: '۲.۰ - ۳.۰ % (کلید ضد اسید)',
      C: 'حداکثر ۰.۰۸ % (در 316L max 0.03%)',
      Mn: 'حداکثر ۲.۰ %',
      Si: 'حداکثر ۰.۷۵ %',
      other: 'N: 0.1%, P: 0.045%, S: 0.03%'
    },
    mechanical: {
      tensile: '۵۱۵ - ۷۱۰ MPa',
      yield: 'حداقل ۲۲۰ MPa',
      elongation: 'حداقل ۴۰ %',
      hardness: 'حداکثر ۲۱۷ HB'
    },
    pros: [
      'مقاومت استثنایی در برابر اسیدهای آلی و ترکیبات کلردار',
      'طول عمر بالا در آب شور دریا و محیط‌های مرطوب ساحلی',
      'تاییدیه بهداشتی صنایع دارویی و بیوتکنولوژی',
      'مقاومت عالی در برابر خوردگی در درزها و شکاف‌ها'
    ],
    cons: [
      'قیمت حدود ۲۰ تا ۳۵ درصد بالاتر از ۳۰۴ به دلیل مولیبدن و نیکل بالا',
      'سخت‌تر بودن تراشکاری و ماشین‌کاری نسبت به ۳۰۴'
    ],
    bestFor: [
      'صنایع نفت، گاز، پتروشیمی و پالایشگاه‌ها',
      'تجهیزات دریایی، سکوهای نفتی و کشتی‌سازی',
      'راکتورها و خطوط لوله کارخانجات داروسازی',
      'استخرهای شنا و تصفیه‌خانه‌های کلر'
    ],
    buyUrl: '/category/ورق-استیل/ورق-استیل-316'
  },

  '310s': {
    id: '310s',
    name: 'استیل نسوز ۳۱۰ (310S / 310)',
    code: 'AISI 310S / 1.4845',
    din: 'X8CrNi25-21',
    structure: 'آستنیتی نسوز (Heat Resistant)',
    magnet: 'نگیر (غیرمغناطیسی)',
    badgeColor: 'text-orange-400 bg-orange-400/10 border-orange-400/30',
    tagline: 'مقاومت بی‌رقیب در آتش و دمای ۱۱۵۰ درجه سانتی‌گراد',
    summary: 'حاوی ۲۵٪ کروم و ۲۰٪ نیکل با مقاومت فوق‌العاده در برابر اکسیداسیون، گازهای داغ کوره‌ای و شوک‌های حرارتی مداوم.',
    maxTemp: '۱۱۵۰ درجه سانتی‌گراد',
    density: 7.98,
    priceLevel: 'پرمیوم بالا',
    priceTagClass: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
    scores: {
      corrosion: 8.5,
      acid: 7,
      heat: 10,
      weldability: 8,
      machinability: 5,
      formability: 7.5
    },
    composition: {
      Cr: '۲۴.۰ - ۲۶.۰ % (بسیار بالا)',
      Ni: '۱۹.۰ - ۲۲.۰ % (بسیار بالا)',
      Mo: 'ندارد',
      C: 'حداکثر ۰.۰۸ %',
      Mn: 'حداکثر ۲.۰ %',
      Si: 'حداکثر ۱.۵ % (مقاومت به پوسته شدن)',
      other: 'P: 0.045%, S: 0.03%'
    },
    mechanical: {
      tensile: '۵۱۵ - ۷۵۰ MPa',
      yield: 'حداقل ۲۰۵ MPa',
      elongation: 'حداقل ۴۰ %',
      hardness: 'حداکثر ۲۱۷ HB'
    },
    pros: [
      'مقاومت کامل در برابر پوسته‌ریزی حرارتی تا ۱۱۵۰ درجه',
      'حفظ استحکام کششی در حرارت‌های بحرانی',
      'مقاومت عالی در محیط‌های گوگردی و گازهای ناشی از احتراق'
    ],
    cons: [
      'قیمت بالا به دلیل محتوای بسیار سنگین کروم و نیکل',
      'در صورت کارکرد طولانی بین ۶۵۰ تا ۸۵۰ درجه ممکن است ترد شود'
    ],
    bestFor: [
      'کف‌پوش و قطعات داخلی کوره‌های حرارتی و زباله‌سوزها',
      'سبدهای عملیات حرارتی، لوله‌های مشعل و کلسینرها',
      'لوله و اتصالات دیگ‌های بخار پرفشار صنعتی',
      'صنایع سیمان و ذوب فلزات'
    ],
    buyUrl: '/category/ورق-استیل/ورق-استیل-310'
  },

  '321': {
    id: '321',
    name: 'استیل ۳۲۱ (AISI 321)',
    code: 'AISI 321 / 1.4541',
    din: 'X6CrNiTi18-10',
    structure: 'آستنیتی تثبیت‌شده با تیتانیوم',
    magnet: 'نگیر (غیرمغناطیسی)',
    badgeColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    tagline: 'ضد رسوب کاربید در جوشکاری و دمای ۴۰۰ تا ۹۰۰ درجه',
    summary: 'اضافه شدن تیتانیوم (حداقل ۵ برابر کربن) از تشکیل کاربید کروم در جوشکاری جلوگیری کرده و خوردگی بین‌دانه‌ای را مهار می‌کند.',
    maxTemp: '۹۰۰ درجه سانتی‌گراد',
    density: 7.92,
    priceLevel: 'تخصصی',
    priceTagClass: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
    scores: {
      corrosion: 8,
      acid: 6.5,
      heat: 8.5,
      weldability: 9.5,
      machinability: 6,
      formability: 8
    },
    composition: {
      Cr: '۱۷.۰ - ۱۹.۰ %',
      Ni: '۹.۰ - ۱۲.۰ %',
      Mo: 'ندارد',
      C: 'حداکثر ۰.۰۸ %',
      Mn: 'حداکثر ۲.۰ %',
      Si: 'حداکثر ۰.۷۵ %',
      other: 'Ti: حداقل ۵x%C (عنصر کلیدی)'
    },
    mechanical: {
      tensile: '۵۱۵ - ۷۰۰ MPa',
      yield: 'حداقل ۲۰۵ MPa',
      elongation: 'حداقل ۴۰ %',
      hardness: 'حداکثر ۲۱۷ HB'
    },
    pros: [
      'بدون نیاز به عملیات آنیل بعد از جوشکاری ضخیم',
      'مقاومت عالی در محدوده حساسیت دمایی (۴۲۵ تا ۸۵۰ درجه)',
      'استحکام خزشی و گسیختگی بالاتر نسبت به ۳۰۴'
    ],
    cons: [
      'پرداخت سطحی آینه‌ای آن به دلیل وجود ذرات تیتانیوم به کیفیت ۳۰۴ نمی‌رسد',
      'در محیط‌های کلریدی خنک برتری خاصی نسبت به ۳۰۴ ندارد'
    ],
    bestFor: [
      'سیستم‌های اگزوز و منیفولد دود خودرو و هواپیما',
      'مبدل‌های حرارتی دمای بالا و جبران‌کننده‌های انبساطی (اکسپنشن جوینت)',
      'لوله‌های بخار پرفشار نیروگاهی',
      'مخازن جوشکاری‌شده تحت تنش حرارتی'
    ],
    buyUrl: '/category/لوله-استیل/لوله-استیل-321'
  },

  '430': {
    id: '430',
    name: 'استیل ۴۳۰ (بگیر / فریتی)',
    code: 'AISI 430 / 1.4016',
    din: 'X6Cr17',
    structure: 'فریتی (Ferritic)',
    magnet: 'بگیر (مغناطیسی)',
    badgeColor: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    tagline: 'پرفروش‌ترین استیل بگیر با پرداخت سطحی براق و قیمت اقتصادی',
    summary: 'حاوی ۱۶ تا ۱۸ درصد کروم بدون نیکل؛ جذب آهنربا می‌شود، جلای آینه‌ای عالی می‌گیرد و برای محیط‌های داخلی و کم‌رطوبت بسیار مقرون‌به‌صرفه است.',
    maxTemp: '۸۱۵ درجه سانتی‌گراد',
    density: 7.75,
    priceLevel: 'اقتصادی',
    priceTagClass: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    scores: {
      corrosion: 6.5,
      acid: 4,
      heat: 6.5,
      weldability: 5,
      machinability: 7.5,
      formability: 7
    },
    composition: {
      Cr: '۱۶.۰ - ۱۸.۰ %',
      Ni: 'ندارد (حداکثر ۰.۵%)',
      Mo: 'ندارد',
      C: 'حداکثر ۰.۱۲ %',
      Mn: 'حداکثر ۱.۰ %',
      Si: 'حداکثر ۱.۰ %',
      other: 'P: 0.04%, S: 0.03%'
    },
    mechanical: {
      tensile: '۴۵۰ - ۶۰۰ MPa',
      yield: 'حداقل ۲۶۰ MPa',
      elongation: 'حداقل ۲۲ %',
      hardness: 'حداکثر ۱۸۳ HB'
    },
    pros: [
      'قیمت به مراتب ارزان‌تر از گریدهای سری ۳۰۰ (عدم وابستگی به قیمت نیکل)',
      'ضریب انبساط حرارتی کمتر و هدایت حرارتی بهتر نسبت به ۳۰۴',
      'سطح براق و بازتابش نوری عالی در لوازم خانگی',
      'مقاومت کامل در برابر اسید نیتریک و گازهای اکسیدکننده'
    ],
    cons: [
      'قابلیت جوشکاری پایین (امکان تردی در ناحیه جوش)',
      'مقاومت کمتر در محیط‌های مرطوب درازمدت نسبت به ۳۰۴'
    ],
    bestFor: [
      'بدنه یخچال، ماشین لباسشویی، اجاق گاز و مایکروویو',
      'سینک‌های ظرفشویی اقتصادی و پانل‌های آسانسور داخلی',
      'تجهیزات و لوله‌های دودکش اسید نیتریک',
      'تیغه‌های تزیینی اتومبیل'
    ],
    buyUrl: '/category/ورق-استیل/ورق-استیل-430'
  },

  '201': {
    id: '201',
    name: 'استیل ۲۰۱ (سری ۲۰۰)',
    code: 'AISI 201 / 1.4372',
    din: 'X12CrMnNiN17-7-5',
    structure: 'آستنیتی اقتصادی (کم‌نیکل)',
    magnet: 'نگیر (غیرمغناطیسی)',
    badgeColor: 'text-violet-400 bg-violet-400/10 border-violet-400/30',
    tagline: 'گزینه ارزان‌قیمت دکوراتیو با ظاهر کاملاً مشابه ۳۰۴',
    summary: 'برای کاهش هزینه، بخشی از نیکل با منگنز و نیتروژن جایگزین شده است. نگیر است و در محیط‌های خشک داخلی جایگزینی اقتصادی برای ۳۰۴ محسوب می‌شود.',
    maxTemp: '۷۵۰ درجه سانتی‌گراد',
    density: 7.86,
    priceLevel: 'اقتصادی',
    priceTagClass: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    scores: {
      corrosion: 5.5,
      acid: 3,
      heat: 5.5,
      weldability: 7,
      machinability: 6.5,
      formability: 7
    },
    composition: {
      Cr: '۱۶.۰ - ۱۸.۰ %',
      Ni: '۱.۰ - ۴.۰ % (پایین)',
      Mo: 'ندارد',
      C: 'حداکثر ۰.۱۵ %',
      Mn: '۵.۵ - ۷.۵ % (منگنز بالا)',
      Si: 'حداکثر ۱.۰ %',
      other: 'N: حداکثر ۰.۲۵%'
    },
    mechanical: {
      tensile: '۶۵۰ - ۸۵۰ MPa (استحکام بالا)',
      yield: 'حداقل ۳۱۰ MPa',
      elongation: 'حداقل ۴۰ %',
      hardness: 'حداکثر ۲۴۱ HB'
    },
    pros: [
      'قیمت بسیار ارزان‌تر از استیل ۳۰۴',
      'استحکام تسلیم و سختی فیزیکی بالاتر از ۳۰۴',
      'ظاهر زیبا و رنگ‌پذیری خوب در آبکاری تیتانیوم PVD'
    ],
    cons: [
      'در محیط‌های مرطوب، اسیدی یا فضای باز لکه‌دار شده و زنگ می‌زند',
      'نمی‌توان از آن در صنایع غذایی و دارویی استفاده کرد'
    ],
    bestFor: [
      'حفاظ، نرده و دستگیره پله در فضاهای بسته و سرپوشیده',
      'پایه‌ها و فریم مبلمان مدرن استیل و میز جلو مبلی',
      'پروفیل‌های دکوراتیو طلایی و رزگلد داخل ساختمان',
      'ظروف آشپزخانه غیراستراتژیک و ارزان'
    ],
    buyUrl: '/category/ورق-استیل/ورق-استیل-201'
  }
}

// انتخاب‌های فعال کاربر برای مقایسه (پیش‌فرض ۳۰۴ و ۳۱۶)
const selectedA = ref<string>('304')
const selectedB = ref<string>('316')

const alloyA = computed(() => alloys[selectedA.value])
const alloyB = computed(() => alloys[selectedB.value])

// پیش‌تنظیم‌های پرکاربرد برای سوئیچ سریع
const presets = [
  { label: '۳۰۴ در برابر ۳۱۶ (نگیر vs ضد اسید)', a: '304', b: '316' },
  { label: '۳۰۴ در برابر ۲۰۱ (اصل vs اقتصادی)', a: '304', b: '201' },
  { label: '۴۳۰ در برابر ۳۰۴ (بگیر vs نگیر)', a: '430', b: '304' },
  { label: '۳۱۰ نسوز در برابر ۳۲۱ (حرارتی)', a: '310s', b: '321' }
]

const applyPreset = (a: string, b: string) => {
  selectedA.value = a
  selectedB.value = b
}

// سیستم مشاور هوشمند انتخاب آلیاژ بر اساس نوع پروژه
const selectedApplication = ref<string>('food')

const applicationGuides = [
  {
    id: 'food',
    title: 'صنایع غذایی، لبنی و آشپزخانه صنعتی',
    icon: '🥛',
    recommended: '304',
    reason: 'استیل ۳۰۴ استاندارد بین‌المللی مواد غذایی (Food Grade) است. فاقد سمیت بوده، بو و طعم را تغییر نمی‌دهد و شستشوی مداوم با مواد شوینده را به خوبی تحمل می‌کند.'
  },
  {
    id: 'chemical',
    title: 'محیط‌های اسیدی، کلریدی، استخر و آب دریا',
    icon: '🧪',
    recommended: '316',
    reason: 'حضور عنصر مولیبدن در استیل ۳۱۶ تنها تضمین در برابر خوردگی شیاری و سوراخ‌شدگی در تماس با یون‌های مهاجم کلر و اسیدهای شیمیایی است.'
  },
  {
    id: 'furnace',
    title: 'کوره، آتش‌خوار، دیگ بخار و حرارت بالای ۸۰۰ درجه',
    icon: '🔥',
    recommended: '310s',
    reason: 'استیل نسوز ۳۱۰s با ۲۵٪ کروم و ۲۰٪ نیکل تا دمای ۱۱۵۰ درجه بدون پوسته‌ریزی و افت شدید مقاومت مکانیکی به کار خود ادامه می‌دهد.'
  },
  {
    id: 'decorative_cheap',
    title: 'دکوراسیون داخلی، مبلمان و نرده خشک و کم‌هزینه',
    icon: '🪑',
    recommended: '201',
    reason: 'اگر محیط کاملاً خشک و مسقف باشد، گرید ۲۰۱ با قیمتی بسیار کمتر ظاهری براق و شبیه ۳۰۴ به شما تحویل می‌دهد و در هزینه‌های پروژه به شدت صرفه‌جویی می‌کند.'
  },
  {
    id: 'home_appliances',
    title: 'لوازم خانگی (یخچال، هود، فر) با بودجه اقتصادی',
    icon: '🏠',
    recommended: '430',
    reason: 'استیل بگیر ۴۳۰ به دلیل نبود نیکل قیمتی اقتصادی دارد، پرداخت سطحی بسیار براقی می‌گیرد و در برابر بخارات آشپزخانه خانگی مقاومت کاملی دارد.'
  },
  {
    id: 'heavy_welding',
    title: 'جوشکاری سنگین در دمای بالا و اگزوز',
    icon: '⚡',
    recommended: '321',
    reason: 'وجود تیتانیوم در گرید ۳۲۱ از تشکیل کاربید کروم در دمای جوشکاری جلوگیری کرده و مانع شکست زودهنگام سازه در تنش‌های حرارتی می‌شود.'
  }
]

const currentGuide = computed(() => {
  return applicationGuides.find(g => g.id === selectedApplication.value) || applicationGuides[0]
})

// متغیرهای فیدبک بصری و پیام اعلان هوشمند
const isBoardHighlighted = ref(false)
const toastMessage = ref('')
let toastTimer: any = null

const showToast = (msg: string) => {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 4000)
}

// تابع اختصاصی تنظیم گرید پیشنهادی در مقایسه‌گر و هدایت کاربر
const applyRecommendedToComparator = (gradeId: string) => {
  selectedA.value = gradeId
  
  // جلوگیری از مقایسه یک گرید با خودش (انتخاب آلیاژ متضاد منطقی برای مقایسه)
  if (selectedB.value === gradeId) {
    if (gradeId === '304') selectedB.value = '316'
    else if (gradeId === '316') selectedB.value = '304'
    else if (gradeId === '310s') selectedB.value = '321'
    else if (gradeId === '201') selectedB.value = '304'
    else if (gradeId === '430') selectedB.value = '304'
    else selectedB.value = '304'
  }

  // اسکرول نرم به بخش مقایسه
  if (process.client) {
    const el = document.getElementById('comparison-board')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // ایجاد افکت هایلایت نوری برای متوجه شدن کاربر
  isBoardHighlighted.value = true
  setTimeout(() => {
    isBoardHighlighted.value = false
  }, 2500)

  showToast(`گرید استیل ${gradeId} به عنوان آلیاژ مبنا انتخاب شد و جدول مقایسه به‌روزرسانی گردید.`)
}

// تابع پرینت تمیز صفحه مقایسه
const printComparison = () => {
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
          <li class="text-[#ff477e] font-bold">مقایسه‌گر تعاملی آلیاژها</li>
        </ol>
      </nav>

      <!-- هدر اصلی صفحه ابزار -->
      <header class="mb-12 border-b border-white/10 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84012B]/20 border border-[#ff477e]/30 text-[#ff477e] text-xs font-mono font-bold mb-4">
            <span class="w-2 h-2 rounded-full bg-[#ff477e] animate-pulse"></span>
            METALLURGICAL COMPARISON MATRIX v2.4
          </div>
          <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            مقایسه‌گر تخصصی <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ff477e] to-[#ff8fa3]">آلیاژهای استیل</span>
          </h1>
          <p class="text-zinc-400 text-sm md:text-base max-w-3xl leading-relaxed text-justify">
            مقایسه علمی، هوشمند و شانه به شانه آنالیز شیمیایی، مقاومت اسیدی و حرارتی، جوش‌پذیری، خواص فیزیکی و سطح قیمتی گریدهای استنلس استیل جهت انتخاب دقیق‌ترین متریال برای پروژه‌های صنعتی و دکوراتیو.
          </p>
        </div>

        <div class="flex items-center gap-3 shrink-0 print:hidden">
          <button 
            @click="printComparison"
            class="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-zinc-200 hover:text-white text-xs font-bold transition-all flex items-center gap-2"
          >
            <svg class="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            چاپ یا خروجی PDF
          </button>
          <NuxtLink 
            to="/standards"
            class="px-4 py-2.5 bg-[#84012B]/20 hover:bg-[#84012B] border border-[#ff477e]/30 text-[#ff477e] hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2"
          >
            <span>جدول استانداردهای ASTM & DIN</span>
            <span>⟵</span>
          </NuxtLink>
        </div>
      </header>

      <!-- نوار پیش‌تنظیم‌های مقایسه سریع (Quick Presets) -->
      <section class="mb-10 print:hidden" aria-label="مقایسه‌های پرطرفدار">
        <span class="text-xs font-mono text-zinc-400 block mb-3">مقایسه‌های پرطرفدار بازار:</span>
        <div class="flex flex-wrap gap-2.5">
          <button
            v-for="(p, idx) in presets"
            :key="idx"
            @click="applyPreset(p.a, p.b)"
            :class="[
              'px-4 py-2 rounded-xl text-xs font-bold transition-all border',
              (selectedA === p.a && selectedB === p.b) || (selectedA === p.b && selectedB === p.a)
                ? 'bg-[#84012B] text-white border-[#ff477e] shadow-lg shadow-[#84012B]/30'
                : 'bg-[#0c0c0e] hover:bg-white/5 text-zinc-300 border-white/10 hover:border-white/20'
            ]"
          >
            {{ p.label }}
          </button>
        </div>
      </section>

      <!-- پنل انتخابگر دو آلیاژ برای مقایسه -->
      <section 
        id="comparison-board" 
        :class="[
          'grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 scroll-mt-28 transition-all duration-700',
          isBoardHighlighted ? 'ring-4 ring-[#ff477e] rounded-3xl p-2 bg-[#84012B]/10 shadow-[0_0_50px_rgba(255,71,126,0.3)]' : ''
        ]"
      >
        
        <!-- انتخابگر آلیاژ اول -->
        <div class="bg-[#0c0c0e] border-2 border-[#ff477e]/40 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
          <div class="absolute top-0 right-0 w-24 h-24 bg-[#ff477e]/10 rounded-bl-full pointer-events-none"></div>
          <span class="text-xs font-mono text-[#ff477e] font-bold uppercase tracking-widest block mb-2">آلیاژ مبنا (پایه)</span>
          
          <div class="flex items-center gap-4 mb-4">
            <select 
              v-model="selectedA" 
              class="w-full bg-[#141418] border border-white/20 focus:border-[#ff477e] text-white font-bold rounded-xl px-4 py-3 outline-none text-base cursor-pointer transition-all"
            >
              <option v-for="item in alloys" :key="item.id" :value="item.id" :disabled="item.id === selectedB">
                {{ item.name }} - {{ item.magnet }}
              </option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/5 text-xs text-zinc-400 font-mono">
            <span>کد استاندارد: <strong class="text-zinc-200">{{ alloyA.code }}</strong></span>
            <span :class="['px-2.5 py-1 rounded-md border font-sans font-bold', alloyA.priceTagClass]">
              سطح قیمت: {{ alloyA.priceLevel }}
            </span>
          </div>
        </div>

        <!-- انتخابگر آلیاژ دوم -->
        <div class="bg-[#0c0c0e] border-2 border-cyan-500/40 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
          <div class="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-bl-full pointer-events-none"></div>
          <span class="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest block mb-2">آلیاژ دوم (مقایسه)</span>
          
          <div class="flex items-center gap-4 mb-4">
            <select 
              v-model="selectedB" 
              class="w-full bg-[#141418] border border-white/20 focus:border-cyan-400 text-white font-bold rounded-xl px-4 py-3 outline-none text-base cursor-pointer transition-all"
            >
              <option v-for="item in alloys" :key="item.id" :value="item.id" :disabled="item.id === selectedA">
                {{ item.name }} - {{ item.magnet }}
              </option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/5 text-xs text-zinc-400 font-mono">
            <span>کد استاندارد: <strong class="text-zinc-200">{{ alloyB.code }}</strong></span>
            <span :class="['px-2.5 py-1 rounded-md border font-sans font-bold', alloyB.priceTagClass]">
              سطح قیمت: {{ alloyB.priceLevel }}
            </span>
          </div>
        </div>

      </section>

      <!-- کارت‌های معرفی اجمالی و تگ‌لاین آلیاژها -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <article class="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span :class="['text-xs font-mono px-3 py-1 rounded-full border', alloyA.badgeColor]">
                {{ alloyA.structure }}
              </span>
              <span class="text-xs font-mono text-zinc-400">چگالی: {{ alloyA.density }} g/cm³</span>
            </div>
            <h2 class="text-2xl font-black text-white mb-2">{{ alloyA.name }}</h2>
            <p class="text-sm font-bold text-[#ff477e] mb-3">{{ alloyA.tagline }}</p>
            <p class="text-xs md:text-sm text-zinc-400 leading-relaxed text-justify mb-6">
              {{ alloyA.summary }}
            </p>
          </div>
          <NuxtLink :to="alloyA.buyUrl" class="w-full py-2.5 bg-white/5 hover:bg-[#84012B] border border-white/10 hover:border-[#84012B] rounded-xl text-center text-xs font-bold text-white transition-all flex items-center justify-center gap-2">
            <span>مشاهده قیمت روز و خرید مقاطع {{ alloyA.id }}</span>
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </NuxtLink>
        </article>

        <article class="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span :class="['text-xs font-mono px-3 py-1 rounded-full border', alloyB.badgeColor]">
                {{ alloyB.structure }}
              </span>
              <span class="text-xs font-mono text-zinc-400">چگالی: {{ alloyB.density }} g/cm³</span>
            </div>
            <h2 class="text-2xl font-black text-white mb-2">{{ alloyB.name }}</h2>
            <p class="text-sm font-bold text-cyan-400 mb-3">{{ alloyB.tagline }}</p>
            <p class="text-xs md:text-sm text-zinc-400 leading-relaxed text-justify mb-6">
              {{ alloyB.summary }}
            </p>
          </div>
          <NuxtLink :to="alloyB.buyUrl" class="w-full py-2.5 bg-white/5 hover:bg-cyan-600 border border-white/10 hover:border-cyan-500 rounded-xl text-center text-xs font-bold text-white transition-all flex items-center justify-center gap-2">
            <span>مشاهده قیمت روز و خرید مقاطع {{ alloyB.id }}</span>
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </NuxtLink>
        </article>
      </section>

      <!-- ماتریس میله‌های گرافیکی مقایسه امتیازات عملکردی (Radar/Bar Comparison) -->
      <section class="bg-[#0c0c0e] border border-white/10 rounded-3xl p-6 md:p-10 mb-16 shadow-2xl relative overflow-hidden">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
          <div>
            <h3 class="text-xl md:text-2xl font-black text-white flex items-center gap-3">
              <span class="w-2.5 h-6 bg-[#ff477e] rounded-full inline-block"></span>
              ارزیابی شانه به شانه شاخص‌های متالورژی
            </h3>
            <p class="text-xs md:text-sm text-zinc-400 mt-1">نمرات از ۱۰ بر اساس استانداردهای بین‌المللی متالورژی و تجربیات کارگاهی</p>
          </div>
          <div class="flex items-center gap-6 text-xs font-bold">
            <span class="flex items-center gap-2 text-white">
              <span class="w-3 h-3 rounded-full bg-[#ff477e]"></span>
              {{ alloyA.name }}
            </span>
            <span class="flex items-center gap-2 text-white">
              <span class="w-3 h-3 rounded-full bg-cyan-400"></span>
              {{ alloyB.name }}
            </span>
          </div>
        </div>

        <div class="space-y-7">
          
          <!-- شاخص ۱: مقاومت به خوردگی عمومی -->
          <div>
            <div class="flex justify-between items-center text-xs md:text-sm font-bold text-zinc-200 mb-2">
              <span>مقاومت در برابر خوردگی و رطوبت جوی</span>
              <span class="font-mono text-xs">
                <span class="text-[#ff477e]">{{ alloyA.scores.corrosion }} / ۱۰</span> vs 
                <span class="text-cyan-400">{{ alloyB.scores.corrosion }} / ۱۰</span>
              </span>
            </div>
            <div class="space-y-1.5">
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-[#84012B] to-[#ff477e] h-full rounded-full transition-all duration-700" :style="{ width: `${alloyA.scores.corrosion * 10}%` }"></div>
              </div>
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-700" :style="{ width: `${alloyB.scores.corrosion * 10}%` }"></div>
              </div>
            </div>
          </div>

          <!-- شاخص ۲: مقاومت به اسید و کلراید -->
          <div>
            <div class="flex justify-between items-center text-xs md:text-sm font-bold text-zinc-200 mb-2">
              <span>مقاومت به اسیدها و کلراید (آب دریا و محیط‌های شیمیایی)</span>
              <span class="font-mono text-xs">
                <span class="text-[#ff477e]">{{ alloyA.scores.acid }} / ۱۰</span> vs 
                <span class="text-cyan-400">{{ alloyB.scores.acid }} / ۱۰</span>
              </span>
            </div>
            <div class="space-y-1.5">
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-[#84012B] to-[#ff477e] h-full rounded-full transition-all duration-700" :style="{ width: `${alloyA.scores.acid * 10}%` }"></div>
              </div>
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-700" :style="{ width: `${alloyB.scores.acid * 10}%` }"></div>
              </div>
            </div>
          </div>

          <!-- شاخص ۳: مقاومت حرارتی و نسوز بودن -->
          <div>
            <div class="flex justify-between items-center text-xs md:text-sm font-bold text-zinc-200 mb-2">
              <span>تحمل حرارتی و مقاومت در برابر اکسیداسیون در آتش</span>
              <span class="font-mono text-xs">
                <span class="text-[#ff477e]">{{ alloyA.scores.heat }} / ۱۰</span> (حداکثر {{ alloyA.maxTemp }}) vs 
                <span class="text-cyan-400">{{ alloyB.scores.heat }} / ۱۰</span> (حداکثر {{ alloyB.maxTemp }})
              </span>
            </div>
            <div class="space-y-1.5">
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-[#84012B] to-[#ff477e] h-full rounded-full transition-all duration-700" :style="{ width: `${alloyA.scores.heat * 10}%` }"></div>
              </div>
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-700" :style="{ width: `${alloyB.scores.heat * 10}%` }"></div>
              </div>
            </div>
          </div>

          <!-- شاخص ۴: جوش‌پذیری -->
          <div>
            <div class="flex justify-between items-center text-xs md:text-sm font-bold text-zinc-200 mb-2">
              <span>قابلیت جوشکاری و استحکام اتصالات</span>
              <span class="font-mono text-xs">
                <span class="text-[#ff477e]">{{ alloyA.scores.weldability }} / ۱۰</span> vs 
                <span class="text-cyan-400">{{ alloyB.scores.weldability }} / ۱۰</span>
              </span>
            </div>
            <div class="space-y-1.5">
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-[#84012B] to-[#ff477e] h-full rounded-full transition-all duration-700" :style="{ width: `${alloyA.scores.weldability * 10}%` }"></div>
              </div>
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-700" :style="{ width: `${alloyB.scores.weldability * 10}%` }"></div>
              </div>
            </div>
          </div>

          <!-- شاخص ۵: فرم‌پذیری و کشش سرد -->
          <div>
            <div class="flex justify-between items-center text-xs md:text-sm font-bold text-zinc-200 mb-2">
              <span>فرم‌پذیری، خم‌کاری و کشش عمیق (Deep Drawing)</span>
              <span class="font-mono text-xs">
                <span class="text-[#ff477e]">{{ alloyA.scores.formability }} / ۱۰</span> vs 
                <span class="text-cyan-400">{{ alloyB.scores.formability }} / ۱۰</span>
              </span>
            </div>
            <div class="space-y-1.5">
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-[#84012B] to-[#ff477e] h-full rounded-full transition-all duration-700" :style="{ width: `${alloyA.scores.formability * 10}%` }"></div>
              </div>
              <div class="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-700" :style="{ width: `${alloyB.scores.formability * 10}%` }"></div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- جدول تفصیلی آنالیز شیمیایی و عناصر متالورژی -->
      <section class="mb-16">
        <h3 class="text-2xl font-black text-white mb-4 flex items-center gap-3">
          <span class="w-2.5 h-6 bg-[#ff477e] rounded-full inline-block"></span>
          آنالیز شیمیایی دقیق عناصر (Chemical Composition)
        </h3>
        <p class="text-zinc-400 text-sm mb-6">درصد وزنی عناصر تشکیل‌دهنده آلیاژ طبق معتبرترین استانداردهای ASTM A240</p>

        <div class="overflow-x-auto rounded-2xl border border-white/10 bg-[#0c0c0e]">
          <table class="w-full text-right text-sm border-collapse">
            <thead>
              <tr class="border-b border-white/10 bg-white/5 text-zinc-300 font-mono text-xs">
                <th class="p-4 font-bold">عنصر شیمیایی</th>
                <th class="p-4 font-bold text-[#ff477e]">{{ alloyA.name }}</th>
                <th class="p-4 font-bold text-cyan-400">{{ alloyB.name }}</th>
                <th class="p-4 font-bold text-zinc-400">نقش متالورژیکی عنصر</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5 text-zinc-300 font-mono text-xs md:text-sm">
              <tr>
                <td class="p-4 font-bold text-white font-sans">کروم (Cr)</td>
                <td class="p-4 text-[#ff477e] font-bold">{{ alloyA.composition.Cr }}</td>
                <td class="p-4 text-cyan-400 font-bold">{{ alloyB.composition.Cr }}</td>
                <td class="p-4 text-zinc-400 font-sans">عامل اصلی ضدزنگ شدن (تشکیل لایه اکسید غیرفعال Passivation)</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-white font-sans">نیکل (Ni)</td>
                <td class="p-4 text-[#ff477e] font-bold">{{ alloyA.composition.Ni }}</td>
                <td class="p-4 text-cyan-400 font-bold">{{ alloyB.composition.Ni }}</td>
                <td class="p-4 text-zinc-400 font-sans">تثبیت ساختار نگیر (آستنیت)، افزایش انعطاف‌پذیری و چقرمگی</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-white font-sans">مولیبدن (Mo)</td>
                <td class="p-4 font-bold" :class="alloyA.composition.Mo !== 'ندارد' ? 'text-green-400' : 'text-zinc-500'">{{ alloyA.composition.Mo }}</td>
                <td class="p-4 font-bold" :class="alloyB.composition.Mo !== 'ندارد' ? 'text-green-400' : 'text-zinc-500'">{{ alloyB.composition.Mo }}</td>
                <td class="p-4 text-zinc-400 font-sans">سپر محافظتی در برابر اسید، آب دریا و کلر (تنها در ۳۱۶)</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-white font-sans">کربن (C)</td>
                <td class="p-4">{{ alloyA.composition.C }}</td>
                <td class="p-4">{{ alloyB.composition.C }}</td>
                <td class="p-4 text-zinc-400 font-sans">افزایش استحکام (در گریدهای L کربن کاهش یافته تا جوش‌پذیری بهتر شود)</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-white font-sans">منگنز (Mn)</td>
                <td class="p-4">{{ alloyA.composition.Mn }}</td>
                <td class="p-4">{{ alloyB.composition.Mn }}</td>
                <td class="p-4 text-zinc-400 font-sans">اکسیژن‌زدا و افزایش سختی (در گرید ۲۰۱ برای حذف نیکل به شدت بالاست)</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-white font-sans">سیلیسیم (Si)</td>
                <td class="p-4">{{ alloyA.composition.Si }}</td>
                <td class="p-4">{{ alloyB.composition.Si }}</td>
                <td class="p-4 text-zinc-400 font-sans">افزایش مقاومت به پوسته‌ریزی در دمای بالا (ویژه ۳۱۰s)</td>
              </tr>
              <tr>
                <td class="p-4 font-bold text-white font-sans">سایر افزودنی‌ها</td>
                <td class="p-4">{{ alloyA.composition.other }}</td>
                <td class="p-4">{{ alloyB.composition.other }}</td>
                <td class="p-4 text-zinc-400 font-sans">عناصری مثل تیتانیوم (Ti)، نیتروژن (N)، فسفر و گوگرد</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- مقایسه نقاط قوت و بهترین کاربردها -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        
        <!-- مزایا و کاربردهای آلیاژ A -->
        <div class="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8">
          <h4 class="text-lg font-black text-white mb-4 pb-3 border-b border-white/10 flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-[#ff477e]"></span>
            مزایا و کاربردهای کلیدی {{ alloyA.name }}
          </h4>
          
          <div class="mb-6">
            <span class="text-xs font-mono text-green-400 uppercase tracking-widest block mb-2 font-bold">نقاط قوت شاخص:</span>
            <ul class="space-y-2 text-xs md:text-sm text-zinc-300">
              <li v-for="(p, i) in alloyA.pros" :key="i" class="flex items-start gap-2">
                <span class="text-green-400 font-bold shrink-0">✓</span>
                <span>{{ p }}</span>
              </li>
            </ul>
          </div>

          <div>
            <span class="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2 font-bold">بیشترین کاربرد در صنعت:</span>
            <ul class="space-y-1.5 text-xs text-zinc-400">
              <li v-for="(u, i) in alloyA.bestFor" :key="i" class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#ff477e]"></span>
                <span>{{ u }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- مزایا و کاربردهای آلیاژ B -->
        <div class="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8">
          <h4 class="text-lg font-black text-white mb-4 pb-3 border-b border-white/10 flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-cyan-400"></span>
            مزایا و کاربردهای کلیدی {{ alloyB.name }}
          </h4>
          
          <div class="mb-6">
            <span class="text-xs font-mono text-green-400 uppercase tracking-widest block mb-2 font-bold">نقاط قوت شاخص:</span>
            <ul class="space-y-2 text-xs md:text-sm text-zinc-300">
              <li v-for="(p, i) in alloyB.pros" :key="i" class="flex items-start gap-2">
                <span class="text-green-400 font-bold shrink-0">✓</span>
                <span>{{ p }}</span>
              </li>
            </ul>
          </div>

          <div>
            <span class="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2 font-bold">بیشترین کاربرد در صنعت:</span>
            <ul class="space-y-1.5 text-xs text-zinc-400">
              <li v-for="(u, i) in alloyB.bestFor" :key="i" class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>{{ u }}</span>
              </li>
            </ul>
          </div>
        </div>

      </section>

      <!-- بخش مشاور هوشمند انتخاب آلیاژ برای پروژه (Interactive Smart Selector) -->
      <section class="bg-gradient-to-br from-[#0c0c0e] via-[#111116] to-[#0c0c0e] border-2 border-[#ff477e]/30 rounded-3xl p-6 md:p-10 mb-16 shadow-2xl relative overflow-hidden">
        <div class="max-w-3xl mb-8">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff477e]/10 border border-[#ff477e]/30 text-[#ff477e] text-xs font-bold font-mono mb-3">
            SMART SELECTION ENGINE
          </div>
          <h3 class="text-2xl md:text-3xl font-black text-white mb-2">نمی‌دانید کدام گرید برای پروژه شما مناسب است؟</h3>
          <p class="text-zinc-400 text-sm leading-relaxed">
            نوع محیط و کاربرد پروژه خود را انتخاب کنید تا متالورژیست هوشمند استیل مهفا بهترین آلیاژ با بیشترین بهره‌وری اقتصادی را به شما پیشنهاد دهد:
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
          <button
            v-for="guide in applicationGuides"
            :key="guide.id"
            @click="selectedApplication = guide.id"
            :class="[
              'p-4 rounded-xl border text-right transition-all flex flex-col justify-between gap-3',
              selectedApplication === guide.id
                ? 'bg-[#84012B] border-[#ff477e] text-white shadow-lg shadow-[#84012B]/40'
                : 'bg-white/5 border-white/10 hover:bg-white/10 text-zinc-300'
            ]"
          >
            <span class="text-2xl">{{ guide.icon }}</span>
            <span class="text-xs md:text-sm font-bold leading-snug">{{ guide.title }}</span>
          </button>
        </div>

        <!-- کارت پیشنهاد هوشمند نهایی -->
        <div class="bg-[#050505] border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-xl bg-[#84012B]/20 border border-[#ff477e]/30 flex items-center justify-center shrink-0 text-xl font-bold text-[#ff477e]">
              {{ currentGuide.recommended }}
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs text-zinc-400 font-mono">پیشنهاد مهفا:</span>
                <span class="text-base font-black text-white">استیل گرید {{ currentGuide.recommended }}</span>
              </div>
              <p class="text-xs md:text-sm text-zinc-300 leading-relaxed text-justify">
                {{ currentGuide.reason }}
              </p>
            </div>
          </div>

          <div class="shrink-0 flex items-center gap-3">
            <button 
              type="button"
              @click="applyRecommendedToComparator(currentGuide.recommended)"
              class="px-5 py-3 bg-[#ff477e]/20 hover:bg-[#84012B] border border-[#ff477e]/40 hover:border-[#ff477e] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg group cursor-pointer"
            >
              <span>تنظیم در مقایسه‌گر و مشاهده جدول</span>
              <svg class="w-4 h-4 text-[#ff477e] group-hover:text-white group-hover:translate-x-[-3px] transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </button>
            <NuxtLink 
              :to="alloys[currentGuide.recommended]?.buyUrl || '/category/ورق-استیل'" 
              class="px-5 py-3 bg-[#84012B] hover:bg-[#a30034] text-white rounded-xl text-xs font-bold transition-all shadow-lg"
            >
              استعلام قیمت روز
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- سوالات متداول متالورژی (FAQ Section) -->
      <section class="border-t border-white/10 pt-12">
        <h3 class="text-xl md:text-2xl font-black text-white mb-6">پرسش‌های متداول در انتخاب آلیاژ استیل</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-[#0c0c0e] border border-white/5 p-6 rounded-2xl">
            <h4 class="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <span class="text-[#ff477e] font-black">؟</span>
              تفاوت اصلی استیل ۳۰۴ و ۳۱۶ چیست؟
            </h4>
            <p class="text-xs text-zinc-400 leading-relaxed text-justify">
              استیل ۳۱۶ حاوی ۲ تا ۳ درصد مولیبدن (Mo) است که مقاومت آن را در برابر یون کلراید، اسیدها و آب دریا به شدت افزایش می‌دهد. استیل ۳۰۴ فاقد مولیبدن بوده و برای مصارف عمومی، غذایی و رطوبت معمولی مناسب‌تر و اقتصادی‌تر است.
            </p>
          </div>

          <div class="bg-[#0c0c0e] border border-white/5 p-6 rounded-2xl">
            <h4 class="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <span class="text-[#ff477e] font-black">؟</span>
              چرا استیل ۳۰۴ نگیر و استیل ۴۳۰ بگیر است؟
            </h4>
            <p class="text-xs text-zinc-400 leading-relaxed text-justify">
              استیل ۳۰۴ به دلیل حضور ۸ تا ۱۰ درصد نیکل دارای ساختار آستنیتی است و جذب آهنربا نمی‌شود. اما استیل ۴۳۰ فاقد نیکل بوده و ساختار فریتی دارد که آهنربا را کاملاً جذب می‌کند.
            </p>
          </div>

          <div class="bg-[#0c0c0e] border border-white/5 p-6 rounded-2xl">
            <h4 class="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <span class="text-[#ff477e] font-black">؟</span>
              آیا استیل ۲۰۱ برای فضای باز مناسب است؟
            </h4>
            <p class="text-xs text-zinc-400 leading-relaxed text-justify">
              خیر! استیل ۲۰۱ به دلیل نیکل پایین (حدود ۱ تا ۲ درصد) و منگنز بالا، در صورت قرارگیری در معرض باران، رطوبت یا نمک به مرور زمان دچار زنگ‌زدگی نقطه‌ای می‌شود و فقط برای محیط‌های داخلی خشک توصیه می‌شود.
            </p>
          </div>
        </div>
      </section>

    </div>

    <!-- اعلان پاپ‌آپ هوشمند فیدبک کاربر (Toast Notification) -->
    <Transition name="toast">
      <div 
        v-if="toastMessage" 
        class="fixed bottom-6 right-6 z-50 max-w-md bg-[#0c0c0e] border border-[#ff477e] text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3"
      >
        <span class="w-3 h-3 rounded-full bg-green-500 animate-pulse shrink-0"></span>
        <p class="text-xs font-bold leading-relaxed">{{ toastMessage }}</p>
        <button @click="toastMessage = ''" class="mr-auto text-zinc-400 hover:text-white text-xs font-bold p-1">✕</button>
      </div>
    </Transition>

  </main>
</template>

<style scoped>
@media print {
  body {
    background-color: #ffffff !important;
    color: #000000 !important;
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
