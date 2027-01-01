/**
 * MT Marketplace — Service Catalog
 * Central source of truth for service categories and service definitions.
 * UI components must consume this catalog instead of hardcoding services.
 */

export type ServiceFieldType =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "radio"
  | "date"
  | "checkbox";

export interface ServiceFieldOption {
  label: string;
  value: string;
}

export interface ServiceField {
  id: string;
  label: string;
  type: ServiceFieldType;
  required: boolean;
  placeholder?: string;
  options?: ServiceFieldOption[];
  helpText?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  description: string;
  overview: string;
  topics: string[];
  icon: string;
  color: "violet" | "cyan" | "pink" | "blue" | "amber" | "green";
  keywords: string[];
  sortOrder: number;
}

export interface ServiceDefinition {
  id: string;
  slug: string;
  categoryId: string;
  title: string;
  description: string;
  keywords: string[];
  fields: ServiceField[];
  featured?: boolean;
  active: boolean;
  sortOrder: number;
}

export const serviceCategories = [
  {
    id: "business",
    slug: "business",
    title: "کسب‌وکار و مشاوره",
    description: "برای تصمیم‌گیری، توسعه و مدیریت کسب‌وکار.",
    overview: "برای روشن‌تر کردن مسیر حرفه‌ای، بررسی چالش‌ها و برنامه‌ریزی برای رشد کسب‌وکار یا مسیر شغلی.",
    topics: ["برنامه‌ریزی و استراتژی","توسعه کسب‌وکار","مسیر شغلی","مدیریت و تصمیم‌گیری"],
    icon: "⌁",
    color: "violet",
    keywords: ["مشاوره", "کسب و کار", "مدیریت", "برنامه ریزی", "استارتاپ"],
    sortOrder: 1,
  },
  {
    id: "technology",
    slug: "technology",
    title: "فناوری و خدمات دیجیتال",
    description: "از طراحی سایت تا توسعه نرم‌افزار و راهکارهای دیجیتال.",
    overview: "از شکل‌گیری ایده‌ی دیجیتال تا طراحی وب‌سایت، توسعه نرم‌افزار و ساخت راهکارهای متناسب با نیاز پروژه.",
    topics: ["طراحی وب‌سایت","توسعه نرم‌افزار","راهکارهای دیجیتال","امکانات و زیرساخت"],
    icon: "⌘",
    color: "blue",
    keywords: ["دیجیتال", "فناوری", "کامپیوتر", "برنامه نویسی", "نرم افزار"],
    sortOrder: 2,
  },
  {
    id: "creative",
    slug: "creative",
    title: "هنر، طراحی و تولید محتوا",
    description: "برای خلق ایده‌ها، تصاویر و محتوای حرفه‌ای.",
    overview: "برای تولید محتوای متنی و بصری، ساخت تصاویر حرفه‌ای و ارائه‌ی بهتر محصولات و هویت برند.",
    topics: ["عکاسی محصول","عکاسی پرتره","تولید محتوا","طراحی و روایت بصری"],
    icon: "◉",
    color: "pink",
    keywords: ["هنر", "طراحی", "عکاسی", "فیلم", "محتوا", "گرافیک"],
    sortOrder: 3,
  },
  {
    id: "translation",
    slug: "translation",
    title: "ترجمه و امور اسناد",
    description: "ترجمه، ویرایش و آماده‌سازی مدارک و اسناد.",
    overview: "برای انتقال دقیق معنا، ترجمه‌ی متون و مدارک و آماده‌سازی محتوای زبانی عمومی یا تخصصی.",
    topics: ["ترجمه مدارک","ترجمه متون","ویرایش و بازبینی","متون تخصصی"],
    icon: "文",
    color: "cyan",
    keywords: ["ترجمه", "مدارک", "اسناد", "زبان", "مترجم"],
    sortOrder: 4,
  },
  {
    id: "education",
    slug: "education",
    title: "آموزش و یادگیری",
    description: "یادگیری مهارت‌های جدید با کمک متخصصان.",
    overview: "برای یادگیری هدفمند، تقویت مهارت‌ها و انتخاب مسیر آموزشی متناسب با سطح و برنامه‌ی شخصی.",
    topics: ["آموزش زبان","کلاس خصوصی","برنامه یادگیری","مهارت‌آموزی"],
    icon: "✳",
    color: "green",
    keywords: ["آموزش", "تدریس", "کلاس", "معلم", "یادگیری"],
    sortOrder: 5,
  },
  {
    id: "home",
    slug: "home",
    title: "خانه و ساختمان",
    description: "خدمات تعمیر، نگهداری، طراحی و بهبود فضای زندگی.",
    overview: "برای طراحی و بهینه‌سازی فضای مسکونی یا کاری و رسیدگی به نیازهای مربوط به خانه و ساختمان.",
    topics: ["طراحی داخلی","بهینه‌سازی فضا","تعمیر و نگهداری","خدمات ساختمان"],
    icon: "⌂",
    color: "amber",
    keywords: ["خانه", "ساختمان", "تعمیر", "نصب", "دکوراسیون"],
    sortOrder: 6,
  },
  {
    id: "events",
    slug: "events",
    title: "مراسم و رویدادها",
    description: "برنامه‌ریزی و اجرای رویدادهای شخصی و حرفه‌ای.",
    overview: "برای برنامه‌ریزی بهتر رویدادها و ثبت حرفه‌ای لحظه‌های مهم در مراسم و گردهمایی‌ها.",
    topics: ["عکاسی مراسم","رویدادهای حرفه‌ای","جشن و مناسبت","پوشش تصویری"],
    icon: "✧",
    color: "violet",
    keywords: ["مراسم", "رویداد", "جشن", "عروسی", "همایش"],
    sortOrder: 7,
  },
  {
    id: "professional",
    slug: "professional",
    title: "خدمات تخصصی و اداری",
    description: "دسترسی به مهارت‌ها و خدمات حرفه‌ای متنوع.",
    overview: "برای کارهای اجرایی، پشتیبانی اداری و فعالیت‌هایی که به نظم، پیگیری و دقت نیاز دارن.",
    topics: ["امور اداری","دستیار اجرایی","ورود اطلاعات","هماهنگی و پیگیری"],
    icon: "◇",
    color: "cyan",
    keywords: ["تخصصی", "اداری", "حرفه ای", "خدمات"],
    sortOrder: 8,
  },
] satisfies ServiceCategory[];

