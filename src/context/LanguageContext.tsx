"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "hi";

export interface Translations {
  // Brand
  brandName: string;
  brandSubtitle: string;

  // Topbar
  astrologersOnline: string;
  firstChatFree: string;
  averageReply: string;
  helpline: string;

  // Navigation
  navConsultations: string;
  navHoroscope: string;
  navFreeServices: string;
  navCalculators: string;
  navPanchang: string;
  navShop: string;
  navBlog: string;
  navWallet: string;
  navAdd: string;
  navLogin: string;
  navLogout: string;
  navMyKundli: string;
  navMyBookings: string;
  navConsultAstrologers: string;

  // Dropdown items
  chatWithAstrologer: string;
  chatSubtitle: string;
  callWithAstrologer: string;
  callSubtitle: string;
  freeChatTitle: string;
  freeChatSubtitle: string;
  freeKundliNav: string;
  freeKundliDesc: string;
  kundliMatchingNav: string;
  tarotReadingNav: string;
  loveCalcNav: string;

  // Hero Section
  heroBadge: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroSubtitle: string;
  heroCtaChat: string;
  heroCtaCall: string;
  heroLiveUpdates: string;
  heroQuickChatTitle: string;
  heroQuickChatDesc: string;
  heroQuickCallTitle: string;
  heroQuickCallDesc: string;
  heroQuickHoroscopeTitle: string;
  heroQuickHoroscopeDesc: string;
  heroQuickKundliTitle: string;
  heroQuickKundliDesc: string;

  // Astrologer Showcase
  showcaseTitle: string;
  showcaseSubtitle: string;
  categoryAll: string;
  categoryMarriage: string;
  categoryCareer: string;
  categoryLove: string;
  categoryBusiness: string;
  categoryTarot: string;
  categoryNumerology: string;
  categoryVastu: string;
  btnChat: string;
  btnCall: string;
  yearsExp: string;
  ordersDone: string;

  // Zodiac Horoscope
  zodiacSectionTitle: string;
  zodiacSectionSubtitle: string;
  tabToday: string;
  tabTomorrow: string;
  tabWeekly: string;
  tabMonthly: string;
  cosmicPillars: string;
  pillarLove: string;
  pillarCareer: string;
  pillarHealth: string;
  pillarFinance: string;

  // Theme & Lang
  themeLight: string;
  themeDark: string;
  langHindi: string;
  langEnglish: string;
}

