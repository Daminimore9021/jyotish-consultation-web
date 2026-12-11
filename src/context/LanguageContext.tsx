"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "hi" | "gu";

export interface Translations {
  brandName: string;
  brandSubtitle: string;

  // Status & Topbar
  astrologerOnlineLabel: string;
  astrologerBusyLabel: string;
  astrologerOfflineLabel: string;
  privateOneOnOne: string;
  helpline: string;

  // Navigation
  navHome: string;
  navConsultations: string;
  navHoroscope: string;
  navAstrologerProfile: string;
  navHistory: string;
  navKundli: string;
  navSupport: string;
  navAdmin: string;
  navNotifications: string;
  navProfile: string;
  navSettings: string;
  navLogin: string;
  navLogout: string;
  navMyKundli: string;
  navTalkNow: string;
  navChatAudioTag: string;

  // Hero & Replica Section
  breadcrumbConsult: string;
  heroBadge: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  filterLabel: string;
  sidebarEyebrow: string;
  sidebarTitle: string;
  sidebarSubtitle: string;
  heroCtaChat: string;
  heroCtaCall: string;
  heroQuickHistoryTitle: string;
  heroQuickHistoryDesc: string;
  heroQuickKundliTitle: string;
  heroQuickKundliDesc: string;
  heroQuickSupportTitle: string;
  heroQuickSupportDesc: string;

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

  // Actions & Labels
  btnChat: string;
  btnCall: string;
  yearsExp: string;
  consultationsDone: string;
  aboutSectionBadge: string;
  aboutSectionTitle: string;
  faqSectionBadge: string;
  faqSectionTitle: string;
}