const commonFields: ServiceField[] = [
  {
    id: "delivery",
    label: "نحوه دریافت خدمت",
    type: "radio",
    required: true,
    options: [
      { label: "آنلاین", value: "online" },
      { label: "حضوری", value: "in_person" },
      { label: "فرقی نداره", value: "any" },
    ],
  },
];

// MT SERVICE CATALOG DEEP FIELDS V1
export const services = [
  {
    id: "business-consulting",
    slug: "business-consulting",
    categoryId: "business",
    title: "مشاوره کسب‌وکار",
    description: "دریافت راهنمایی برای راه‌اندازی یا توسعه کسب‌وکار.",
    keywords: ["مشاوره تخصصی", "توسعه کسب و کار", "استارتاپ", "مدیریت"],
    featured: true,
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "business-stage",
        label: "وضعیت فعلی کسب‌وکار",
        type: "select",
        required: true,
        options: [
          { label: "ایده اولیه", value: "idea" },
          { label: "در حال راه‌اندازی", value: "starting" },
          { label: "فعال و در حال فعالیت", value: "active" },
          { label: "در حال توسعه", value: "growing" },
        ],
      },
      {
        id: "business-industry",
        label: "حوزه فعالیت",
        type: "select",
        required: true,
        options: [
          { label: "فروش و بازرگانی", value: "commerce" },
          { label: "خدمات", value: "services" },
          { label: "فناوری و دیجیتال", value: "technology" },
          { label: "تولید و صنعت", value: "production" },
          { label: "آموزش", value: "education" },
          { label: "سایر حوزه‌ها", value: "other" },
        ],
      },
      {
        id: "consulting-topic",
        label: "موضوع اصلی مشاوره",
        type: "select",
        required: true,
        options: [
          { label: "بازاریابی و جذب مشتری", value: "marketing" },
          { label: "فروش و توسعه بازار", value: "sales" },
          { label: "برنامه‌ریزی مالی", value: "finance" },
          { label: "مدیریت و منابع انسانی", value: "management" },
          { label: "راه‌اندازی کسب‌وکار", value: "startup" },
          { label: "استراتژی و مدل کسب‌وکار", value: "strategy" },
          { label: "سایر موضوعات", value: "other" },
        ],
      },
      {
        id: "business-team-size",
        label: "تعداد تقریبی اعضای تیم",
        type: "select",
        required: false,
        options: [
          { label: "فقط خودم", value: "solo" },
          { label: "۲ تا ۵ نفر", value: "2-5" },
          { label: "۶ تا ۲۰ نفر", value: "6-20" },
          { label: "بیش از ۲۰ نفر", value: "20-plus" },
        ],
      },
      {
        id: "business-challenge",
        label: "مهم‌ترین مسئله یا هدف",
        type: "textarea",
        required: false,
        placeholder: "مثلاً افزایش فروش، ورود به بازار جدید یا بهبود فرایندها...",
      },
      ...commonFields,
    ],
  },
  {
    id: "career-consulting",
    slug: "career-consulting",
    categoryId: "business",
    title: "مشاوره مسیر شغلی",
    description: "بررسی مسیر حرفه‌ای، تغییر شغل و برنامه‌ریزی آینده.",
    keywords: ["شغل", "مسیر شغلی", "رزومه", "کاریابی"],
    active: true,
    sortOrder: 2,
    fields: [
      {
        id: "career-goal",
        label: "هدف اصلی",
        type: "select",
        required: true,
        options: [
          { label: "ورود به بازار کار", value: "entry" },
          { label: "تغییر شغل یا حوزه کاری", value: "change" },
          { label: "ارتقای شغلی", value: "promotion" },
          { label: "ساخت یا بهبود رزومه", value: "resume" },
          { label: "آمادگی مصاحبه", value: "interview" },
        ],
      },
      {
        id: "career-field",
        label: "حوزه یا عنوان شغلی موردنظر",
        type: "text",
        required: true,
        placeholder: "مثلاً طراحی محصول، حسابداری یا برنامه‌نویسی...",
      },
      {
        id: "career-experience",
        label: "سابقه کاری مرتبط",
        type: "select",
        required: true,
        options: [
          { label: "بدون سابقه", value: "none" },
          { label: "کمتر از ۲ سال", value: "under-2" },
          { label: "۲ تا ۵ سال", value: "2-5" },
          { label: "بیش از ۵ سال", value: "over-5" },
        ],
      },
      {
        id: "career-support",
        label: "نوع راهنمایی موردنیاز",
        type: "select",
        required: true,
        options: [
          { label: "بررسی و نگارش رزومه", value: "cv" },
          { label: "تمرین مصاحبه", value: "interview" },
          { label: "برنامه‌ریزی مسیر شغلی", value: "planning" },
          { label: "بهبود پروفایل حرفه‌ای", value: "profile" },
          { label: "هنوز مطمئن نیستم", value: "unsure" },
        ],
      },
      {
        id: "career-context",
        label: "توضیح تکمیلی (اختیاری)",
        type: "textarea",
        required: false,
        placeholder: "وضعیت فعلی و نتیجه‌ای که انتظار داری...",
      },
      ...commonFields,
    ],
  },
  {
    id: "website-design",
    slug: "website-design",
    categoryId: "technology",
    title: "طراحی و توسعه وب‌سایت",
    description: "طراحی سایت شرکتی، فروشگاهی و پلتفرم‌های اختصاصی.",
    keywords: ["طراحی سایت", "ساخت سایت", "فروشگاه اینترنتی", "وب دیزاین", "برنامه نویسی وب"],
    featured: true,
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "website-type",
        label: "نوع وب‌سایت",
        type: "select",
        required: true,
        options: [
          { label: "شرکتی", value: "corporate" },
          { label: "فروشگاهی", value: "ecommerce" },
          { label: "شخصی و نمونه‌کار", value: "portfolio" },
          { label: "پلتفرم اختصاصی", value: "platform" },
          { label: "هنوز مطمئن نیستم", value: "unsure" },
        ],
      },
      {
        id: "website-purpose",
        label: "هدف اصلی وب‌سایت",
        type: "select",
        required: true,
        options: [
          { label: "معرفی شرکت یا خدمات", value: "presentation" },
          { label: "فروش آنلاین", value: "online-sales" },
          { label: "دریافت سفارش و درخواست", value: "leads" },
          { label: "ساخت یک سامانه یا پلتفرم", value: "platform" },
          { label: "سایر موارد", value: "other" },
        ],
      },
      {
        id: "existing-website",
        label: "آیا وب‌سایت فعالی داری؟",
        type: "radio",
        required: true,
        options: [
          { label: "بله", value: "yes" },
          { label: "خیر", value: "no" },
        ],
      },
      {
        id: "website-page-count",
        label: "تعداد تقریبی صفحات",
        type: "number",
        required: false,
        placeholder: "مثلاً ۸",
      },
      {
        id: "website-content-ready",
        label: "محتوای متنی و تصاویر آماده است؟",
        type: "radio",
        required: false,
        options: [
          { label: "بله، آماده است", value: "ready" },
          { label: "خیر، نیاز به تولید محتوا دارم", value: "needed" },
          { label: "بخشی آماده است", value: "partial" },
        ],
      },
      {
        id: "website-features",
        label: "امکانات موردنیاز",
        type: "textarea",
        required: false,
        placeholder: "مثلاً درگاه پرداخت، پنل کاربری، رزرو یا جست‌وجو...",
      },
      ...commonFields,
    ],
  },
  {
    id: "software-development",
    slug: "software-development",
    categoryId: "technology",
    title: "توسعه نرم‌افزار",
    description: "ساخت نرم‌افزارها و ابزارهای اختصاصی.",
    keywords: ["برنامه نویسی", "توسعه نرم افزار", "اپلیکیشن", "نرم افزار اختصاصی"],
    active: true,
    sortOrder: 2,
    fields: [
      {
        id: "software-platform",
        label: "پلتفرم موردنظر",
        type: "select",
        required: true,
        options: [
          { label: "وب", value: "web" },
          { label: "اندروید", value: "android" },
          { label: "iOS", value: "ios" },
          { label: "دسکتاپ", value: "desktop" },
          { label: "چند پلتفرم", value: "multiple" },
        ],
      },
      {
        id: "software-project-type",
        label: "نوع محصول نرم‌افزاری",
        type: "select",
        required: true,
        options: [
          { label: "اپلیکیشن یا نرم‌افزار جدید", value: "new" },
          { label: "توسعه محصول موجود", value: "extension" },
          { label: "اتوماسیون و ابزار داخلی", value: "automation" },
          { label: "رفع خطا و بهینه‌سازی", value: "maintenance" },
        ],
      },
      {
        id: "software-audience",
        label: "کاربران اصلی نرم‌افزار",
        type: "select",
        required: false,
        options: [
          { label: "استفاده شخصی", value: "personal" },
          { label: "کارکنان یک مجموعه", value: "internal" },
          { label: "مشتریان و عموم کاربران", value: "public" },
          { label: "سازمان‌ها و کسب‌وکارها", value: "business" },
        ],
      },
      {
        id: "software-existing-system",
        label: "آیا نسخه یا سیستم فعلی وجود دارد؟",
        type: "radio",
        required: false,
        options: [
          { label: "بله", value: "yes" },
          { label: "خیر", value: "no" },
        ],
      },
      {
        id: "software-integrations",
        label: "اتصال به سرویس‌ها یا سامانه‌های دیگر",
        type: "textarea",
        required: false,
        placeholder: "مثلاً درگاه پرداخت، پیامک، حسابداری یا API...",
      },
      {
        id: "software-details",
        label: "قابلیت‌ها و خروجی مورد انتظار",
        type: "textarea",
        required: true,
        placeholder: "مهم‌ترین کارهایی که نرم‌افزار باید انجام دهد...",
      },
      ...commonFields,
    ],
  },
  {
    id: "product-photography",
    slug: "product-photography",
    categoryId: "creative",
    title: "عکاسی محصول",
    description: "عکاسی حرفه‌ای از محصولات برای فروشگاه و تبلیغات.",
    keywords: ["عکاسی محصول", "عکس تبلیغاتی", "عکاسی صنعتی", "تصویر محصول"],
    featured: true,
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "product-count",
        label: "تعداد تقریبی محصولات",
        type: "number",
        required: true,
        placeholder: "مثلاً ۲۰",
      },
      {
        id: "product-category",
        label: "نوع محصولات",
        type: "text",
        required: true,
        placeholder: "مثلاً پوشاک، لوازم آرایشی یا مواد غذایی...",
      },
      {
        id: "photo-style",
        label: "سبک عکاسی",
        type: "select",
        required: true,
        options: [
          { label: "پس‌زمینه ساده", value: "plain" },
          { label: "تبلیغاتی و خلاقانه", value: "creative" },
          { label: "سبک فروشگاهی", value: "ecommerce" },
          { label: "نیاز به راهنمایی دارم", value: "unsure" },
        ],
      },
      {
        id: "photo-usage",
        label: "محل استفاده از تصاویر",
        type: "select",
        required: true,
        options: [
          { label: "فروشگاه اینترنتی", value: "store" },
          { label: "شبکه‌های اجتماعی", value: "social" },
          { label: "کاتالوگ و تبلیغات چاپی", value: "print" },
          { label: "کمپین تبلیغاتی", value: "campaign" },
        ],
      },
      {
        id: "photo-location",
        label: "محل انجام عکاسی",
        type: "select",
        required: false,
        options: [
          { label: "استودیو", value: "studio" },
          { label: "محل مشتری", value: "client" },
          { label: "هنوز مشخص نیست", value: "undecided" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "portrait-photography",
    slug: "portrait-photography",
    categoryId: "creative",
    title: "عکاسی پرتره",
    description: "عکاسی شخصی، حرفه‌ای و پرتره در استودیو یا فضای باز.",
    keywords: ["عکاسی چهره", "پرتره", "عکس شخصی", "هدشات"],
    active: true,
    sortOrder: 2,
    fields: [
      {
        id: "portrait-purpose",
        label: "هدف عکاسی",
        type: "select",
        required: true,
        options: [
          { label: "شخصی", value: "personal" },
          { label: "کاری و رزومه", value: "professional" },
          { label: "شبکه‌های اجتماعی", value: "social" },
          { label: "مدلینگ", value: "modeling" },
        ],
      },
      {
        id: "portrait-count",
        label: "تعداد افراد",
        type: "number",
        required: false,
        placeholder: "مثلاً ۱",
      },
      {
        id: "portrait-location",
        label: "فضای عکاسی",
        type: "select",
        required: true,
        options: [
          { label: "استودیو", value: "studio" },
          { label: "فضای باز", value: "outdoor" },
          { label: "محل موردنظر من", value: "client-location" },
          { label: "نیاز به پیشنهاد دارم", value: "suggest" },
        ],
      },
      {
        id: "portrait-retouching",
        label: "ویرایش و روتوش تصاویر",
        type: "select",
        required: false,
        options: [
          { label: "روتوش حرفه‌ای", value: "professional" },
          { label: "ویرایش معمولی", value: "basic" },
          { label: "بدون روتوش", value: "none" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "content-production",
    slug: "content-production",
    categoryId: "creative",
    title: "تولید محتوا",
    description: "تولید محتوای متنی، تصویری و ویدیویی برای برندها.",
    keywords: ["تولید محتوا", "محتوای شبکه اجتماعی", "سناریو", "کپی رایتینگ"],
    featured: true,
    active: true,
    sortOrder: 3,
    fields: [
      {
        id: "content-type",
        label: "نوع محتوای موردنیاز",
        type: "select",
        required: true,
        options: [
          { label: "متنی", value: "text" },
          { label: "تصویر و گرافیک", value: "visual" },
          { label: "ویدیو و ریلز", value: "video" },
          { label: "ترکیبی", value: "mixed" },
        ],
      },
      {
        id: "content-volume",
        label: "حجم تقریبی محتوا",
        type: "number",
        required: false,
        placeholder: "مثلاً تعداد پست، مقاله یا ویدیو",
      },
      {
        id: "content-platform",
        label: "محل انتشار",
        type: "text",
        required: true,
        placeholder: "مثلاً اینستاگرام، وب‌سایت یا لینکدین...",
      },
      {
        id: "content-tone",
        label: "لحن یا سبک محتوا",
        type: "select",
        required: false,
        options: [
          { label: "رسمی و تخصصی", value: "formal" },
          { label: "صمیمی و محاوره‌ای", value: "friendly" },
          { label: "تبلیغاتی و فروش‌محور", value: "sales" },
          { label: "آموزشی", value: "educational" },
          { label: "نیاز به پیشنهاد دارم", value: "unsure" },
        ],
      },
      {
        id: "content-language",
        label: "زبان محتوا",
        type: "select",
        required: false,
        options: [
          { label: "فارسی", value: "fa" },
          { label: "انگلیسی", value: "en" },
          { label: "دو زبانه", value: "bilingual" },
          { label: "سایر", value: "other" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "document-translation",
    slug: "document-translation",
    categoryId: "translation",
    title: "ترجمه مدارک",
    description: "ترجمه متون و اسناد عمومی یا تخصصی.",
    keywords: ["ترجمه مدارک", "ترجمه رسمی", "مترجم", "ترجمه اسناد"],
    featured: true,
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "document-type",
        label: "نوع مدرک یا متن",
        type: "select",
        required: true,
        options: [
          { label: "مدارک هویتی و شخصی", value: "personal" },
          { label: "تحصیلی و دانشگاهی", value: "academic" },
          { label: "حقوقی و رسمی", value: "legal" },
          { label: "تجاری و شرکتی", value: "business" },
          { label: "متن عمومی یا تخصصی", value: "general" },
        ],
      },
      {
        id: "source-language",
        label: "زبان مبدأ",
        type: "text",
        required: true,
        placeholder: "مثلاً فارسی",
      },
      {
        id: "target-language",
        label: "زبان مقصد",
        type: "text",
        required: true,
        placeholder: "مثلاً انگلیسی",
      },
      {
        id: "translation-type",
        label: "نوع ترجمه",
        type: "select",
        required: true,
        options: [
          { label: "رسمی", value: "official" },
          { label: "غیررسمی", value: "unofficial" },
          { label: "تخصصی", value: "specialized" },
          { label: "هنوز نمی‌دانم", value: "unsure" },
        ],
      },
      {
        id: "translation-pages",
        label: "تعداد تقریبی صفحات",
        type: "number",
        required: false,
        placeholder: "مثلاً ۱۰",
      },
      {
        id: "translation-output",
        label: "قالب فایل خروجی",
        type: "select",
        required: false,
        options: [
          { label: "Word", value: "word" },
          { label: "PDF", value: "pdf" },
          { label: "نسخه چاپی", value: "print" },
          { label: "تفاوتی ندارد", value: "any" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "language-tutoring",
    slug: "language-tutoring",
    categoryId: "education",
    title: "آموزش زبان",
    description: "کلاس خصوصی و آموزش زبان متناسب با سطح و هدف.",
    keywords: ["تدریس زبان", "معلم زبان", "کلاس زبان", "آموزش انگلیسی"],
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "language",
        label: "زبان موردنظر",
        type: "text",
        required: true,
        placeholder: "مثلاً انگلیسی، آلمانی یا فرانسه...",
      },
      {
        id: "language-level",
        label: "سطح فعلی",
        type: "select",
        required: true,
        options: [
          { label: "مبتدی", value: "beginner" },
          { label: "متوسط", value: "intermediate" },
          { label: "پیشرفته", value: "advanced" },
          { label: "نمی‌دانم", value: "unknown" },
        ],
      },
      {
        id: "language-goal",
        label: "هدف یادگیری",
        type: "select",
        required: true,
        options: [
          { label: "مکالمه روزمره", value: "conversation" },
          { label: "مهاجرت", value: "migration" },
          { label: "تحصیل و آزمون", value: "academic" },
          { label: "کار و کسب‌وکار", value: "business" },
          { label: "تقویت عمومی", value: "general" },
        ],
      },
      {
        id: "language-format",
        label: "شیوه برگزاری کلاس",
        type: "select",
        required: true,
        options: [
          { label: "آنلاین", value: "online" },
          { label: "حضوری", value: "in-person" },
          { label: "فرقی ندارد", value: "any" },
        ],
      },
      {
        id: "language-frequency",
        label: "تعداد جلسات در هفته",
        type: "select",
        required: false,
        options: [
          { label: "یک جلسه", value: "1" },
          { label: "دو جلسه", value: "2" },
          { label: "سه جلسه یا بیشتر", value: "3-plus" },
          { label: "توافقی", value: "flexible" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "interior-design",
    slug: "interior-design",
    categoryId: "home",
    title: "طراحی داخلی",
    description: "طراحی و بهینه‌سازی فضای مسکونی و تجاری.",
    keywords: ["دکوراسیون", "طراحی خانه", "طراحی فضای داخلی", "معماری داخلی"],
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "space-type",
        label: "نوع فضا",
        type: "select",
        required: true,
        options: [
          { label: "مسکونی", value: "residential" },
          { label: "اداری", value: "office" },
          { label: "تجاری", value: "commercial" },
          { label: "سایر فضاها", value: "other" },
        ],
      },
      {
        id: "space-size",
        label: "متراژ تقریبی (متر مربع)",
        type: "number",
        required: false,
        placeholder: "مثلاً ۱۲۰",
      },
      {
        id: "space-room-count",
        label: "تعداد اتاق یا بخش‌ها",
        type: "number",
        required: false,
        placeholder: "مثلاً ۴",
      },
      {
        id: "design-style",
        label: "سبک طراحی موردعلاقه",
        type: "select",
        required: false,
        options: [
          { label: "مدرن", value: "modern" },
          { label: "مینیمال", value: "minimal" },
          { label: "کلاسیک", value: "classic" },
          { label: "نئوکلاسیک", value: "neoclassic" },
          { label: "هنوز مشخص نیست", value: "unsure" },
        ],
      },
      {
        id: "design-scope",
        label: "دامنه خدمات موردنیاز",
        type: "select",
        required: true,
        options: [
          { label: "طراحی و ایده‌پردازی", value: "concept" },
          { label: "طراحی سه‌بعدی و رندر", value: "3d" },
          { label: "طراحی و نظارت اجرا", value: "design-supervision" },
          { label: "بازسازی و تغییر دکوراسیون", value: "renovation" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "event-photography",
    slug: "event-photography",
    categoryId: "events",
    title: "عکاسی مراسم و رویداد",
    description: "ثبت حرفه‌ای لحظات مراسم، همایش‌ها و رویدادها.",
    keywords: ["عکاسی مراسم", "عکاسی عروسی", "عکاسی همایش", "عکاس رویداد"],
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "event-type",
        label: "نوع مراسم",
        type: "select",
        required: true,
        options: [
          { label: "عروسی و نامزدی", value: "wedding" },
          { label: "تولد و جشن", value: "celebration" },
          { label: "همایش و رویداد", value: "conference" },
          { label: "سایر", value: "other" },
        ],
      },
      {
        id: "event-date",
        label: "تاریخ مراسم",
        type: "date",
        required: false,
      },
      {
        id: "event-city",
        label: "شهر و محل برگزاری",
        type: "text",
        required: true,
        placeholder: "مثلاً تهران، سالن یا نشانی محل...",
      },
      {
        id: "event-duration",
        label: "مدت زمان پوشش مراسم (ساعت)",
        type: "number",
        required: false,
        placeholder: "مثلاً ۴",
      },
      {
        id: "event-attendees",
        label: "تعداد تقریبی مهمانان",
        type: "number",
        required: false,
        placeholder: "مثلاً ۱۰۰",
      },
      {
        id: "event-coverage",
        label: "نوع پوشش تصویری",
        type: "select",
        required: true,
        options: [
          { label: "عکاسی", value: "photo" },
          { label: "فیلم‌برداری", value: "video" },
          { label: "عکاسی و فیلم‌برداری", value: "both" },
        ],
      },
      ...commonFields,
    ],
  },
  {
    id: "administrative-assistance",
    slug: "administrative-assistance",
    categoryId: "professional",
    title: "امور اداری و اجرایی",
    description: "دریافت کمک برای انجام کارهای اداری و اجرایی.",
    keywords: ["امور اداری", "دستیار", "کارهای اجرایی", "خدمات اداری"],
    active: true,
    sortOrder: 1,
    fields: [
      {
        id: "assistance-type",
        label: "نوع کار اداری یا اجرایی",
        type: "select",
        required: true,
        options: [
          { label: "ورود اطلاعات و ثبت داده", value: "data-entry" },
          { label: "تنظیم و آماده‌سازی اسناد", value: "documents" },
          { label: "پیگیری و هماهنگی", value: "coordination" },
          { label: "تحقیق و جمع‌آوری اطلاعات", value: "research" },
          { label: "پشتیبانی اجرایی", value: "operations" },
          { label: "سایر امور", value: "other" },
        ],
      },
      {
        id: "assistance-volume",
        label: "حجم تقریبی کار",
        type: "select",
        required: false,
        options: [
          { label: "یک کار موردی", value: "one-off" },
          { label: "چند مورد محدود", value: "few" },
          { label: "حجم زیاد اطلاعات یا اسناد", value: "large" },
          { label: "نیاز به بررسی دارد", value: "review" },
        ],
      },
      {
        id: "assistance-frequency",
        label: "تکرار یا مدت همکاری",
        type: "select",
        required: false,
        options: [
          { label: "یک‌باره", value: "once" },
          { label: "روزانه", value: "daily" },
          { label: "هفتگی", value: "weekly" },
          { label: "ماهانه", value: "monthly" },
          { label: "بلندمدت", value: "ongoing" },
        ],
      },
      {
        id: "assistance-details",
        label: "جزئیات کار موردنیاز",
        type: "textarea",
        required: true,
        placeholder: "چه خروجی یا نتیجه‌ای باید تحویل داده شود؟",
      },
      ...commonFields,
    ],
  },
] satisfies ServiceDefinition[];

/**
 * Normalize Persian and Arabic text before searching.
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLocaleLowerCase("fa")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/إ|أ|ٱ/g, "ا")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200c\u200f\u200e]/g, " ")
    .replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    )
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getServicesByCategory(categoryId: string): ServiceDefinition[] {
  return services
    .filter((service) => service.active && service.categoryId === categoryId)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function searchServices(query: string): ServiceDefinition[] {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return services
      .filter((service) => service.active)
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  const queryTokens = normalizedQuery.split(" ");

  return services
    .filter((service) => service.active)
    .map((service) => {
      const category = serviceCategories.find(
        (item) => item.id === service.categoryId
      );

      const searchableText = normalizeSearchText(
        [
          service.title,
          service.description,
          ...service.keywords,
          category?.title ?? "",
          ...(category?.keywords ?? []),
        ].join(" ")
      );

      let score = 0;

      if (searchableText.includes(normalizedQuery)) {
        score += 10;
      }

      for (const token of queryTokens) {
        if (token.length > 1 && searchableText.includes(token)) {
          score += 2;
        }
      }

      if (service.featured) {
        score += 0.5;
      }

      return { service, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.service);
}

export function getCategoryById(categoryId: string) {
  return serviceCategories.find((category) => category.id === categoryId);
}

export function getServiceById(serviceId: string) {
  return services.find(
    (service) => service.id === serviceId && service.active
  );
}
