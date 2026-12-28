const BASE = "https://www.metlife.eg";

export const METLIFE_ASSETS = {
  logoLocal: "/assets/metlife-logo.svg",
  logoWhiteLocal: "/assets/metlife-logo-white.svg",
  logoRemote: `${BASE}/content/dam/metlifecom/eg/logo/metlife_logo.png`,
  favicon: `${BASE}/content/dam/globalMarketingPlatformAssets/images/social/favicon.ico`,
  portalLoginUrl:
    "https://www.mymetlifeegypt.metlife.com/MyMetlifeRWD/public/login.htm?TYPE=35782657&REALMOID=06-000ea3f9-ab06-1234-83cd-96100a400000&GUID=&SMAUTHREASON=0&METHOD=GET&SMAGENTNAME=$SM$3%2bqzZbs3CZ%2fLIwmE",
  portalBaseUrl: "https://www.mymetlifeegypt.metlife.com",
  hero: {
    individuals: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/family-with-children_detail-hero_desktop_1880x775.jpg`,
    businesses: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/team-working-at-the-office_detail-hero_desktop_1880x775.jpg`,
    partners: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/business-people_detail-hero_desktop_1880x775.jpg`,
  },
  cards: {
    employeeBenefits: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/employees_single-featured-story-breaker_desktop_1800x664px.jpg`,
    iwb: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/international-wealth-builder_visual-product-card_desktop_607x450.jpg`,
    pension: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/retirement_visual-product-card_desktop_607x450.jpg`,
    smeBenefits: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/businesses/employee-benefits/sme-pre-packaged-solutions/benefit-plus-gulf_visual-product-card_desktop_607x450.jpg`,
    partners: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/partners/benefit-plus_visual-product-card_desktop_607x450.jpg`,
    aboutUs: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/who-we-are/about-us/metLife_detail-hero_mobile_480x750px.jpg`,
    findMedical: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/how-we-can-heliminarp-you/find-a-medical-provider/find-a-medical.jpg`,
    medicalApproval: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/how-we-can-heliminarp-you/request-a-medical-approval/accident-health-insurance_hero-detail_desktop_1880x775.jpg`,
    globalExperience: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/150-years-of-global-experience_data-insight-display_725x544px.jpg`,
    findOffices: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/who-we-are/find-our-offices/other-pre-pack_visual-product-card_desktop_607x450.jpg`,
  },
  apps: {
    myMetLife: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/how-we-can-help-you/mymetlife/nuevo-eg.png`,
    oneShield: `${BASE}/content/dam/metlifecom/eg/imagenes/homepage/MetLife-OneShield.png`,
    oneShieldIos: "https://apps.apple.com/eg/app/metlife-oneshield/id6819768797",
    oneShieldAndroid:
      "https://play.google.com/store/apps/details?id=com.metlife.egypt.business.oneshield",
    eServicesIos:
      "https://apps.apple.com/eg/app/metlife-eservices-egypt/id1014947617",
    eServicesAndroid:
      "https://play.google.com/store/apps/details?id=com.metlifeapps.gulf",
  },
  pdfs: {
    medicalProvidersEn: `${BASE}/content/dam/metlifecom/eg/PDFs/medical-provider/Medical-Providers-English-1.pdf`,
    medicalProvidersAr: `${BASE}/content/dam/metlifecom/eg/PDFs/medical-provider/Arabic-Network-update-1.pdf`,
    bankAccounts: `${BASE}/content/dam/metlifecom/eg/PDFs/metlife-website-payments-methods-update.pdf`,
    articlesAmendments: `${BASE}/content/dam/metlifecom/eg/PDFs/amendments-to-the-articles-of-association.pdf`,
    funds: {
      aggressive: `${BASE}/content/dam/metlifecom/eg/PDFs/fund-performance/metlife-aggressive-strategy-fact-sheet.pdf`,
      balanced: `${BASE}/content/dam/metlifecom/eg/PDFs/fund-performance/metlife-balanced-strategy-fact-sheet.pdf`,
      conservative: `${BASE}/content/dam/metlifecom/eg/PDFs/fund-performance/metlife-conservative-strategy-fact-sheet.pdf`,
      islamic: `${BASE}/content/dam/metlifecom/eg/PDFs/fund-performance/metlife-islamic-strategy-fact-sheet.pdf`,
      gold: `${BASE}/content/dam/metlifecom/eg/PDFs/fund-performance/metLife-gold-strategy-fact-sheet.pdf`,
    },
  },
  social: {
    facebook: "https://facebook.com/MetLifeEgypt",
    instagram: "https://www.instagram.com/metlife.egypt",
    linkedin: "https://www.linkedin.com/company/metlife-egypt",
    youtube: "https://www.youtube.com/@metlifeegypt7918",
  },
  endpoints: {
    search: `${BASE}/bin/MLApp/globalMarketingPlatform/core/search`,
    fetchCategories: `${BASE}/bin/MLApp/globalMarketingPlatform/FetchContacts/fetchCategories`,
    fetchDropdownOptions: `${BASE}/bin/MLApp/globalMarketingPlatform/FetchContacts/fetchDropdownOptionsContactList`,
    fetchContactList: `${BASE}/bin/MLApp/globalMarketingPlatform/FetchContacts/fetchContactList`,
  },
} as const;