const DICTIONARY: Record<Language, Translations> = {
  en: {
    brandName: "Jai Satyguru Jyotish",
    brandSubtitle: "Vedic Guidance by Vinod Kumar Joshi",

    astrologerOnlineLabel: "Vinod Kumar Joshi is Online",
    astrologerBusyLabel: "Vinod Kumar Joshi is Busy",
    astrologerOfflineLabel: "Vinod Kumar Joshi is Offline",
    privateOneOnOne: "1-on-1 Chat & Audio Consultation",
    helpline: "Support",

    navHome: "Home",
    navConsultations: "Consultations",
    navHoroscope: "Horoscope",
    navAstrologerProfile: "Astrologer",
    navHistory: "History",
    navKundli: "Birth Chart",
    navSupport: "Support",
    navAdmin: "Admin",
    navNotifications: "Notifications",
    navProfile: "Profile & Settings",
    navSettings: "Settings",
    navLogin: "Log In",
    navLogout: "Log Out",
    navMyKundli: "My Birth Details",
    navTalkNow: "Talk now",
    navChatAudioTag: "Chat & Audio",

    breadcrumbConsult: "ONE-TO-ONE VEDIC CONSULTATION",
    heroBadge: "Single Dedicated Vedic Jyotish",
    heroHeadingLine1: "Chat & Call with",
    heroHeadingLine2: "Vinod Kumar Joshi",
    heroSubtitle:
      "Get clear, compassionate answers to your life, career, marriage, and Kundli questions through private one-to-one Text Chat or Audio Call — confidential and free of billing clutter.",
    searchPlaceholder: "Search consultation topic, skill, or language...",
    filterLabel: "Topics",
    sidebarEyebrow: "LIVE NOW · 1-ON-1",
    sidebarTitle: "Direct Consultation Desk",
    sidebarSubtitle: "Instant one-to-one access with Vinod Kumar Joshi",
    heroCtaChat: "Chat Consultation",
    heroCtaCall: "Audio Consultation",
    heroQuickHistoryTitle: "Recent Consultations",
    heroQuickHistoryDesc: "Review past chat transcripts & audio call logs",
    heroQuickKundliTitle: "Birth Details & Kundli",
    heroQuickKundliDesc: "Save birth details for accurate Vedic readings",
    heroQuickSupportTitle: "Help & Support",
    heroQuickSupportDesc: "FAQs, privacy policy & direct support requests",

    zodiacSectionTitle: "Daily Planetary Guidance",
    zodiacSectionSubtitle:
      "Explore Rashi insights alongside your one-to-one consultation with Vinod Kumar Joshi.",
    tabToday: "Today",
    tabTomorrow: "Tomorrow",
    tabWeekly: "Weekly",
    tabMonthly: "Monthly",
    cosmicPillars: "Life Pillars Today",
    pillarLove: "Love & Relationship",
    pillarCareer: "Career & Dharma",
    pillarHealth: "Health & Balance",
    pillarFinance: "Stability & Growth",

    btnChat: "Chat",
    btnCall: "Call",
    yearsExp: "years experience",
    consultationsDone: "consultations",
    aboutSectionBadge: "About the Astrologer",
    aboutSectionTitle: "Focused, calm guidance",
    faqSectionBadge: "Help & Clarity",
    faqSectionTitle: "Frequently Asked Questions",
  },
  hi: {
    brandName: "जय सद्गुरु ज्योतिष",
    brandSubtitle: "विनोद कुमार जोशी द्वारा वैदिक मार्गदर्शन",

    astrologerOnlineLabel: "विनोद कुमार जोशी अभी ऑनलाइन हैं",
    astrologerBusyLabel: "विनोद कुमार जोशी अभी व्यस्त हैं",
    astrologerOfflineLabel: "विनोद कुमार जोशी अभी ऑफलाइन हैं",
    privateOneOnOne: "1-ऑन-1 चैट एवं ऑडियो परामर्श",
    helpline: "सहायता",

    navHome: "होम",
    navConsultations: "परामर्श",
    navHoroscope: "राशिफल",
    navAstrologerProfile: "ज्योतिषी",
    navHistory: "इतिहास",
    navKundli: "जन्म कुंडली",
    navSupport: "सहायता",
    navAdmin: "एडमिन",
    navNotifications: "सूचनाएं",
    navProfile: "प्रोफ़ाइल और सेटिंग्स",
    navSettings: "सेटिंग्स",
    navLogin: "लॉग इन",
    navLogout: "लॉग आउट",
    navMyKundli: "मेरा जन्म विवरण",
    navTalkNow: "अभी बात करें",
    navChatAudioTag: "चैट व ऑडियो",

    breadcrumbConsult: "व्यक्तिगत वैदिक परामर्श",
    heroBadge: "एक समर्पित वैदिक ज्योतिषी",
    heroHeadingLine1: "सीधे जुड़ें:",
    heroHeadingLine2: "विनोद कुमार जोशी",
    heroSubtitle:
      "प्रेम, विवाह, करियर और कुंडली संबंधी प्रश्नों के सटीक समाधान हेतु मुख्य ज्योतिषी विनोद कुमार जोशी से निजी टेक्स्ट चैट या ऑडियो कॉल पर बात करें।",
    searchPlaceholder: "परामर्श विषय, दशा या भाषा खोजें...",
    filterLabel: "विषय",
    sidebarEyebrow: "लाइव स्थिति · 1-ऑन-1",
    sidebarTitle: "सीधा परामर्श डेस्क",
    sidebarSubtitle: "विनोद कुमार जोशी से तुरंत चैट या ऑडियो कॉल",
    heroCtaChat: "चैट परामर्श",
    heroCtaCall: "ऑडियो परामर्श",
    heroQuickHistoryTitle: "पिछले परामर्श",
    heroQuickHistoryDesc: "अपनी पुरानी चैट और ऑडियो कॉल का विवरण देखें",
    heroQuickKundliTitle: "जन्म विवरण और कुंडली",
    heroQuickKundliDesc: "सटीक वैदिक विश्लेषण के लिए जन्म विवरण सहेजें",
    heroQuickSupportTitle: "सहायता केंद्र",
    heroQuickSupportDesc: "सामान्य प्रश्न, गोपनीयता नीति एवं सहायता अनुरोध",

    zodiacSectionTitle: "दैनिक राशिफल मार्गदर्शन",
    zodiacSectionSubtitle:
      "विनोद कुमार जोशी से व्यक्तिगत परामर्श के साथ अपनी राशि का दैनिक विवरण देखें।",
    tabToday: "आज",
    tabTomorrow: "कल",
    tabWeekly: "साप्ताहिक",
    tabMonthly: "मासिक",
    cosmicPillars: "आज के मुख्य स्तंभ",
    pillarLove: "प्रेम एवं संबंध",
    pillarCareer: "करियर एवं कर्म",
    pillarHealth: "स्वास्थ्य एवं संतुलन",
    pillarFinance: "स्थिरता एवं उन्नति",

    btnChat: "चैट",
    btnCall: "कॉल",
    yearsExp: "वर्षों का अनुभव",
    consultationsDone: "परामर्श पूर्ण",
    aboutSectionBadge: "ज्योतिषी के बारे में",
    aboutSectionTitle: "शांत और सटीक मार्गदर्शन",
    faqSectionBadge: "सहायता एवं स्पष्टता",
    faqSectionTitle: "अक्सर पूछे जाने वाले प्रश्न",
  },
  gu: {
    brandName: "જય સદ્ગુરુ જ્યોતિષ",
    brandSubtitle: "વિનોદ કુમાર જોશી દ્વારા વૈદિક માર્ગદર્શન",

    astrologerOnlineLabel: "વિનોદ કુમાર જોશી અત્યારે ઓનલાઇન છે",
    astrologerBusyLabel: "વિનોદ કુમાર જોશી અત્યારે વ્યસ્ત છે",
    astrologerOfflineLabel: "વિનોદ કુમાર જોશી અત્યારે ઓફલાઇન છે",
    privateOneOnOne: "1-ઓન-1 ચેટ અને ઓડિયો પરામર્શ",
    helpline: "સહાય",

    navHome: "હોમ",
    navConsultations: "પરામર્શ",
    navHoroscope: "રાશિફળ",
    navAstrologerProfile: "જ્યોતિષી",
    navHistory: "ઇતિહાસ",
    navKundli: "જન્મ કુંડળી",
    navSupport: "સહાય",
    navAdmin: "એડમિન",
    navNotifications: "સૂચનાઓ",
    navProfile: "પ્રોફાઇલ અને સેટિંગ્સ",
    navSettings: "સેટિંગ્સ",
    navLogin: "લોગ ઇન",
    navLogout: "લોગ આઉટ",
    navMyKundli: "મારી જન્મ વિગતો",
    navTalkNow: "હમણાં વાત કરો",
    navChatAudioTag: "ચેટ અને ઓડિયો",

    breadcrumbConsult: "વ્યક્તિગત વૈદિક પરામર્શ",
    heroBadge: "એક સમર્પિત વૈદિક જ્યોતિષી",
    heroHeadingLine1: "સીધો પરામર્શ:",
    heroHeadingLine2: "વિનોદ કુમાર જોશી",
    heroSubtitle:
      "પ્રેમ, લગ્ન, કારકિર્દી અને કુંડળીના પ્રશ્નોના સ્પષ્ટ ઉકેલ માટે મુખ્ય જ્યોતિષી વિનોદ કુમાર જોશી સાથે ખાનગી ટેક્સ્ટ ચેટ અથવા ઓડિયો કોલ દ્વારા જોડાઓ.",
    searchPlaceholder: "પરામર્શ વિષય, કૌશલ્ય અથવા ભાષા શોધો...",
    filterLabel: "વિષયો",
    sidebarEyebrow: "લાઇવ સ્થિતિ · 1-ઓન-1",
    sidebarTitle: "સીધો પરામર્શ ડેસ્ક",
    sidebarSubtitle: "વિનોદ કુમાર જોશી સાથે ત્વરિત ચેટ કે ઓડિયો કોલ",
    heroCtaChat: "ચેટ પરામર્શ",
    heroCtaCall: "ઓડિયો પરામર્શ",
    heroQuickHistoryTitle: "અગાઉના પરામર્શ",
    heroQuickHistoryDesc: "તમારી જૂની ચેટ અને ઓડિયો કોલનો ઇતિહાસ જુઓ",
    heroQuickKundliTitle: "જન્મ વિગતો અને કુંડળી",
    heroQuickKundliDesc: "ચોક્કસ વૈદિક વિશ્લેષણ માટે જન્મ વિગતો સાચવો",
    heroQuickSupportTitle: "સહાય અને સપોર્ટ",
    heroQuickSupportDesc: "સામાન્ય પ્રશ્નો, ગોપનીયતા નીતિ અને સપોર્ટ વિનંતી",

    zodiacSectionTitle: "દૈનિક રાશિફળ માર્ગદર્શન",
    zodiacSectionSubtitle:
      "વિનોદ કુમાર જોશી સાથેના વ્યક્તિગત પરામર્શની સાથે તમારી રાશિનું દૈનિક ફળ જુઓ.",
    tabToday: "આજે",
    tabTomorrow: "કાલે",
    tabWeekly: "સાપ્તાહિક",
    tabMonthly: "માસિક",
    cosmicPillars: "આજના જીવન સ્તંભો",
    pillarLove: "પ્રેમ અને સંબંધો",
    pillarCareer: "કારકિર્દી અને કર્મ",
    pillarHealth: "આરોગ્ય અને સંતુલન",
    pillarFinance: "સ્થિરતા અને પ્રગતિ",

    btnChat: "ચેટ",
    btnCall: "કોલ",
    yearsExp: "વર્ષનો અનુભવ",
    consultationsDone: "પરામર્શ પૂર્ણ",
    aboutSectionBadge: "જ્યોતિષી વિશે",
    aboutSectionTitle: "શાંત અને વિશ્વસનીય માર્ગદર્શન",
    faqSectionBadge: "મદદ અને સ્પષ્ટતા",
    faqSectionTitle: "વારંવાર પૂછાતા પ્રશ્નો",
  },
};

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeLabel: string; badge: string }[] = [
  { code: "en", label: "English", nativeLabel: "English", badge: "EN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिंदी", badge: "हिं" },
  { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", badge: "ગુ" },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("app_lang") as Language | null;
      if (savedLang === "en" || savedLang === "hi" || savedLang === "gu") {
        setLanguageState(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch {
      // ignore
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("app_lang", lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    const order: Language[] = ["en", "hi", "gu"];
    const next = order[(order.indexOf(language) + 1) % order.length];
    setLanguage(next);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t: DICTIONARY[language] }}>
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
