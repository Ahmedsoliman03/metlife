import type {
  BranchOffice,
  FaqItem,
  FundStrategy,
  InsuranceFormItem,
  InsurancePlan,
  MedicalProvider,
  PaymentChannel,
} from "@/types/metlife";
import { METLIFE_ASSETS } from "@/lib/assets";

export const INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: "iwb",
    slug: "iwb",
    audience: "individuals",
    category: "savings",
    badge: { en: "Wealth Flagship", ar: "الأكثر طلباً للادخار" },
    title: {
      en: "International Wealth Builder (IWB)",
      ar: "البرنامج الدولي لبناء الثروة (IWB)",
    },
    subtitle: {
      en: "Structured long-term wealth & family protection",
      ar: "برنامج منظم ومدروس لزيادة ثروة عائلتك",
    },
    description: {
      en: "A systematic wealth-building and life protection program tailored to grow your family's long-term financial security with flexible multi-strategy investment options.",
      ar: "برنامج منظم يجمع بين الحماية التأمينية على الحياة وبناء الثروة طويلة الأجل لعائلتك مع خيارات استثمارية مرنة ومتنوعة.",
    },
    currency: ["EGP", "USD"],
    minTermYears: 5,
    maxTermYears: 25,
    highlights: {
      en: [
        "Unit-linked investment strategies",
        "Life protection from day one",
        "Flexible contribution frequency",
      ],
      ar: [
        "استثمار مرتبط بصناديق متعددة الاستراتيجيات",
        "تغطية وحماية تأمينية من اليوم الأول",
        "مرونة في دورية سداد الأقساط",
      ],
    },
    idealFor: {
      en: "Families building multi-year wealth or USD/EGP reserves",
      ar: "العائلات الراغبة في تكوين ثروة طويلة الأجل بالجنيه أو الدولار",
    },
    officialPathEn: "/en/individuals/savings-investments-pIan-IWB/iwb/",
    officialPathAr: "/ar/individuals/savings-investments-pIan-IWB/iwb/",
    imageUrl: METLIFE_ASSETS.cards.iwb,
    featured: true,
  },
  {
    id: "indexa",
    slug: "indexa",
    audience: "individuals",
    category: "savings",
    badge: { en: "Flexible EGP & USD", ar: "مرن بالجنيه والدولار" },
    title: {
      en: "Indexa",
      ar: "إندكسا (Indexa)",
    },
    subtitle: {
      en: "Goal-linked life insurance & investment",
      ar: "حماية واستثمار مرتبط بأهدافك المستقبلية",
    },
    description: {
      en: "Available in EGP and USD, Indexa links your life insurance with Conservative, Balanced, Aggressive, Islamic, or Gold investment strategies for retirement, home purchase, or children's education.",
      ar: "برنامج تأمين واستثمار مرن متاح بالجنيه المصري والدولار الأمريكي، يتيح ربط أهدافك كالتقاعد أو تعليم الأبناء باستراتيجيات استثمار متنوعة.",
    },
    currency: ["EGP", "USD"],
    minTermYears: 5,
    maxTermYears: 30,
    highlights: {
      en: [
        "Available in EGP & USD",
        "Switch between 5 investment strategies",
        "Partial withdrawal flexibility after vesting",
      ],
      ar: [
        "متاح بالجنيه المصري والدولار الأمريكي",
        "إمكانية التحويل بين 5 استراتيجيات استثمار",
        "مرونة في السحب الجزئي بعد فترة الاستحقاق",
      ],
    },
    idealFor: {
      en: "Professionals planning retirement, home, or education milestones",
      ar: "المهنيون المخططون للتقاعد أو شراء منزل أو تعليم الأبناء",
    },
    officialPathEn: "/en/individuals/savings-investments-pIan-IWB/indexa/",
    officialPathAr: "/ar/individuals/savings-investments-pIan-IWB/indexa/",
    featured: true,
  },
  {
    id: "super-saver",
    slug: "supersaver",
    audience: "individuals",
    category: "savings",
    title: {
      en: "Super Saver",
      ar: "الإدخاري الشامل (Super Saver)",
    },
    subtitle: {
      en: "Short funding horizon, long-term protection",
      ar: "فترة سداد قصيرة ونمو استثماري ممتد",
    },
    description: {
      en: "Designed for disciplined savers seeking strong medium-to-long-term capital accumulation paired with guaranteed life protection.",
      ar: "مصمم لمساعدتك على الادخار والاستثمار بكفاءة على المدى المتوسط والطويل مع حماية تأمينية مضمونة.",
    },
    currency: ["EGP"],
    minTermYears: 5,
    maxTermYears: 20,
    highlights: {
      en: [
        "Accelerated contribution period",
        "Compounded growth potential",
        "Built-in life insurance shield",
      ],
      ar: [
        "فترة سداد مركزة وقصيرة نسبياً",
        "نمو تراكمي لعوائد الاستثمار",
        "حماية تأمينية مدمجة على الحياة",
      ],
    },
    idealFor: {
      en: "Savers who want to lock in contributions early",
      ar: "المدخرون الراغبون في إنهاء الأقساط مبكراً مع استمرار الاستثمار",
    },
    officialPathEn: "/en/individuals/savings-investments-pIan-IWB/supersaver/",
    officialPathAr: "/ar/individuals/savings-investments-pIan-IWB/supersaver/",
  },
  {
    id: "new-term-plans",
    slug: "new-term-plans",
    audience: "individuals",
    category: "life",
    badge: { en: "Pure Protection", ar: "حماية خالصة" },
    title: {
      en: "New Term Plans",
      ar: "برامج التأمين المؤقت (New Term)",
    },
    subtitle: {
      en: "High-limit life cover at accessible premiums",
      ar: "تغطية حياة عالية بتكلفة سنوية اقتصادية",
    },
    description: {
      en: "Flexible and affordable term life insurance delivering a guaranteed lump-sum payout to your dependents if the unexpected happens during your policy term.",
      ar: "تأمين حياة مؤقت مرن وبتكلفة تنافسية يوفر مبلغاً مالياً مضموناً لعائلتك ومن تعولهم في حال حدوث طارئ لا قدر الله.",
    },
    currency: ["EGP", "USD"],
    minTermYears: 1,
    maxTermYears: 30,
    highlights: {
      en: [
        "Maximum protection per pound spent",
        "Customizable term lengths",
        "Optional accidental & disability riders",
      ],
      ar: [
        "أعلى قيمة تغطية بأقل قسط ممكن",
        "مرونة في اختيار مدة الوثيقة",
        "مزايا إضافية للحوادث والعجز",
      ],
    },
    idealFor: {
      en: "Breadwinners & mortgage holders securing family income",
      ar: "أرباب الأسر وأصحاب الالتزامات التمويلية لحماية دخل الأسرة",
    },
    officialPathEn: "/en/individuals/life-insurance/new-term-plans/",
    officialPathAr: "/ar/individuals/life-insurance/new-term-plans/",
  },
  {
    id: "awladna",
    slug: "child-care",
    audience: "individuals",
    category: "accident-health",
    badge: { en: "Education & Kids", ar: "مستقبل الأبناء" },
    title: {
      en: "Awladna (Child Care)",
      ar: "أولادنا (تأمين الأبناء)",
    },
    subtitle: {
      en: "Safeguard your children's education & future",
      ar: "حماية تعليم الأبناء ومستقبلهم المالي",
    },
    description: {
      en: "Specialized child care & education protection plan ensuring your children's schooling and dreams stay uninterrupted regardless of life's uncertainties.",
      ar: "برنامج متخصص لحماية تعليم الأبناء ومستقبلهم وتوفير الأمان المالي اللازم لمراحلهم الدراسية والجامعية.",
    },
    currency: ["EGP"],
    minTermYears: 5,
    maxTermYears: 20,
    highlights: {
      en: [
        "Dedicated education milestone payouts",
        "Premium waiver protection for parents",
        "Health & accident coverage options",
      ],
      ar: [
        "دفعات مخصصة لمراحل التعليم والجامعة",
        "إعفاء من الأقساط في حالات الطوارئ لولي الأمر",
        "خيارات تغطية صحية وحوادث للأبناء",
      ],
    },
    idealFor: {
      en: "Parents planning university tuition & future milestones",
      ar: "الآباء والأمهات المخططون لتأمين المصاريف الجامعية لأبنائهم",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/child-care/",
    officialPathAr: "/ar/individuals/accident-health-insurance/child-care/",
    featured: true,
  },
  {
    id: "el-khomase",
    slug: "olympic",
    audience: "individuals",
    category: "accident-health",
    title: {
      en: "El Khomase (Olympic)",
      ar: "الخماسي (أوليمبيك)",
    },
    subtitle: {
      en: "Five layers of accident & health defense",
      ar: "5 مستويات متكاملة للحماية الصحية وضد الحوادث",
    },
    description: {
      en: "A comprehensive five-pillar accident and health package providing multi-layered financial resilience against unexpected accidents or medical emergencies.",
      ar: "باقة تأمين حوادث وصحة خماسية الأبعاد تمنحك دعماً مالياً فورياً في مواجهة الحوادث أو الأزمات الصحية المفاجئة.",
    },
    currency: ["EGP"],
    minTermYears: 1,
    maxTermYears: 10,
    highlights: {
      en: [
        "Five combined protection benefits",
        "Hospitalization cash allowance",
        "Fast, direct claim payout",
      ],
      ar: [
        "خمس تغطيات حماية في وثيقة واحدة",
        "بدل نقدي يومي عند الإقامة بالمستشفى",
        "صرف مباشر وسريع للتعويضات",
      ],
    },
    idealFor: {
      en: "Active individuals seeking broad accident & hospital cash cover",
      ar: "الأفراد الباحثون عن حماية شاملة من الحوادث وبدل الإقامة",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/olympic/",
    officialPathAr: "/ar/individuals/accident-health-insurance/olympic/",
  },
  {
    id: "circles-of-protection",
    slug: "circles-of-protection",
    audience: "individuals",
    category: "accident-health",
    title: {
      en: "Halakat ElHemaia (Circles of Protection)",
      ar: "حلقات الحماية (الحوادث الشخصية)",
    },
    subtitle: {
      en: "Modular family protection circles",
      ar: "حلقات حماية مرنة لك ولعائلتك",
    },
    description: {
      en: "Modular accident and health coverage allowing individuals and families to customize circles of protection for personal accidents, disability, and medical contingencies.",
      ar: "تغطية مرنة تتيح اختيار حلقات الحماية المناسبة ضد الحوادث الشخصية والعجز والطوارئ الطبية لكافة أفراد الأسرة.",
    },
    currency: ["EGP"],
    minTermYears: 1,
    maxTermYears: 10,
    highlights: {
      en: [
        "Individual or family coverage tiers",
        "Accidental death & disability protection",
        "Immediate 24/7 global accident cover",
      ],
      ar: [
        "تغطية فردية أو عائلية مرنة",
        "حماية ضد الوفاة والعجز الناتج عن حادث",
        "تغطية عالمية على مدار 24 ساعة",
      ],
    },
    idealFor: {
      en: "Individuals & families needing modular accident coverage",
      ar: "الأفراد والعائلات الباحثون عن تأمين حوادث مخصص",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/circles-of-protection/",
    officialPathAr: "/ar/individuals/accident-health-insurance/circles-of-protection/",
  },
  {
    id: "critical-care",
    slug: "critical-care",
    audience: "individuals",
    category: "accident-health",
    title: {
      en: "El Hemaia El Faekah (Critical Care)",
      ar: "الحماية الفائقة (الأمراض الحرجة)",
    },
    subtitle: {
      en: "Lump-sum financial shield for serious illness",
      ar: "دعم مالي فوري عند تشخيص الأمراض الحرجة",
    },
    description: {
      en: "Pays a tax-free lump-sum benefit upon diagnosis of covered critical illnesses so you can focus entirely on treatment and recovery without financial strain.",
      ar: "يصرف مبلغ تعويض نقدي إجمالي عند تشخيص أي من الأمراض الحرجة المشمولة لتغطية تكاليف العلاج والالتزامات دون ضغوط مالية.",
    },
    currency: ["EGP"],
    minTermYears: 1,
    maxTermYears: 15,
    highlights: {
      en: [
        "Lump-sum cash benefit on diagnosis",
        "Covers major critical conditions",
        "Ongoing recovery cost support",
      ],
      ar: [
        "صرف مبلغ نقدي فوري عند التشخيص",
        "يغطي أبرز الأمراض الحرجة",
        "دعم مصاريف التعافي المستمرة",
      ],
    },
    idealFor: {
      en: "Adults strengthening their medical safety net",
      ar: "البالغون الراغبون في تعزيز شبكة الأمان المالي الصحي",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/critical-care/",
    officialPathAr: "/ar/individuals/accident-health-insurance/critical-care/",
  },
  {
    id: "extra-med",
    slug: "extra-med",
    audience: "individuals",
    category: "accident-health",
    title: {
      en: "Extra Med",
      ar: "إكسترا ميد (Extra Med)",
    },
    subtitle: {
      en: "Enhanced medical & hospitalization supplement",
      ar: "تغطية طبية إضافية ورعاية استشفائية متميزة",
    },
    description: {
      en: "Supplements existing health plans or stands alone to cushion out-of-pocket inpatient, surgical, and specialist expenses.",
      ar: "يعزز تغطيتك الطبية الحالية أو يعمل بشكل مستقل لتغطية نفقات الإقامة بالمستشفيات والعمليات الجراحية.",
    },
    currency: ["EGP"],
    minTermYears: 1,
    maxTermYears: 5,
    highlights: {
      en: [
        "Surgical & hospital stay benefits",
        "Complements corporate health plans",
        "Simple reimbursement workflow",
      ],
      ar: [
        "تغطية العمليات الجراحية والإقامة",
        "مكمل ممتاز لتأمين الشركات الطبي",
        "إجراءات استرداد نقدي مبسطة",
      ],
    },
    idealFor: {
      en: "Individuals wanting extra hospital & surgery protection",
      ar: "الأفراد الراغبون في تعزيز تغطية المستشفيات والعمليات",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/extra-med/",
    officialPathAr: "/ar/individuals/accident-health-insurance/extra-med/",
  },
  {
    id: "pad",
    slug: "personal-accident-plan",
    audience: "individuals",
    category: "accident-health",
    title: {
      en: "Personal Accident Direct Issue (PAD)",
      ar: "حماية 24 في جميع أنحاء العالم (PAD)",
    },
    subtitle: {
      en: "24/7 worldwide personal accident cover",
      ar: "حماية ضد الحوادث على مدار الساعة في أي مكان بالعالم",
    },
    description: {
      en: "Streamlined, direct-issue 24/7 worldwide personal accident coverage for individuals or upgraded family protection.",
      ar: "تغطية مباشرة ومبسطة للحوادث الشخصية على مدار 24 ساعة في كل أنحاء العالم مع خيار الترقية لتشمل الأسرة.",
    },
    currency: ["EGP"],
    minTermYears: 1,
    maxTermYears: 5,
    highlights: {
      en: [
        "Worldwide 24/7 protection",
        "Fast direct-issue onboarding",
        "Upgradable from individual to family",
      ],
      ar: [
        "حماية عالمية مستمرة 24/7",
        "إصدار مباشر وسريع للوثيقة",
        "إمكانية الترقية من فردي لعائلي",
      ],
    },
    idealFor: {
      en: "Frequent travelers & commuters",
      ar: "المسافرون وأصحاب التنقل اليومي المستمر",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/personal-accident-plan/",
    officialPathAr: "/ar/individuals/accident-health-insurance/personal-accident-plan/",
  },
  {
    id: "new-forever",
    slug: "new-forever",
    audience: "individuals",
    category: "accident-health",
    title: {
      en: "New Forever (Annuity Certain)",
      ar: "العمر كله (New Forever)",
    },
    subtitle: {
      en: "Guaranteed periodic income stream",
      ar: "دخل دوري مضمون ومستقر للمستقبل",
    },
    description: {
      en: "An annuity-certain protection plan structured to deliver predictable, recurring payouts to support post-retirement or family income continuity.",
      ar: "خطة تأمين تضمن صرف دفعات دورية منتظمة لتأمين استمرارية الدخل بعد التقاعد أو دعم الأسرة.",
    },
    currency: ["EGP"],
    minTermYears: 5,
    maxTermYears: 20,
    highlights: {
      en: [
        "Predictable recurring income payouts",
        "Structured financial certainty",
        "Family beneficiary security",
      ],
      ar: [
        "دفعات دخل دورية منتظمة ومضمونة",
        "استقرار مالي مخطط بدقة",
        "أمان للمستفيدين من الأسرة",
      ],
    },
    idealFor: {
      en: "Retirees & planners seeking guaranteed income",
      ar: "المقبلون على التقاعد والباحثون عن دخل مضمون",
    },
    officialPathEn: "/en/individuals/accident-health-insurance/new-forever/",
    officialPathAr: "/ar/individuals/accident-health-insurance/new-forever/",
  },
  {
    id: "employee-benefits",
    slug: "employee-benefits",
    audience: "businesses",
    category: "employee-benefits",
    badge: { en: "SMEs to Enterprise", ar: "للشركات والمؤسسات" },
    title: {
      en: "Employee Benefits & Tailor-Made Plans",
      ar: "مزايا الموظفين والحلول المصممة لشركتك",
    },
    subtitle: {
      en: "Plans that suit SMEs to big multinationals",
      ar: "برامج تأمينية تناسب الشركات الناشئة والكبرى",
    },
    description: {
      en: "Comprehensive medical, life, and group personal accident packages powered by the MetLife OneShield mobile app and 3,200+ approved medical providers across Egypt.",
      ar: "باقات شاملة للتأمين الطبي والحياة والحوادث الجماعية مدعومة بتطبيق MetLife OneShield وشبكة تضم أكثر من 3,200 مقدم خدمة طبية في مصر.",
    },
    currency: ["EGP", "USD"],
    minTermYears: 1,
    maxTermYears: 10,
    highlights: {
      en: [
        "Pre-packaged SME & Tailor-Made enterprise tiers",
        "24/7 medical hotline (19097) & OneShield app",
        "3,200+ hospitals, clinics, pharmacies & labs",
      ],
      ar: [
        "باقات جاهزة للشركات الصغيرة أو مفصلة للكبرى",
        "خط ساخن طبي 24/7 (19097) وتطبيق OneShield",
        "أكثر من 3,200 مستشفى وعيادة وصيدلية ومعمل",
      ],
    },
    idealFor: {
      en: "HR leaders & business owners retaining top talent",
      ar: "مديرو الموارد البشرية وأصحاب الأعمال لتعزيز ولاء الموظفين",
    },
    officialPathEn: "/en/businesses/employee-benefits/",
    officialPathAr: "/ar/businesses/employee-benefits/",
    imageUrl: METLIFE_ASSETS.cards.employeeBenefits,
    featured: true,
  },
  {
    id: "pension-plan",
    slug: "pension-defined-contribution-plan",
    audience: "businesses",
    category: "employee-benefits",
    badge: { en: "Retention Engine", ar: "تعزيز ولاء الموظفين" },
    title: {
      en: "Pension Defined Contribution Plan",
      ar: "برنامج المعاش التقاعدي الجماعي",
    },
    subtitle: {
      en: "A defined contribution plan increases employee loyalty",
      ar: "برنامج تقاعد وادخار جماعي فريد يعزز ولاء الموظفين",
    },
    description: {
      en: "Employer-sponsored savings and retirement program allowing companies and employees to co-invest across MetLife Egypt's unit-linked strategies.",
      ar: "برنامج ادخار وتقاعد جماعي للشركات يتيح المساهمة المشتركة والاستثمار عبر استراتيجيات صناديق ميت لايف المتنوعة.",
    },
    currency: ["EGP", "USD"],
    minTermYears: 3,
    maxTermYears: 30,
    highlights: {
      en: [
        "Flexible vesting & employer matching rules",
        "Choice of 5 managed fund strategies",
        "Digital reporting & employee self-service",
      ],
      ar: [
        "قواعد مرنة لاستحقاق مساهمات الشركة",
        "الاختيار من بين 5 استراتيجيات استثمارية مدارة",
        "تقارير رقمية ومتابعة إلكترونية للموظفين",
      ],
    },
    idealFor: {
      en: "Corporates & multinationals building long-term retention",
      ar: "الشركات والمؤسسات الكبرى الساعية لاستبقاء الكفاءات",
    },
    officialPathEn:
      "/en/businesses/employee-benefits/pension-defined-contribution-plan/",
    officialPathAr:
      "/ar/businesses/employee-benefits/pension-defined-contribution-plan/",
    imageUrl: METLIFE_ASSETS.cards.pension,
    featured: true,
  },
  {
    id: "group-credit-life",
    slug: "group-credit-life",
    audience: "businesses",
    category: "credit-life",
    title: {
      en: "Group Credit Life Insurance",
      ar: "تأمين الحياة الائتماني الجماعي",
    },
    subtitle: {
      en: "Consumer loans, credit cards & mortgage protection",
      ar: "تأمين القروض الاستهلاكية وبطاقات الائتمان والتمويل العقاري",
    },
    description: {
      en: "Mitigates credit risk for banks and financial institutions by covering unpaid consumer loans, credit card balances, and mortgage portfolios against death or permanent disability.",
      ar: "يحمي البنوك والمؤسسات المالية والعملاء من مخاطر عدم السداد للقروض الاستهلاكية وبطاقات الائتمان والتمويل العقاري في حالات الوفاة أو العجز.",
    },
    currency: ["EGP", "USD"],
    minTermYears: 1,
    maxTermYears: 20,
    highlights: {
      en: [
        "Consumer Loan Insurance",
        "Credit Card Balance Protection",
        "Mortgage Loan Insurance",
      ],
      ar: [
        "تأمين القروض الاستهلاكية",
        "تأمين أرصدة بطاقات الائتمان",
        "تأمين التمويل العقاري",
      ],
    },
    idealFor: {
      en: "Banks, fintech lenders & mortgage providers",
      ar: "البنوك وشركات التمويل الاستهلاكي والعقاري",
    },
    officialPathEn: "/en/businesses/group-credit-life/",
    officialPathAr: "/ar/businesses/group-credit-life/",
  },
];

export const FUND_STRATEGIES: FundStrategy[] = [
  {
    id: "aggressive",
    name: { en: "Aggressive Strategy", ar: "الإستراتيجية الجريئة" },
    riskLevel: { en: "High Growth / Higher Volatility", ar: "نمو مرتفع / مخاطرة أعلى" },
    annualReturnEstimate: 22.4,
    description: {
      en: "Growth in a diversified portfolio of equities and high-upside instruments tailored for long-term horizons.",
      ar: "تستهدف تعظيم النمو طويل الأجل عبر محفظة متنوعة تركز على الأسهم والأصول عالية العائد.",
    },
    allocation: [
      { label: { en: "Equities", ar: "الأسهم" }, percent: 72, color: "#007abc" },
      { label: { en: "Fixed Income", ar: "أدوات الدخل الثابت" }, percent: 20, color: "#00aca0" },
      { label: { en: "Money Market", ar: "أدوات النقد" }, percent: 8, color: "#a4ce4e" },
    ],
    series: [100, 102.5, 104.1, 103.2, 107.8, 111.4, 110.2, 115.6, 118.9, 117.4, 121.0, 122.4],
    pdfUrl: METLIFE_ASSETS.pdfs.funds.aggressive,
  },
  {
    id: "balanced",
    name: { en: "Balanced Strategy", ar: "الإستراتيجية المتوازنة" },
    riskLevel: { en: "Moderate Risk / Balanced Return", ar: "مخاطرة متوسطة / عائد متوازن" },
    annualReturnEstimate: 18.6,
    description: {
      en: "Growth in a balanced and diversified portfolio blending fixed-income stability with measured equity upside.",
      ar: "توازن مدروس يجمع بين استقرار أدوات الدخل الثابت وفرص نمو الأسهم في محفظة متنوعة.",
    },
    allocation: [
      { label: { en: "Fixed Income", ar: "أدوات الدخل الثابت" }, percent: 50, color: "#00aca0" },
      { label: { en: "Equities", ar: "الأسهم" }, percent: 38, color: "#007abc" },
      { label: { en: "Money Market", ar: "أدوات النقد" }, percent: 12, color: "#a4ce4e" },
    ],
    series: [100, 101.4, 103.0, 104.2, 106.5, 108.9, 110.3, 112.1, 114.2, 115.8, 117.3, 118.6],
    pdfUrl: METLIFE_ASSETS.pdfs.funds.balanced,
  },
  {
    id: "conservative",
    name: { en: "Conservative Strategy", ar: "الإستراتيجية المحافظة" },
    riskLevel: { en: "Low Risk / Capital Preservation", ar: "مخاطرة منخفضة / الحفاظ على رأس المال" },
    annualReturnEstimate: 15.2,
    description: {
      en: "Steady growth in a low-risk, diversified portfolio prioritizing capital preservation and predictable liquidity.",
      ar: "نمو مستقر في محفظة منخفضة المخاطر تركز على حماية رأس المال وتقليل التذبذب.",
    },
    allocation: [
      { label: { en: "Treasury & Fixed Income", ar: "أذون وسندات" }, percent: 75, color: "#00aca0" },
      { label: { en: "Money Market", ar: "سيولة ونقد" }, percent: 20, color: "#a4ce4e" },
      { label: { en: "Defensive Equities", ar: "أسهم دفاعية" }, percent: 5, color: "#007abc" },
    ],
    series: [100, 101.2, 102.4, 103.7, 105.0, 106.4, 107.8, 109.1, 110.6, 112.1, 113.7, 115.2],
    pdfUrl: METLIFE_ASSETS.pdfs.funds.conservative,
  },
  {
    id: "islamic",
    name: { en: "Islamic Strategy", ar: "الإستراتيجية الإسلامية" },
    riskLevel: { en: "Sharia-Compliant Growth", ar: "استثمار متوافق مع الشريعة الإسلامية" },
    annualReturnEstimate: 19.1,
    description: {
      en: "Invests strictly in accordance with provisions of Islamic Sharia Law across screened equities and sukuk instruments.",
      ar: "استثمار متوافق بالكامل مع أحكام الشريعة الإسلامية عبر أسهم وصكوك وأدوات مالية مجازة شرعياً.",
    },
    allocation: [
      { label: { en: "Sharia Equities", ar: "أسهم متوافقة مع الشريعة" }, percent: 48, color: "#007abc" },
      { label: { en: "Sukuk & Islamic Income", ar: "صكوك وأدوات إسلامية" }, percent: 40, color: "#a4ce4e" },
      { label: { en: "Murabaha Liquidity", ar: "مرابحة وسيولة" }, percent: 12, color: "#00aca0" },
    ],
    series: [100, 101.6, 102.9, 104.8, 106.9, 108.5, 110.8, 112.9, 114.6, 116.1, 117.8, 119.1],
    pdfUrl: METLIFE_ASSETS.pdfs.funds.islamic,
  },
  {
    id: "gold",
    name: { en: "Gold Strategy", ar: "إستراتيجية الذهب" },
    riskLevel: { en: "Inflation Hedge / Commodity-Linked", ar: "تحوط ضد التضخم / مرتبط بالذهب" },
    annualReturnEstimate: 24.0,
    description: {
      en: "Growth and protection against purchasing-power and inflation risks by investing in gold-backed instruments.",
      ar: "نمو وحماية ضد مخاطر التضخم وتقلبات العملة عبر الاستثمار في أصول مرتبطة بالذهب.",
    },
    allocation: [
      { label: { en: "Gold-Linked Assets", ar: "أصول مرتبطة بالذهب" }, percent: 82, color: "#d49b1a" },
      { label: { en: "Liquidity Buffer", ar: "احتياطي سيولة" }, percent: 18, color: "#00aca0" },
    ],
    series: [100, 103.0, 105.4, 106.1, 109.2, 112.0, 115.5, 117.1, 119.4, 120.8, 122.5, 124.0],
    pdfUrl: METLIFE_ASSETS.pdfs.funds.gold,
  },
];

export const MEDICAL_CATEGORIES = [
  { id: "عيادات متلايف", en: "MetLife Clinics", ar: "عيادات متلايف", count: 8 },
  { id: "مستشفيات", en: "Hospitals", ar: "مستشفيات", count: 390 },
  { id: "عيادات ", en: "Clinics", ar: "عيادات", count: 345 },
  { id: "معامل التحليل", en: "Laboratories", ar: "معامل التحليل", count: 1010 },
  { id: "الاشعة", en: "Radiology Centers", ar: "الأشعة", count: 204 },
  { id: "صيدليات", en: "Pharmacies", ar: "صيدليات", count: 846 },
  { id: "أسنان", en: "Dental", ar: "أسنان", count: 204 },
  { id: "بصريات", en: "Optical", ar: "بصريات", count: 109 },
  { id: "علاج طبيعي", en: "Physiotherapy", ar: "علاج طبيعي", count: 111 },
] as const;

export const EGYPT_GOVERNORATES = [
  "القاهرة",
  "الجيزة",
  "الاسكندرية",
  "القليوبية",
  "الدقهلية",
  "الشرقية",
  "الغربية",
  "المنوفية",
  "البحيرة",
  "الفيوم",
  "المنيا",
  "اسوان",
  "الاقصر",
  "قنا",
  "بورسعيد",
  "السويس",
  "الاسماعيلية",
  "دمياط",
  "البحر الاحمر",
  "جنوب سيناء",
] as const;

// Seeded directly from the live metlife.eg FetchContacts responses captured during audit
export const VERIFIED_MEDICAL_PROVIDERS: MedicalProvider[] = [
  // MetLife Clinics (complete 8 clinics from live endpoint)
  {
    id: "mlc-1",
    name: "عيادة متلايف بمستشفى السلام الدولي المعادي",
    designation: "داخل مستشفى السلام الدولي - كورنيش النيل - المعادي",
    address2: "المعادى",
    governorate: "القاهرة",
    category: "عيادات متلايف",
    phoneNumber: "19885",
  },
  {
    id: "mlc-2",
    name: "عيادة متلايف بمستشفى السلام المهندسين",
    designation: "3 ش سوريا متفرع من جامعة الدول العربية",
    address2: "المهندسين",
    governorate: "الجيزة",
    category: "عيادات متلايف",
    phoneNumber: "02 33030502",
  },
  {
    id: "mlc-3",
    name: "عيادة متلايف بمستشفى الشروق المهندسين",
    designation: "5 بحر الغزال نهاية أحمد عرابي",
    address2: "المهندسين",
    governorate: "الجيزة",
    category: "عيادات متلايف",
    phoneNumber: "02 33044901",
  },
  {
    id: "mlc-4",
    name: "عيادة متلايف بمستشفى القاهرة التخصصي",
    designation: "داخل مستشفى القاهرة التخصصي - 4 شارع أبو عبيدة البكري روكسي",
    address2: "مصر الجديدة",
    governorate: "القاهرة",
    category: "عيادات متلايف",
    phoneNumber: "02 24509800",
  },
  {
    id: "mlc-5",
    name: "عيادة متلايف بمستشفى النيل بدراوي",
    designation: "كورنيش النيل - المعادي",
    address2: "المعادى",
    governorate: "القاهرة",
    category: "عيادات متلايف",
    phoneNumber: "02 25240022",
  },
  {
    id: "mlc-6",
    name: "عيادة متلايف بمستشفى أندلسية الشلالات (السلامة الجديدة)",
    designation: "7 شارع محمد محمد مطاوع – الشلالات – الأزاريطة",
    address2: "الازاريطه",
    governorate: "الاسكندرية",
    category: "عيادات متلايف",
    phoneNumber: "16781",
  },
  {
    id: "mlc-7",
    name: "عيادة متلايف بمستشفى دار الفؤاد (6 أكتوبر)",
    designation: "الحي المتميز – مدينة 6 أكتوبر",
    address2: "السادس من اكتوبر",
    governorate: "الجيزة",
    category: "عيادات متلايف",
    phoneNumber: "16370",
  },
  {
    id: "mlc-8",
    name: "عيادة متلايف بمستشفى دار الفؤاد (مدينة نصر)",
    designation: "تقاطع طريق النصر مع شارع يوسف عباس",
    address2: "مدينة نصر",
    governorate: "القاهرة",
    category: "عيادات متلايف",
    phoneNumber: "16370",
  },
  // Dental
  {
    id: "den-1",
    name: "د. محمود رشيدى",
    designation: "21 شارع النصر - أعلى مطعم طأطأ",
    address2: "المعادى",
    governorate: "القاهرة",
    category: "أسنان",
    phoneNumber: "1555895559",
  },
  {
    id: "den-2",
    name: "د/ محمد أشرف مختار (Wellness Dental Clinic)",
    designation: "16 مول مزار",
    address2: "الشيخ زايد",
    governorate: "الجيزة",
    category: "أسنان",
    phoneNumber: "1091128112",
  },
  {
    id: "den-3",
    name: "أ.د. مدحت العيسوى",
    designation: "37 شارع الجلاء – فيكتوريا",
    address2: "فيكتوريا",
    governorate: "الاسكندرية",
    category: "أسنان",
    phoneNumber: "03 35275225",
  },
  {
    id: "den-4",
    name: "المركز المصرى الأول لطب الأسنان (د/ حسين يحيى)",
    designation: "سيتي بلازا مول - بجوار الجامعة البريطانية",
    address2: "الشروق",
    governorate: "القاهرة",
    category: "أسنان",
    phoneNumber: "1113002245",
  },
  {
    id: "den-5",
    name: "المركز المصرى الأول لطب الأسنان - المنيا",
    designation: "شارع بورسعيد - برج المها - أمام جمعية الشبان المسلمين",
    address2: "المنيا",
    governorate: "المنيا",
    category: "أسنان",
    phoneNumber: "1113064411",
  },
  // Radiology
  {
    id: "rad-1",
    name: "ألفا سكان - المعادي",
    designation: "المعادى أول طريق الكورنيش – برج السلام بجوار مستشفى السلام الدولي",
    address2: "المعادى",
    governorate: "القاهرة",
    category: "الاشعة",
    phoneNumber: "16171",
  },
  {
    id: "rad-2",
    name: "ألفا سكان - مصر الجديدة",
    designation: "73 شارع الميرغني",
    address2: "مصر الجديدة",
    governorate: "القاهرة",
    category: "الاشعة",
    phoneNumber: "16171",
  },
  // Labs
  {
    id: "lab-1",
    name: "البرج سكان - الشيخ زايد",
    designation: "كابيتال بيزنس بارك B5",
    address2: "الشيخ زايد",
    governorate: "الجيزة",
    category: "معامل التحليل",
    phoneNumber: "19911",
  },
  {
    id: "lab-2",
    name: "البوشى للأشعة والتحاليل",
    designation: "أول فيصل - برج بلازا الطبي",
    address2: "فيصل",
    governorate: "الجيزة",
    category: "معامل التحليل",
    phoneNumber: "19470",
  },
  // Optical
  {
    id: "opt-1",
    name: "M-جهار للبصريات - الزمالك",
    designation: "12 شارع البرازيل",
    address2: "الزمالك",
    governorate: "القاهرة",
    category: "بصريات",
    phoneNumber: "1002125344",
  },
  {
    id: "opt-2",
    name: "M-جهار للبصريات - المهندسين",
    designation: "53 شارع لبنان",
    address2: "المهندسين",
    governorate: "الجيزة",
    category: "بصريات",
    phoneNumber: "1002125349",
  },
  // Physiotherapy
  {
    id: "phy-1",
    name: "ألفا فيت – مركز الصفا الطبي",
    designation: "برج الصفا الطبي – ميدان الحجاز – المهندسين",
    address2: "المهندسين",
    governorate: "الجيزة",
    category: "علاج طبيعي",
    phoneNumber: "02 33377993",
  },
  {
    id: "phy-2",
    name: "أ.د/ علي عيد الديب",
    designation: "14 شارع المديرية – عمارة الدلتا للتأمين",
    address2: "طنطا",
    governorate: "الغربية",
    category: "علاج طبيعي",
    phoneNumber: "040 3344444",
  },
  // Pharmacies
  {
    id: "pha-1",
    name: "صيدلية د. محمد أحمد عليان",
    designation: "شارع المصطفى أبو هلال غرب",
    address2: "المنيا",
    governorate: "المنيا",
    category: "صيدليات",
    phoneNumber: "086 2325633",
  },
  {
    id: "pha-2",
    name: "صيدلية د. عادل أحمد عبد الونيس شيحة",
    designation: "مركز وادي النطرون",
    address2: "وادى النطرون",
    governorate: "البحيرة",
    category: "صيدليات",
    phoneNumber: "045 35550012",
  },
  // Clinics
  {
    id: "cln-1",
    name: "أ. د. جمال طه - الهرم",
    designation: "مجمع نصر الدين رقم 1 – أعلى سور نفق الهرم",
    address2: "الهرم",
    governorate: "الجيزة",
    category: "عيادات ",
    phoneNumber: "02 35718727",
  },
  {
    id: "cln-2",
    name: "أ. د. جمال طه - حدائق المعادي",
    designation: "45 شارع 9 ناصية حسنين دسوقي – بجوار مترو حدائق المعادي",
    address2: "حدائق المعادى",
    governorate: "القاهرة",
    category: "عيادات ",
    phoneNumber: "02 23802050",
  },
  // Hospitals
  {
    id: "hos-1",
    name: "أراب كلينيك - أبو زعبل",
    designation: "أبو زعبل - شارع البوستة - بجوار محطة المياه",
    address2: "أبو زعبل",
    governorate: "القليوبية",
    category: "مستشفيات",
    phoneNumber: "02 44555212",
  },
  {
    id: "hos-2",
    name: "أراب كلينيك - ميت غمر",
    designation: "شارع الجيش - برج الحلواني",
    address2: "ميت غمر",
    governorate: "الدقهلية",
    category: "مستشفيات",
    phoneNumber: "010 60094332",
  },
];

export const EGYPT_BRANCHES: BranchOffice[] = [
  {
    id: "head-office",
    name: { en: "Head Office — New Cairo", ar: "المقر الرئيسي — القاهرة الجديدة" },
    address: {
      en: "MetLife Head Office, 75 Road 90, New Cairo, Cairo, Egypt",
      ar: "المقر الرئيسي لمتلايف، 75 شارع التسعين، القاهرة الجديدة، مصر",
    },
    hours: {
      en: "Sun – Thu · 08:30 AM – 04:30 PM",
      ar: "الأحد – الخميس · 08:30 ص – 04:30 م",
    },
    phone: "0224616500",
    region: "cairo",
  },
  {
    id: "spot-mall",
    name: { en: "New Cairo — The Spot Mall", ar: "القاهرة الجديدة — ذا سبوت مول" },
    address: {
      en: "Spot Mall, in front of Gate 4 AUC, 5th Settlement, 2nd Floor, Unit 8A",
      ar: "ذا سبوت مول، أمام بوابة 4 الجامعة الأمريكية، التجمع الخامس، الدور الثاني، وحدة 8A",
    },
    phone: "+202 2573 0610",
    region: "cairo",
  },
  {
    id: "marghany-76",
    name: { en: "Heliopolis — 76 El Marghany", ar: "مصر الجديدة — 76 الميرغني" },
    address: {
      en: "76 El Marghany St., Heliopolis, Cairo – 1st Floor",
      ar: "76 شارع الميرغني، مصر الجديدة، القاهرة – الدور الأول",
    },
    phone: "+202 2690 9936",
    region: "cairo",
  },
  {
    id: "marghany-79",
    name: { en: "Heliopolis — 79 El Marghany", ar: "مصر الجديدة — 79 الميرغني" },
    address: {
      en: "79 El-Marghany Street, Heliopolis, Cairo, Egypt",
      ar: "79 شارع الميرغني، مصر الجديدة، القاهرة",
    },
    phone: "+202 2690 3977",
    region: "cairo",
  },
  {
    id: "maamoun",
    name: { en: "Heliopolis — Khalifa El Maamoun", ar: "مصر الجديدة — الخليفة المأمون" },
    address: {
      en: "22 El-Khalifa El-Maamoun Street, Heliopolis, Cairo, Egypt",
      ar: "22 شارع الخليفة المأمون، مصر الجديدة، القاهرة",
    },
    phone: "+202 2451 3320",
    fax: "+202 2451 3323",
    region: "cairo",
  },
  {
    id: "manial",
    name: { en: "El Manial", ar: "المنيل" },
    address: {
      en: "53 El-Manial Street, El-Manial, Cairo, Egypt",
      ar: "53 شارع المنيل، المنيل، القاهرة",
    },
    phone: "+202 2363 1801",
    fax: "+202 2363 0280",
    region: "cairo",
  },
  {
    id: "alexandria",
    name: { en: "Alexandria — Smouha", ar: "الإسكندرية — سموحة" },
    address: {
      en: "El-Shahid Tayar Mahmoud Shaker St., El-Moltaka Tower, Smouha, Alexandria",
      ar: "شارع الشهيد طيار محمود شاكر، برج الملتقى، سموحة، الإسكندرية",
    },
    phone: "+203 420 9561",
    fax: "+203 420 9560",
    region: "alexandria",
  },
  {
    id: "mansoura",
    name: { en: "Mansoura", ar: "المنصورة" },
    address: {
      en: "40 Hosni Mobarak St., El-Mashaya El-Souflya, El-Paz Tower, Mansoura",
      ar: "40 شارع حسني مبارك، المشاية السفلية، برج الباز، المنصورة",
    },
    phone: "+2050 220 0561",
    fax: "+2050 220 0919",
    region: "delta",
  },
  {
    id: "assiut",
    name: { en: "Assiut", ar: "أسيوط" },
    address: {
      en: "El-Helaly Street, Nile Tower, Assiut, Egypt",
      ar: "شارع الهلالي، برج النيل، أسيوط",
    },
    phone: "+2088 228 4475",
    fax: "+2088 228 4474",
    region: "upper-egypt",
  },
  {
    id: "sohag",
    name: { en: "Sohag", ar: "سوهاج" },
    address: {
      en: "16 Yassein El Aref (Gomhoria St.), Al Salam Tower, 1st Floor, Sohag",
      ar: "16 شارع ياسين العارف (الجمهورية)، برج السلام، الدور الأول، سوهاج",
    },
    phone: "+20 093 272 1912",
    region: "upper-egypt",
  },
  {
    id: "luxor",
    name: { en: "Luxor", ar: "الأقصر" },
    address: {
      en: "30 Maabad El-Luxor Street, Luxor, Egypt",
      ar: "30 شارع معبد الأقصر، الأقصر",
    },
    phone: "+2095 238 2945",
    fax: "+2095 238 3089",
    region: "upper-egypt",
  },
];

export const PAYMENT_CHANNELS: PaymentChannel[] = [
  {
    id: "mymetlife",
    number: "01",
    title: { en: "Online Payment via myMetLife", ar: "الدفع الإلكتروني عبر myMetLife" },
    badge: { en: "Instant · EGP", ar: "فوري · بالجنيه" },
    description: {
      en: "Manage your insurance policies and pay due premiums securely online through the myMetLife portal (EGP policies).",
      ar: "إدارة وثائقك وسداد الأقساط المستحقة بأمان عبر بوابة myMetLife الإلكترونية (متاح بالجنيه المصري).",
    },
    highlights: {
      en: ["Instant digital receipt", "24/7 policy portal access"],
      ar: ["إيصال رقمي فوري", "متاح على مدار الساعة"],
    },
    actionUrl: METLIFE_ASSETS.portalBaseUrl,
  },
  {
    id: "fawry",
    number: "02",
    title: { en: "Fawry & Digital Wallets", ar: "فوري والمحافظ الإلكترونية" },
    badge: { en: "194,000+ Points", ar: "أكثر من 194 ألف منفذ" },
    description: {
      en: "Pay via Fawry's 194,000+ nationwide outlets, MyFawry app, Fawry website, or telecom & bank mobile wallets (hotline 16421).",
      ar: "السداد عبر أكثر من 194,000 منفذ لفوري، تطبيق MyFawry، أو محافظ الهاتف والبنوك (الخط الساخن لفوري 16421).",
    },
    highlights: {
      en: ["MyFawry & Telecom Wallets", "Nationwide retail coverage"],
      ar: ["تطبيق MyFawry والمحافظ", "تغطية شاملة بجميع المحافظات"],
    },
  },
  {
    id: "card-debit",
    number: "03",
    title: { en: "Card Auto-Debit", ar: "الخصم المباشر من البطاقة البنكية" },
    badge: { en: "Automated", ar: "خصم تلقائي" },
    description: {
      en: "Authorize MetLife to automatically deduct due premiums from your credit or debit card so your coverage never lapses.",
      ar: "تفويض ميت لايف بخصم الأقساط المستحقة تلقائياً من بطاقة الائتمان أو الخصم لضمان استمرار التغطية.",
    },
    highlights: {
      en: ["Zero late-payment risk", "Works with Credit & Debit cards"],
      ar: ["تجنب التأخير أو إيقاف الوثيقة", "يدعم بطاقات الائتمان والخصم"],
    },
  },
  {
    id: "ach-debit",
    number: "04",
    title: { en: "Bank Account Direct Debit (ACH)", ar: "الخصم المباشر من الحساب البنكي" },
    badge: { en: "ACH Auto-Pay", ar: "تحصيل بنكي" },
    description: {
      en: "Set up recurring direct debit directly from your bank account via our standardized ACH authorization form.",
      ar: "إعداد خصم دوري مباشر من حسابك البنكي عبر استمارة تفويض الخصم البنكي المعتمدة.",
    },
    highlights: {
      en: ["No card expiry interruptions", "Official bank authorization"],
      ar: ["استمرارية دون الحاجة لتحديث البطاقة", "تفويض بنكي رسمي"],
    },
  },
  {
    id: "mylife-app",
    number: "05",
    title: { en: "MetLife MyLife Mobile App", ar: "تطبيق MetLife MyLife" },
    badge: { en: "Mobile App", ar: "تطبيق الموبايل" },
    description: {
      en: "Review policy details, track upcoming due dates, and pay premiums directly from your smartphone anytime, anywhere.",
      ar: "راجع تفاصيل وثيقتك ومواعيد الاستحقاق وسدد أقساطك مباشرة من هاتفك في أي وقت ومن أي مكان.",
    },
    highlights: {
      en: ["Policy & due-date alerts", "Mobile payment integration"],
      ar: ["تنبيهات بمواعيد الأقساط", "سداد مباشر عبر الموبايل"],
    },
  },
  {
    id: "bank-transfer",
    number: "06",
    title: { en: "Bank Transfer (EGP / Swift)", ar: "التحويل البنكي" },
    badge: { en: "EgyptCollection-Support", ar: "إرسال الإيصال بالإيميل" },
    description: {
      en: "Transfer premiums to MetLife Egypt's official bank accounts and email the receipt with your full name to EgyptCollection-Support@metlife.com.",
      ar: "حول الأقساط لحسابات ميت لايف الرسمية وأرسل صورة الإيصال باسمك الكامل إلى EgyptCollection-Support@metlife.com.",
    },
    highlights: {
      en: ["Download official IBAN / Swift PDF", "Supports EGP & foreign currency"],
      ar: ["تحميل ملف الحسابات البنكية الرسمي", "يدعم التحويل بالعملات المتاحة"],
    },
    actionUrl: METLIFE_ASSETS.pdfs.bankAccounts,
  },
  {
    id: "offices",
    number: "07",
    title: { en: "Collection at MetLife Offices", ar: "التحصيل بفروع ميت لايف" },
    badge: { en: "Sun–Thu · 9 AM–4 PM", ar: "الأحد–الخميس · 9 ص–4 م" },
    description: {
      en: "Pay in person via account-payee bank check, credit/debit card, or direct debit form (cash cap: 500 EGP per Law No. 18/2019).",
      ar: "السداد بالفروع عبر شيك مصرفي باسم الشركة أو بطاقة بنكية أو تفويض خصم (الحد الأقصى للنقدي 500 جم طبقاً لقانون 18 لسنة 2019).",
    },
    highlights: {
      en: ["11 branches across Egypt", "Law No. 18/2019 compliant"],
      ar: ["11 فرعاً في أنحاء الجمهورية", "متوافق مع قانون الدفع غير النقدي"],
    },
  },
];

const PDF_POS = "https://www.metlife.eg/content/dam/metlifecom/eg/PDFs/forms-library/New-Individual-Policy-Owner-Services";
const PDF_CLM = "https://www.metlife.eg/content/dam/metlifecom/eg/PDFs/forms-library/Claims-forms";

export const INSURANCE_FORMS: InsuranceFormItem[] = [
  // POS Forms (16 real PDFs)
  { id: "pos-1", group: "pos", language: "EN/AR", title: { en: "Policy Change Form — Life (POS-27)", ar: "طلب تعديل وثيقة تأمين حياة (POS-27)" }, url: `${PDF_POS}/Policy-Change-Form-Life-POS-27.pdf` },
  { id: "pos-2", group: "pos", language: "EN/AR", title: { en: "Policy Change & Reinstatement — PA (POS27-PA)", ar: "طلب تعديل وإعادة سريان — حوادث شخصية (POS27-PA)" }, url: `${PDF_POS}/Policy-Change-and-Reinstatement-Request-PA-POS27-PA.pdf` },
  { id: "pos-3", group: "pos", language: "EN/AR", title: { en: "POS-20 Service Request Form", ar: "نموذج خدمة العملاء (POS-20)" }, url: `${PDF_POS}/POS-20.pdf` },
  { id: "pos-4", group: "pos", language: "EN/AR", title: { en: "Banca POS-20 Form (Bancassurance)", ar: "نموذج خدمة عملاء التأمين البنكي (Banca POS-20)" }, url: `${PDF_POS}/banca-pos-20-banca-only.pdf` },
  { id: "pos-5", group: "pos", language: "EN/AR", title: { en: "Fund Transfer & Reallocation Form", ar: "طلب تحويل وإعادة توزيع صناديق الاستثمار" }, url: `${PDF_POS}/Fund-Transfer-and-Reallocation-Form.pdf` },
  { id: "pos-6", group: "pos", language: "EN/AR", title: { en: "Direct Debit Form — Credit Cards", ar: "استمارة الخصم المباشر — بطاقات الائتمان" }, url: `${PDF_POS}/Direct-Debit-Form-Credit-Cards-Original-should-be-delivered-to-Collection-by-courier.pdf` },
  { id: "pos-7", group: "pos", language: "EN/AR", title: { en: "Direct Debit Form — Bank Account", ar: "استمارة الخصم المباشر — الحساب البنكي" }, url: `${PDF_POS}/Direct-Debit-Form-Bank-Account-Original-should-be-delivered-to-Collection.pdf` },
  { id: "pos-8", group: "pos", language: "EN/AR", title: { en: "Change Address Form", ar: "طلب تغيير العنوان" }, url: `${PDF_POS}/Cahnge-Address-Form.pdf` },
  { id: "pos-9", group: "pos", language: "EN/AR", title: { en: "Change PAD from Individual to Family Plan", ar: "ترقية وثيقة الحوادث الشخصية من فردي إلى عائلي" }, url: `${PDF_POS}/Change-PAD-from-Individual-to-Family-plan-Form.pdf` },
  { id: "pos-10", group: "pos", language: "EN/AR", title: { en: "Duplicate Policy Request Form", ar: "طلب إصدار بدل فاقد للوثيقة" }, url: `${PDF_POS}/Duplicate-Policy-Form.pdf` },
  { id: "pos-11", group: "pos", language: "EN/AR", title: { en: "Irrevocable Beneficiary Form (3 Originals)", ar: "طلب تحديد مستفيد غير قابل للإلغاء (3 أصول)" }, url: `${PDF_POS}/Irrevocable-Benefeciary-Form-3-Originals.pdf` },
  { id: "pos-12", group: "pos", language: "EN/AR", title: { en: "Irrevocable Beneficiary with Bank Ownership", ar: "تحديد مستفيد غير قابل للإلغاء بملكية بنكية" }, url: `${PDF_POS}/Irrevocable-Benefeciary-Form-with-Bank-Owner-Ship-3-Originals.pdf` },
  { id: "pos-13", group: "pos", language: "EN/AR", title: { en: "Maturity Claim Form", ar: "طلب استحقاق الوثيقة عند الانتهاء" }, url: `${PDF_POS}/Maturity-Form.pdf` },
  { id: "pos-14", group: "pos", language: "EN/AR", title: { en: "Pre-Deposited Agreement", ar: "اتفاقية الإيداع المسبق" }, url: `${PDF_POS}/Pre-Deposited-Agreement.pdf` },
  { id: "pos-15", group: "pos", language: "EN/AR", title: { en: "Policy Surrender Form", ar: "طلب تصفية الوثيقة" }, url: `${PDF_POS}/Surrender-Form.pdf` },
  { id: "pos-16", group: "pos", language: "EN/AR", title: { en: "Banca Cancellation / Surrender Form", ar: "طلب إلغاء أو تصفية — التأمين البنكي فقط" }, url: `${PDF_POS}/Banca-Cancelation-or-Surrender-Form-Banca-Only.pdf` },
  // Claims Forms (17 real PDFs)
  { id: "clm-1", group: "claims", language: "EN/AR", title: { en: "Medical Cash Claim Form", ar: "نموذج المطالبة الطبية النقدية (Cash Claim)" }, url: `${PDF_CLM}/Medical-Cash-Claim-form.pdf` },
  { id: "clm-2", group: "claims", language: "EN/AR", title: { en: "In-Patient Claim Form 1", ar: "نموذج مطالبة الإقامة بالمستشفى 1" }, url: `${PDF_CLM}/In-Patient-claim-form-1.pdf` },
  { id: "clm-3", group: "claims", language: "EN/AR", title: { en: "In-Patient Claim Form 2", ar: "نموذج مطالبة الإقامة بالمستشفى 2" }, url: `${PDF_CLM}/In-Patient-Claim-form-2.pdf` },
  { id: "clm-4", group: "claims", language: "EN/AR", title: { en: "Final Proof of Loss", ar: "إثبات الخسارة النهائي" }, url: `${PDF_CLM}/Final-Proof-Of-Loss.pdf` },
  { id: "clm-5", group: "claims", language: "EN/AR", title: { en: "Recovery Benefit Plan — Critical Care", ar: "نموذج تعويض الأمراض الحرجة والتعافي" }, url: `${PDF_CLM}/Recovery-Benefit-Plan-Critical-Care.pdf` },
  { id: "clm-6", group: "claims", language: "EN", title: { en: "Death Claimant Statement (English)", ar: "إقرار المطالب بتعويض الوفاة (إنجليزي)" }, url: `${PDF_CLM}/Death-Claimant-Statement-English.pdf` },
  { id: "clm-7", group: "claims", language: "AR", title: { en: "Death Claimant Statement (Arabic)", ar: "إقرار المطالب بتعويض الوفاة (عربي)" }, url: `${PDF_CLM}/Death-Claimant-statement-Arabic.pdf` },
  { id: "clm-8", group: "claims", language: "EN", title: { en: "Death Physician Statement (English)", ar: "تقرير الطبيب في حالة الوفاة (إنجليزي)" }, url: `${PDF_CLM}/Death-Physician-Statement-English.pdf` },
  { id: "clm-9", group: "claims", language: "AR", title: { en: "Death Physician Statement (Arabic)", ar: "تقرير الطبيب في حالة الوفاة (عربي)" }, url: `${PDF_CLM}/Death-Physician-Statement-Arabic.pdf` },
  { id: "clm-10", group: "claims", language: "EN", title: { en: "Disability Claimant Statement (English)", ar: "إقرار المطالب بتعويض العجز (إنجليزي)" }, url: `${PDF_CLM}/Disability-Claimant-statement-English.pdf` },
  { id: "clm-11", group: "claims", language: "AR", title: { en: "Disability Claimant Statement (Arabic)", ar: "إقرار المطالب بتعويض العجز (عربي)" }, url: `${PDF_CLM}/Disability-Claimant-statement-Arabic.pdf` },
  { id: "clm-12", group: "claims", language: "EN", title: { en: "Disability Physician Statement (English)", ar: "تقرير الطبيب في حالة العجز (إنجليزي)" }, url: `${PDF_CLM}/Disability-physician-statement-English.pdf` },
  { id: "clm-13", group: "claims", language: "AR", title: { en: "Disability Physician Statement (Arabic)", ar: "تقرير الطبيب في حالة العجز (عربي)" }, url: `${PDF_CLM}/Disabilit-physician-statemnet-arabic.pdf` },
  { id: "clm-14", group: "claims", language: "EN", title: { en: "Accident Benefit Employer Statement (English)", ar: "إقرار جهة العمل في حالة الحادث (إنجليزي)" }, url: `${PDF_CLM}/ACCIDENT-BENEFIT-Employer-Statement-English.pdf` },
  { id: "clm-15", group: "claims", language: "AR", title: { en: "Accident Benefit Employer Statement (Arabic)", ar: "إقرار جهة العمل في حالة الحادث (عربي)" }, url: `${PDF_CLM}/Accident-Benefit-Employer-Statement-Arabic.pdf` },
  { id: "clm-16", group: "claims", language: "EN", title: { en: "Credit Claimant Statement Death/Disability (English)", ar: "مطالبة التأمين الائتماني — وفاة/عجز (إنجليزي)" }, url: `${PDF_CLM}/Credit-Claimant-Statemnt-Death-Disabilty-English.pdf` },
  { id: "clm-17", group: "claims", language: "AR", title: { en: "Credit Claimant Statement Death/Disability (Arabic)", ar: "مطالبة التأمين الائتماني — وفاة/عجز (عربي)" }, url: `${PDF_CLM}/Credit-Claimant-Statemnt-Death-Disabilty-Arabic.pdf` },
];

export const FAQS_LIST: FaqItem[] = [
  {
    id: "faq-1",
    category: "about",
    question: {
      en: "How large is MetLife globally and how long has it operated in Egypt?",
      ar: "ما هو حجم شركة ميت لايف عالمياً ومنذ متى تعمل في مصر؟",
    },
    answer: {
      en: "MetLife has operated globally for over 150 years across 40+ countries serving ~90 million customers. In Egypt, MetLife was established in 1997 as the first multinational company issued an Egyptian life insurance license (FRA License No. 10), serving over 270,000 customers across 11 branches.",
      ar: "تعمل ميت لايف عالمياً منذ أكثر من 150 عاماً في أكثر من 40 دولة وتخدم نحو 90 مليون عميل. وفي مصر، تأسست عام 1997 كأول شركة متعددة الجنسيات تحصل على ترخيص تأمين حياة في السوق المصري (ترخيص الهيئة العامة للرقابة المالية رقم 10)، وتخدم أكثر من 270,000 عميل عبر 11 فرعاً.",
    },
  },
  {
    id: "faq-2",
    category: "about",
    question: {
      en: "How can I contact MetLife Egypt customer support or medical approvals?",
      ar: "كيف يمكنني التواصل مع خدمة العملاء أو الموافقات الطبية في مصر؟",
    },
    answer: {
      en: "Individual Life & Savings support: call 19798 (Sun–Thu, 8:30 AM – 4:30 PM) or email ClientSupport-Egypt@metlife.com. Corporate Medical support (24/7): call 19097 or email EgyptCustomerServices@metlife.com. Prior medical approvals: Approval.Requests@metlife.com (replied within 2–3 hours).",
      ar: "لدعم العملاء الأفراد: اتصل على 19798 (الأحد–الخميس 8:30 ص – 4:30 م) أو راسل ClientSupport-Egypt@metlife.com. لدعم التأمين الطبي للشركات (24/7): اتصل على 19097 أو راسل EgyptCustomerServices@metlife.com. وللموافقات الطبية المسبقة: Approval.Requests@metlife.com.",
    },
  },
  {
    id: "faq-3",
    category: "life",
    question: {
      en: "What is the difference between Term Life Insurance and Unit-Linked Savings plans?",
      ar: "ما الفرق بين تأمين الحياة المؤقت وبرامج الادخار والاستثمار المرتبطة بالوحدات؟",
    },
    answer: {
      en: "Term Life (New Term Plans) provides pure, high-limit financial protection for a fixed term with no cash value accumulation. Unit-Linked plans (such as Indexa, IWB, and Super Saver) combine life protection with an investment account allocated across Aggressive, Balanced, Conservative, Islamic, or Gold strategies.",
      ar: "التأمين المؤقت (New Term) يوفر حماية مالية عالية بتكلفة منخفضة خلال مدة محددة دون قيمة استرداد ادخارية. أما البرامج المرتبطة بالوحدات (مثل إندكسا وIWB والإدخاري الشامل) فتجمع بين الحماية على الحياة وحساب استثماري في 5 استراتيجيات متنوعة.",
    },
  },
  {
    id: "faq-4",
    category: "life",
    question: {
      en: "How long do I have to submit Life Insurance claim documents?",
      ar: "ما هي المهلة المحددة لتقديم مستندات مطالبة تأمين الحياة؟",
    },
    answer: {
      en: "Original claim documents should be submitted to MetLife Head Office (75 Road 90, New Cairo) or any branch within 90 days of the incident, in Arabic or English (or officially translated). Once paid, the claim receipt must be returned within 15 calendar days.",
      ar: "يجب تقديم أصول مستندات المطالبة إلى المقر الرئيسي (75 شارع التسعين، القاهرة الجديدة) أو أي فرع خلال 90 يوماً من تاريخ الحادث باللغة العربية أو الإنجليزية (أو بترجمة رسمية معتمدة)، مع إعادة إيصال الاستلام خلال 15 يوماً بعد الصرف.",
    },
  },
  {
    id: "faq-5",
    category: "health",
    question: {
      en: "When is a prior medical approval required and how long is it valid?",
      ar: "متى أحتاج لطلب موافقة طبية مسبقة وما مدة صلاحيتها؟",
    },
    answer: {
      en: "Prior approval is NOT needed for emergency cases. It is required for physiotherapy, outpatient surgeries, non-emergency hospital admissions, advanced cardiac tests, outpatient prescriptions above 1,000 EGP, MRI/CT with contrast, and advanced lab markers. Approved requests are valid for 7 days at the designated provider.",
      ar: "لا تتطلب حالات الطوارئ موافقة مسبقة. وتُطلب الموافقة للعلاج الطبيعي، جراحات اليوم الواحد، دخول المستشفى غير الطارئ، فحوصات القلب المتقدمة، الأدوية فوق 1000 جم للروشتة، أشعة الرنين والمقطعية بالصبغة، والتحاليل المتخصصة. وتسري الموافقة لمدة 7 أيام.",
    },
  },
  {
    id: "faq-6",
    category: "employer",
    question: {
      en: "What digital tools do corporate employees get with MetLife Employee Benefits?",
      ar: "ما هي الأدوات الرقمية المتاحة للموظفين ضمن برامج مزايا الموظفين؟",
    },
    answer: {
      en: "Employees covered under MetLife Egypt corporate plans gain access to the MetLife OneShield mobile app (iOS & Android) and e-Services portal to browse 3,200+ network providers, submit medical cash claims, request prior approvals, and access their digital medical card 24/7.",
      ar: "يحصل الموظفون المشمولون ببرامج الشركات على تطبيق MetLife OneShield ومنصة e-Services للبحث في أكثر من 3,200 مقدم خدمة طبية، تقديم مطالبات الاسترداد النقدي، طلب الموافقات الطبية، وعرض البطاقة الطبية الرقمية على مدار الساعة.",
    },
  },
];