const DICTIONARY: Record<Language, Translations> = {
  en: {
    brandName: "Jai Satyguru Jyotish",
    brandSubtitle: "Vedic Guidance by Vinod Kumar Joshi",

    astrologersOnline: "1,240 astrologers online now",
    firstChatFree: "Talk now | First Chat Free",
    averageReply: "Average reply under 12 seconds",
    helpline: "24x7 Helpline",

    navConsultations: "Consultations",
    navHoroscope: "Horoscope",
    navFreeServices: "Free Services",
    navCalculators: "Calculators",
    navPanchang: "Panchang",
    navShop: "Shop",
    navBlog: "Blog",
    navWallet: "Wallet",
    navAdd: "+ Add",
    navLogin: "Login",
    navLogout: "Log Out",
    navMyKundli: "My Janam Kundli",
    navMyBookings: "My Bookings",
    navConsultAstrologers: "Consult Astrologers",

    chatWithAstrologer: "Chat with Astrologer",
    chatSubtitle: "Instant text consultation",
    callWithAstrologer: "Call with Astrologer",
    callSubtitle: "One-on-one voice call",
    freeChatTitle: "Free Astrology Chat",
    freeChatSubtitle: "First chat 100% free",
    freeKundliNav: "Free Janam Kundli",
    freeKundliDesc: "Detailed birth chart in 60 seconds",
    kundliMatchingNav: "Kundli Matching",
    tarotReadingNav: "Tarot Reading",
    loveCalcNav: "Love Calculator",

    heroBadge: "100% Authentic Vedic Calculations",
    heroHeadingLine1: "Vedic Astrology & Kundli",
    heroHeadingLine2: "Guidance You Can Trust",
    heroSubtitle: "Get instant clarity on love, career, marriage, and finances from Vinod Kumar Joshi & India's top verified Vedic astrologers.",
    heroCtaChat: "Chat with Astrologer",
    heroCtaCall: "Call with Astrologer",
    heroLiveUpdates: "Live Updates",
    heroQuickChatTitle: "Chat with Astrologer",
    heroQuickChatDesc: "Instant text advice on relationships, career & life",
    heroQuickCallTitle: "Call with Astrologer",
    heroQuickCallDesc: "Direct 1-on-1 private voice call consultation",
    heroQuickHoroscopeTitle: "Daily Horoscope",
    heroQuickHoroscopeDesc: "Accurate daily predictions for all 12 zodiac signs",
    heroQuickKundliTitle: "Get Free Kundli",
    heroQuickKundliDesc: "Detailed birth chart & dasha analysis in 60 sec",

    showcaseTitle: "Our Top Astrologers Online Now",
    showcaseSubtitle: "Rigorously verified Vedic scholars, Kundli specialists & intuitive readers ready to guide you.",
    categoryAll: "All",
    categoryMarriage: "Marriage & Kundli",
    categoryCareer: "Career",
    categoryLove: "Love",
    categoryBusiness: "Business & Money",
    categoryTarot: "Tarot Reading",
    categoryNumerology: "Numerology",
    categoryVastu: "Vaastu",
    btnChat: "Chat",
    btnCall: "Call",
    yearsExp: "years exp",
    ordersDone: "orders",

    zodiacSectionTitle: "Your daily horoscope reading",
    zodiacSectionSubtitle: "Select your Rashi sign to discover planetary transits, auspicious hours, and life guidance.",
    tabToday: "Today",
    tabTomorrow: "Tomorrow",
    tabWeekly: "Weekly",
    tabMonthly: "Monthly",
    cosmicPillars: "Cosmic Pillars Today",
    pillarLove: "Love & Relationship",
    pillarCareer: "Career & Ambition",
    pillarHealth: "Health & Vitality",
    pillarFinance: "Money & Wealth",

    themeLight: "Light",
    themeDark: "Dark",
    langHindi: "हिंदी",
    langEnglish: "English",
  },
  hi: {
    brandName: "जय सत्यगुरु ज्योतिष",
    brandSubtitle: "विनोद कुमार जोशी द्वारा वैदिक मार्गदर्शन",

    astrologersOnline: "1,240 ज्योतिषी अभी ऑनलाइन हैं",
    firstChatFree: "अभी बात करें | पहली चैट बिल्कुल मुफ्त",
    averageReply: "औसत उत्तर 12 सेकंड के अंदर",
    helpline: "24x7 हेल्पलाइन",

    navConsultations: "परामर्श",
    navHoroscope: "राशिफल",
    navFreeServices: "मुफ्त सेवाएं",
    navCalculators: "कैलकुलेटर",
    navPanchang: "पंचांग",
    navShop: "शॉप",
    navBlog: "ब्लॉग",
    navWallet: "वॉलेट",
    navAdd: "+ जोड़ें",
    navLogin: "लॉग इन",
    navLogout: "लॉग आउट",
    navMyKundli: "मेरी जन्म कुंडली",
    navMyBookings: "मेरी बुकिंग्स",
    navConsultAstrologers: "ज्योतिषी से परामर्श लें",

    chatWithAstrologer: "ज्योतिषी से चैट करें",
    chatSubtitle: "तुरंत लिखित परामर्श",
    callWithAstrologer: "ज्योतिषी से कॉल पर बात करें",
    callSubtitle: "सीधी 1-ऑन-1 वॉइस कॉल",
    freeChatTitle: "मुफ्त ज्योतिष चैट",
    freeChatSubtitle: "पहली चैट 100% मुफ्त",
    freeKundliNav: "मुफ्त जन्म कुंडली",
    freeKundliDesc: "60 सेकंड में विस्तृत जन्म पत्रिका",
    kundliMatchingNav: "कुंडली मिलान",
    tarotReadingNav: "टैरो कार्ड रीडिंग",
    loveCalcNav: "लव कैलकुलेटर",

    heroBadge: "100% प्रामाणिक वैदिक गणनाएं",
    heroHeadingLine1: "वैदिक ज्योतिष एवं कुंडली",
    heroHeadingLine2: "सटीक एवं विश्वसनीय मार्गदर्शन",
    heroSubtitle: "प्रेम, विवाह, करियर एवं धन संबंधी समस्याओं के सटीक समाधान हेतु विनोद कुमार जोशी और भारत के शीर्ष सत्यापित ज्योतिषियों से तुरंत जुड़ें।",
    heroCtaChat: "ज्योतिषी से चैट करें",
    heroCtaCall: "कॉल पर बात करें",
    heroLiveUpdates: "लाइव अपडेट",
    heroQuickChatTitle: "ज्योतिषी से चैट",
    heroQuickChatDesc: "रिश्तों, नौकरी व जीवन पर तुरंत चैट परामर्श",
    heroQuickCallTitle: "ज्योतिषी से कॉल",
    heroQuickCallDesc: "सीधी व्यक्तिगत व गोपनीय फोन कॉल सुविधा",
    heroQuickHoroscopeTitle: "दैनिक राशिफल",
    heroQuickHoroscopeDesc: "सभी 12 राशियों का प्रामाणिक दैनिक भविष्यफल",
    heroQuickKundliTitle: "मुफ्त कुंडली बनाएं",
    heroQuickKundliDesc: "विस्तृत जन्म चक्र व महादशा विश्लेषण 60 सेकंड में",

    showcaseTitle: "हमारे शीर्ष सत्यापित ज्योतिषी ऑनलाइन हैं",
    showcaseSubtitle: "कठिन परीक्षण से सत्यापित वैदिक विद्वान, कुंडली विशेषज्ञ एवं मार्गदर्शक आपकी सहायता के लिए तैयार हैं।",
    categoryAll: "सभी",
    categoryMarriage: "विवाह व कुंडली",
    categoryCareer: "करियर",
    categoryLove: "प्रेम संबंध",
    categoryBusiness: "व्यापार व धन",
    categoryTarot: "टैरो रीडिंग",
    categoryNumerology: "अंकशास्त्र",
    categoryVastu: "वास्तु शास्त्र",
    btnChat: "चैट करें",
    btnCall: "कॉल करें",
    yearsExp: "वर्ष अनुभव",
    ordersDone: "परामर्श पूर्ण",

    zodiacSectionTitle: "आपका दैनिक राशिफल",
    zodiacSectionSubtitle: "ग्रह गोचर, शुभ समय और जीवन मार्गदर्शन जानने के लिए अपनी राशि चुनें।",
    tabToday: "आज",
    tabTomorrow: "कल",
    tabWeekly: "साप्ताहिक",
    tabMonthly: "मासिक",
    cosmicPillars: "आज के मुख्य पहलू",
    pillarLove: "प्रेम व दांपत्य",
    pillarCareer: "करियर व नौकरी",
    pillarHealth: "स्वास्थ्य व ऊर्जा",
    pillarFinance: "आर्थिक स्थिति व धन",

    themeLight: "लाइट",
    themeDark: "डार्क",
    langHindi: "हिंदी",
    langEnglish: "English",
  },
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const savedLang = localStorage.getItem("app_lang") as Language | null;
    if (savedLang === "hi" || savedLang === "en") {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("app_lang", lang);
    } catch {
      // Ignore localStorage errors
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "hi" : "en");
  };

  const t = DICTIONARY[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
