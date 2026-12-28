import type { Locale } from "@/types/metlife";

export interface NavSubItem {
  label: string;
  href: string;
  external?: boolean;
  isHeading?: boolean;
}

export interface NavSection {
  id: string;
  label: string;
  promoTitle: string;
  promoCopy: string;
  promoCta: string;
  promoHref: string;
  promoImage?: string;
  columns: {
    heading?: string;
    headingHref?: string;
    items: NavSubItem[];
  }[];
}

export const SITE_DICTIONARY = {
  en: {
    brandName: "MetLife Egypt",
    hotlineIndividuals: "Individuals: 19798",
    hotlineCorporate: "Corporate Medical 24/7: 19097",
    languageToggle: "العربية",
    loginLabel: "LOG IN",
    searchPlaceholder: "Search plans, medical providers, forms...",
    searchShortcut: "Ctrl+K",
    nav: [
      {
        id: "who-we-are",
        label: "WHO WE ARE",
        promoTitle: "Who We Are",
        promoCopy:
          "Since 1997 in Egypt and over 150 years globally, MetLife builds confident financial futures for families and enterprises.",
        promoCta: "Explore MetLife Egypt",
        promoHref: "/who-we-are",
        columns: [
          {
            items: [
              { label: "About Us", href: "/who-we-are#about" },
              { label: "Our Leadership", href: "/who-we-are#leadership" },
              { label: "Find Our Offices (11 Branches)", href: "/who-we-are#offices" },
              { label: "Careers", href: "/who-we-are#careers" },
              { label: "Stories Like Yours", href: "/who-we-are#stories" },
              { label: "Contact Us", href: "/#lets-connect" },
            ],
          },
        ],
      },
      {
        id: "individuals",
        label: "INDIVIDUALS",
        promoTitle: "Individuals",
        promoCopy:
          "Each one of us has a unique life story. Explore protection, savings, and health plans designed around yours.",
        promoCta: "View All Individual Plans",
        promoHref: "/individuals",
        columns: [
          {
            heading: "Life & Savings",
            headingHref: "/individuals",
            items: [
              { label: "New Term Plans", href: "/individuals?category=life" },
              { label: "International Wealth Builder (IWB)", href: "/individuals?plan=iwb" },
              { label: "Indexa (EGP / USD)", href: "/individuals?plan=indexa" },
              { label: "Super Saver", href: "/individuals?plan=super-saver" },
              { label: "Unit Linked Fund Performance", href: "/#fund-performance" },
            ],
          },
          {
            heading: "Accident & Health",
            headingHref: "/individuals?category=accident-health",
            items: [
              { label: "El Khomase (Olympic)", href: "/individuals?plan=el-khomase" },
              { label: "Halakat ElHemaia (Circles)", href: "/individuals?plan=circles-of-protection" },
              { label: "Awladna (Child Care)", href: "/individuals?plan=awladna" },
              { label: "Personal Accident (PAD)", href: "/individuals?plan=pad" },
              { label: "El Hemaia El Faekah (Critical Care)", href: "/individuals?plan=critical-care" },
              { label: "Extra Med", href: "/individuals?plan=extra-med" },
              { label: "New Forever (Annuity Certain)", href: "/individuals?plan=new-forever" },
            ],
          },
        ],
      },
      {
        id: "businesses",
        label: "BUSINESSES",
        promoTitle: "Businesses",
        promoCopy:
          "The future of your business depends on the people behind it. Tailored benefits from SMEs to multinationals.",
        promoCta: "Explore Business Solutions",
        promoHref: "/businesses",
        columns: [
          {
            heading: "Employee Benefits",
            headingHref: "/businesses",
            items: [
              { label: "Tailor Made Solutions", href: "/businesses#tailor-made" },
              { label: "SME Pre-Packaged Solutions", href: "/businesses#sme" },
              { label: "Group Personal Accident Plans", href: "/businesses#gpa" },
              { label: "Pension Defined Contribution Plan", href: "/businesses#pension" },
              { label: "MetLife OneShield App", href: "/businesses#oneshield" },
            ],
          },
          {
            heading: "Group Credit Life",
            headingHref: "/businesses#credit-life",
            items: [
              { label: "Consumer Loan Insurance", href: "/businesses#credit-life" },
              { label: "Credit Card Insurance", href: "/businesses#credit-life" },
              { label: "Mortgage Loan Insurance", href: "/businesses#credit-life" },
            ],
          },
        ],
      },
      {
        id: "partners",
        label: "PARTNERS & ADVISERS",
        promoTitle: "Partnerships",
        promoCopy: "Trusted relationships empower excellent service across Egypt's banking and advisory ecosystem.",
        promoCta: "Partner With Us",
        promoHref: "/partners",
        columns: [
          {
            items: [
              { label: "Bank Partnerships", href: "/partners#banks" },
              { label: "Exclusive Agents", href: "/partners#agents" },
              { label: "Independent Brokers", href: "/partners#brokers" },
              { label: "Employers", href: "/partners#employers" },
            ],
          },
        ],
      },
      {
        id: "help",
        label: "HOW WE CAN HELP YOU",
        promoTitle: "Self-Service & Support",
        promoCopy:
          "File or track claims, search 3,200+ medical providers, download official forms, and pay premiums online.",
        promoCta: "Open Help Center",
        promoHref: "/help",
        columns: [
          {
            items: [
              { label: "Make & Track a Claim", href: "/help?tab=claims" },
              { label: "Find a Medical Provider", href: "/help?tab=providers" },
              { label: "Request a Medical Approval", href: "/help?tab=approval" },
              { label: "Premium Payment Methods", href: "/help?tab=payments" },
              { label: "Forms Library (33 PDFs)", href: "/help?tab=forms" },
              { label: "myMetLife Policy Portal", href: "/help?tab=portal" },
              { label: "FAQs & Complaints", href: "/help?tab=faqs" },
            ],
          },
        ],
      },
    ] as NavSection[],
    heroSlides: [
      {
        id: "individuals",
        eyebrow: "Individuals",
        headline: "Solutions adapted to each life story.",
        subcopy:
          "Protect your family, fund your children's education, and grow wealth in EGP or USD with clarity and confidence.",
        ctaPrimary: "Explore Individual Plans",
        ctaSecondary: "Calculate Your Plan",
        href: "/individuals",
      },
      {
        id: "businesses",
        eyebrow: "Businesses",
        headline: "Customized solutions for the people behind your business.",
        subcopy:
          "From agile SMEs to multinationals — medical, life, pension, and credit protection backed by MetLife OneShield.",
        ctaPrimary: "Explore Business Solutions",
        ctaSecondary: "Request Corporate Proposal",
        href: "/businesses",
      },
      {
        id: "partners",
        eyebrow: "Partners",
        headline: "Trusted relationships empower excellent service.",
        subcopy:
          "Bancassurance alliances, licensed agents, and corporate brokers delivering financial security nationwide.",
        ctaPrimary: "Explore Partnerships",
        ctaSecondary: "Connect With Us",
        href: "/partners",
      },
    ],
    trustMetrics: [
      { value: "150+", label: "Years of Global Heritage" },
      { value: "1997", label: "First Multinational Insurer in Egypt" },
      { value: "270K+", label: "Customers Protected in Egypt" },
      { value: "3,227", label: "Approved Medical Providers" },
    ],
    sortingHat: {
      eyebrow: "SMART GUIDANCE",
      title: "What’s important to you right now?",
      subtitle: "Pick your priority to immediately surface tailored MetLife Egypt solutions.",
      intents: [
        {
          id: "protect-family",
          label: "Protect My Family",
          desc: "Life cover & unexpected risks",
          planIds: ["new-term-plans", "el-khomase", "circles-of-protection", "pad"],
        },
        {
          id: "grow-wealth",
          label: "Grow Wealth & Savings",
          desc: "EGP & USD investment plans",
          planIds: ["iwb", "indexa", "super-saver", "new-forever"],
        },
        {
          id: "educate-children",
          label: "Secure Children’s Future",
          desc: "Education & child care",
          planIds: ["awladna", "indexa", "iwb"],
        },
        {
          id: "health-critical",
          label: "Critical & Medical Shield",
          desc: "Illness & extra hospital cover",
          planIds: ["critical-care", "extra-med", "el-khomase"],
        },
        {
          id: "employee-benefits",
          label: "Benefits for Employees",
          desc: "Medical, GPA & Pension for teams",
          planIds: ["employee-benefits", "pension-plan", "group-credit-life"],
        },
      ],
    },
    footer: {
      copyright: "© 2026 Metropolitan Life Insurance Company, Cairo, Egypt - All Rights Reserved.",
      regulatory:
        "MetLife Egypt (Egyptian Joint Stock Company) — Regulated by the Financial Regulatory Authority (FRA) under License No. (10) issued January 7, 1997, Commercial Register No. (35103). Individuals Support: 19798 · Corporate Medical 24/7: 19097.",
      legalLinks: [
        { label: "Privacy Policy", href: "/help?tab=legal" },
        { label: "Legal Notices", href: "/help?tab=legal" },
        { label: "Articles of Association Amendments (PDF)", href: "PDF_ARTICLES" },
      ],
    },
  },
  ar: {
    brandName: "ميت لايف مصر",
    hotlineIndividuals: "الأفراد: 19798",
    hotlineCorporate: "الطبي للشركات 24/7: 19097",
    languageToggle: "English",
    loginLabel: "تسجيل الدخول",
    searchPlaceholder: "ابحث عن البرامج، مقدمي الخدمات الطبية، النماذج...",
    searchShortcut: "Ctrl+K",
    nav: [
      {
        id: "who-we-are",
        label: "من نحن",
        promoTitle: "من نحن",
        promoCopy:
          "منذ عام 1997 في مصر وأكثر من 150 عاماً عالمياً، تصمم ميت لايف حلولاً مالية تمنح الأفراد والشركات ثقة أكبر في المستقبل.",
        promoCta: "اقرأ المزيد",
        promoHref: "/who-we-are",
        columns: [
          {
            items: [
              { label: "عن ميت لايف مصر", href: "/who-we-are#about" },
              { label: "تعرف على قيادتنا", href: "/who-we-are#leadership" },
              { label: "اعثر على فروعنا (11 فرعاً)", href: "/who-we-are#offices" },
              { label: "الوظائف", href: "/who-we-are#careers" },
              { label: "قصص تشبه قصتك", href: "/who-we-are#stories" },
              { label: "تواصل معنا", href: "/#lets-connect" },
            ],
          },
        ],
      },
      {
        id: "individuals",
        label: "الأفراد",
        promoTitle: "الأفراد",
        promoCopy:
          "لكل شخص قصة حياة فريدة، ولهذا صممنا برامج حماية وادخار ورعاية صحية تتكيف مع كل مرحلة من حياتك.",
        promoCta: "استعرض كل برامج الأفراد",
        promoHref: "/individuals",
        columns: [
          {
            heading: "تأمين الحياة والادخار",
            headingHref: "/individuals",
            items: [
              { label: "برامج التأمين المؤقت (New Term)", href: "/individuals?category=life" },
              { label: "البرنامج الدولي لبناء الثروة (IWB)", href: "/individuals?plan=iwb" },
              { label: "إندكسا (جنيه / دولار)", href: "/individuals?plan=indexa" },
              { label: "الإدخاري الشامل (Super Saver)", href: "/individuals?plan=super-saver" },
              { label: "أداء الصناديق المرتبطة بالوحدات", href: "/#fund-performance" },
            ],
          },
          {
            heading: "الحوادث والرعاية الصحية",
            headingHref: "/individuals?category=accident-health",
            items: [
              { label: "الخماسي (أوليمبيك)", href: "/individuals?plan=el-khomase" },
              { label: "حلقات الحماية (الحوادث الشخصية)", href: "/individuals?plan=circles-of-protection" },
              { label: "أولادنا (تأمين الأبناء)", href: "/individuals?plan=awladna" },
              { label: "حماية 24 عالمياً (PAD)", href: "/individuals?plan=pad" },
              { label: "الحماية الفائقة (الأمراض الحرجة)", href: "/individuals?plan=critical-care" },
              { label: "إكسترا ميد", href: "/individuals?plan=extra-med" },
              { label: "العمر كله (New Forever)", href: "/individuals?plan=new-forever" },
            ],
          },
        ],
      },
      {
        id: "businesses",
        label: "الشركات",
        promoTitle: "الشركات",
        promoCopy:
          "مستقبل شركتك مهم، ولهذا صممنا برامج تأمينية ترعى مستقبل الأشخاص الذين يقفون وراء نجاحها.",
        promoCta: "استكشف حلول الشركات",
        promoHref: "/businesses",
        columns: [
          {
            heading: "مزايا الموظفين",
            headingHref: "/businesses",
            items: [
              { label: "برامج مصمّمة حسب احتياجاتك", href: "/businesses#tailor-made" },
              { label: "باقات الشركات الصغيرة والمتوسطة", href: "/businesses#sme" },
              { label: "الحوادث الشخصية الجماعية", href: "/businesses#gpa" },
              { label: "برنامج المعاش التقاعدي الجماعي", href: "/businesses#pension" },
              { label: "تطبيق MetLife OneShield", href: "/businesses#oneshield" },
            ],
          },
          {
            heading: "تأمين الحياة الائتماني الجماعي",
            headingHref: "/businesses#credit-life",
            items: [
              { label: "تأمين القروض الاستهلاكية", href: "/businesses#credit-life" },
              { label: "تأمين بطاقات الائتمان", href: "/businesses#credit-life" },
              { label: "تأمين التمويل العقاري", href: "/businesses#credit-life" },
            ],
          },
        ],
      },
      {
        id: "partners",
        label: "الشراكات والمستشارون",
        promoTitle: "الشراكات",
        promoCopy: "العلاقات المبنية على الثقة تُمكِّن من تقديم خدمة استثنائية في كل أنحاء مصر.",
        promoCta: "اكتشف الشراكات",
        promoHref: "/partners",
        columns: [
          {
            items: [
              { label: "شراكات التأمين البنكي", href: "/partners#banks" },
              { label: "وسطاء تأمين حصري", href: "/partners#agents" },
              { label: "وسطاء تأمين حر", href: "/partners#brokers" },
              { label: "أصحاب العمل", href: "/partners#employers" },
            ],
          },
        ],
      },
      {
        id: "help",
        label: "كيف يمكننا مساعدتك",
        promoTitle: "الخدمة الذاتية والدعم",
        promoCopy:
          "تقديم ومتابعة المطالبات، البحث في أكثر من 3,200 مقدم خدمة طبية، تحميل النماذج، ودفع الأقساط إلكترونياً.",
        promoCta: "افتح مركز المساعدة",
        promoHref: "/help",
        columns: [
          {
            items: [
              { label: "تقديم ومتابعة مطالبة", href: "/help?tab=claims" },
              { label: "البحث عن مقدم خدمة طبية", href: "/help?tab=providers" },
              { label: "طلب الموافقة الطبية المسبقة", href: "/help?tab=approval" },
              { label: "طرق دفع الأقساط", href: "/help?tab=payments" },
              { label: "مكتبة النماذج (33 نموذج PDF)", href: "/help?tab=forms" },
              { label: "بوابة إدارة الوثائق myMetLife", href: "/help?tab=portal" },
              { label: "الأسئلة الشائعة والشكاوى", href: "/help?tab=faqs" },
            ],
          },
        ],
      },
    ] as NavSection[],
    heroSlides: [
      {
        id: "individuals",
        eyebrow: "الأفراد",
        headline: "حلول تأمينية تتماشى مع كل قصة حياة.",
        subcopy:
          "احمِ عائلتك، خطط لتعليم أبنائك، ونمِّ مدخراتك بالجنيه أو الدولار بوضوح ومرونة كاملة.",
        ctaPrimary: "استكشف برامج الأفراد",
        ctaSecondary: "احسب خطتك الآن",
        href: "/individuals",
      },
      {
        id: "businesses",
        eyebrow: "الشركات",
        headline: "حلول مصممة خصيصًا لأهم أصول شركتك... موظفيك.",
        subcopy:
          "من الشركات الناشئة إلى المؤسسات الكبرى — تأمين طبي وحياة ومعاشات جماعية مدعومة بتطبيق MetLife OneShield.",
        ctaPrimary: "اكتشف حلول الشركات",
        ctaSecondary: "اطلب عرض شركات",
        href: "/businesses",
      },
      {
        id: "partners",
        eyebrow: "الشركاء",
        headline: "العلاقات المبنية على الثقة تُمكِّن من تقديم خدمة استثنائية.",
        subcopy:
          "تحالفات التأمين البنكي والوسطاء المعتمدون لتوفير حلول الحماية المالية في كافة محافظات مصر.",
        ctaPrimary: "استكشف الشراكات",
        ctaSecondary: "تواصل معنا",
        href: "/partners",
      },
    ],
    trustMetrics: [
      { value: "+150", label: "عاماً من الخبرة العالمية" },
      { value: "1997", label: "أول شركة عالمية مرخصة في مصر" },
      { value: "+270K", label: "عميل محمي في مصر" },
      { value: "3,227", label: "مقدم خدمة طبية معتمد" },
    ],
    sortingHat: {
      eyebrow: "توجيه ذكي للاحتياجات",
      title: "ما الذي يهمك في الوقت الحالي؟",
      subtitle: "اختر أولويتك الآن لتظهر لك فوراً برامج ميت لايف مصر الأنسب لهدفك.",
      intents: [
        {
          id: "protect-family",
          label: "حماية عائلتك ودخلك",
          desc: "تأمين حياة وحماية من غير المتوقع",
          planIds: ["new-term-plans", "el-khomase", "circles-of-protection", "pad"],
        },
        {
          id: "grow-wealth",
          label: "تنمية الثروة والادخار",
          desc: "خطط استثمارية بالجنيه والدولار",
          planIds: ["iwb", "indexa", "super-saver", "new-forever"],
        },
        {
          id: "educate-children",
          label: "تأمين مستقبل الأبناء",
          desc: "تعليم ورعاية شاملة للأبناء",
          planIds: ["awladna", "indexa", "iwb"],
        },
        {
          id: "health-critical",
          label: "حماية طبية وأمراض حرجة",
          desc: "دعم نقدي فوري وتغطية إضافية",
          planIds: ["critical-care", "extra-med", "el-khomase"],
        },
        {
          id: "employee-benefits",
          label: "مزايا مخصصة للموظفين",
          desc: "تأمين طبي وحياة ومعاش للشركات",
          planIds: ["employee-benefits", "pension-plan", "group-credit-life"],
        },
      ],
    },
    footer: {
      copyright: "© 2026 شركة متلايف لتأمينات الحياة، القاهرة، مصر - جميع الحقوق محفوظة.",
      regulatory:
        "شركة متلايف لتأمينات الحياة (شركة مساهمة مصرية) - خاضعة لإشراف ورقابة الهيئة العامة للرقابة المالية تحت ترخيص رقم (10) صادر بتاريخ 7 يناير لسنة 1997 - ومقيدة بالسجل التجاري رقم (35103). دعم الأفراد: 19798 · التأمين الطبي للشركات 24/7: 19097.",
      legalLinks: [
        { label: "سياسة الخصوصية", href: "/help?tab=legal" },
        { label: "الإشعارات القانونية", href: "/help?tab=legal" },
        { label: "تعديلات النظام الأساسي للشركة (PDF)", href: "PDF_ARTICLES" },
      ],
    },
  },
} as const;

export function tLocale(locale: Locale) {
  return SITE_DICTIONARY[locale];
}
