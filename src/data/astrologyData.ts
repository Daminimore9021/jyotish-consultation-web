export interface Astrologer {
  id: string;
  name: string;
  title: string;
  badge?: "Celebrity" | "Top Choice" | "Rising Star";
  avatar: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  languages: string[];
  skills: string[];
  categories: string[];
  bio: string;
  isOnline: boolean;
  status: "available" | "busy" | "offline";
  chatRatePerMin: number;
  audioRatePerMin: number;
  specialities: string[];
  ordersCompleted: number;
}

export const ASTROLOGERS: Astrologer[] = [
  {
    id: "vinod-kumar-joshi",
    name: "Vinod Kumar Joshi",
    title: "Chief Vedic Jyotish & Kundli Specialist",
    badge: "Celebrity",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    rating: 4.98,
    reviewsCount: 38450,
    experienceYears: 20,
    languages: ["Hindi", "English"],
    skills: ["Vedic Astrology", "Janam Kundli", "Kundli Milan", "Career & Business", "Manglik Upay"],
    categories: ["Marriage & Kundli", "Career", "Business & Money", "KP Astrology", "Health & Family"],
    bio: "Chief Astrologer at Jai Satyguru Jyotish with over 20 years of authentic Parashari and Jaimini Vedic guidance. Renowned for accurate timeline predictions and practical karmic remedies.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 51,
    audioRatePerMin: 60,
    specialities: ["Kundli Matching & Marriage Timing", "Career Breakthrough", "Manglik & Sade Sati Upay"],
    ordersCompleted: 44200,
  },
  {
    id: "krishnika-45212",
    name: "Krishnika",
    title: "Vedic & Psychic Astrologer",
    badge: "Celebrity",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 10420,
    experienceYears: 3,
    languages: ["English", "Hindi"],
    skills: ["Vedic", "Psychic", "Love & Relationship", "Tarot"],
    categories: ["Love", "Psychic Reader", "Women astrologers", "Marriage & Kundli", "Tarot Reading"],
    bio: "Blessed with intuitive psychic insight and profound Vedic knowledge. I specialize in relationship healings, twin flame connections, and career destiny timelines.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 41,
    audioRatePerMin: 45,
    specialities: ["Love & Heartbreak Healing", "Twin Flame Analysis", "Spiritual Aura Scan"],
    ordersCompleted: 12800,
  },
  {
    id: "jayesh-7738",
    name: "Jayesh",
    title: "Vedic, Numerology & Prashana",
    badge: "Celebrity",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 11200,
    experienceYears: 8,
    languages: ["English", "Hindi"],
    skills: ["Vedic", "Numerology", "Prashana", "KP Astrology"],
    categories: ["Career", "Numerology", "Prashana Astrology", "Business & Money", "KP Astrology"],
    bio: "Expert in Prashana (Horary Astrology) and Vedic Astro-Numerology. Known for razor-sharp pinpoint timing for business launches, job switches, and exam success.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 33,
    audioRatePerMin: 38,
    specialities: ["Immediate Prashana Answers", "Business Muhurat & Growth", "Lucky Mobile & Name Numerology"],
    ordersCompleted: 14500,
  },
  {
    id: "tarot-vaishnavi",
    name: "Tarot Vaishnavi",
    title: "Numerology, Vastu & Tarot Reader",
    badge: "Rising Star",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    rating: 4.9,
    reviewsCount: 1850,
    experienceYears: 16,
    languages: ["Hindi"],
    skills: ["Tarot", "Numerology", "Vastu", "Chakra Balancing"],
    categories: ["Tarot Reading", "Vaastu", "Numerology", "Women astrologers", "Health & Family"],
    bio: "Over 16 years of spiritual experience with Rider-Waite and Osho Zen Tarot decks, paired with ancient Vastu Shastra remedies to bring peace into homes and workplaces.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 32,
    audioRatePerMin: 35,
    specialities: ["3-Card Relationship Spread", "Home Vastu Energy Audit", "Destiny Number Analysis"],
    ordersCompleted: 3900,
  },
  {
    id: "ritwik-vedic",
    name: "Ritwik",
    title: "Senior Vedic Scholar & Kundli Master",
    badge: "Top Choice",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 52300,
    experienceYears: 10,
    languages: ["English", "Hindi"],
    skills: ["Vedic", "Janam Kundli", "Dasha Analysis", "Gemology"],
    categories: ["Marriage & Kundli", "Career", "Business & Money", "KP Astrology", "Nadi Astrology"],
    bio: "One of India's most sought-after Vedic astrologers. Deep mastery of Parashara Brihat Hora Shastra and Vimshottari Mahadashas. Direct, practical, and highly accurate.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 82,
    audioRatePerMin: 90,
    specialities: ["Kundli Milan 36 Guna", "Career Dasha Shift Timing", "Energized Gemstone Prescription"],
    ordersCompleted: 61000,
  },
  {
    id: "gajanan-maharaj-44267",
    name: "Gajanan Maharaj",
    title: "Vedic, Vastu & Numerology Luminary",
    badge: "Celebrity",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 13900,
    experienceYears: 18,
    languages: ["English", "Hindi"],
    skills: ["Vedic", "Vastu", "Numerology", "Mantra Shastra"],
    categories: ["Vaastu", "Health & Family", "Numerology", "Lal Kitab Astrology"],
    bio: "Honored with Rashtriya Jyotish Shiromani. Expert in residential Vastu, Lal Kitab totkas, and ancestral planetary afflictions (Pitra Dosh & Kaal Sarp).",
    isOnline: true,
    status: "available",
    chatRatePerMin: 77,
    audioRatePerMin: 85,
    specialities: ["Pitra & Kaal Sarp Dosha Nivaran", "Commercial Vastu Planning", "Planetary Mantras"],
    ordersCompleted: 18200,
  },
  {
    id: "purushottam-vedic",
    name: "Purushottam",
    title: "Vedic, Prashana & Samudrik Shastra",
    badge: "Top Choice",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 54100,
    experienceYears: 18,
    languages: ["Hindi", "Marwari"],
    skills: ["Vedic", "Prashana", "Face Reading", "Palmistry"],
    categories: ["Palmistry", "Prashana Astrology", "Marriage & Kundli", "Lal Kitab Astrology"],
    bio: "Renowned master of face reading (Mukha Samudrika) and palmistry. Can reveal your inner emotional blockages and key upcoming milestones without birth certificates.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 59,
    audioRatePerMin: 65,
    specialities: ["Samudrik Face Reading", "Palm Line Chronology", "Instant Prashana Kundli"],
    ordersCompleted: 67000,
  },
  {
    id: "kaushikie-44637",
    name: "Kaushikie",
    title: "Vedic & Intuitive Tarot Mystic",
    badge: "Top Choice",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 12400,
    experienceYears: 9,
    languages: ["Hindi"],
    skills: ["Vedic", "Tarot", "Kundli Matching", "Remedies"],
    categories: ["Love", "Tarot Reading", "Women astrologers", "Marriage & Kundli"],
    bio: "Warm, empathetic reader who merges Vedic astrology with intuitive Tarot archetypes to help souls navigate painful heartbreaks, marriage friction, and emotional crossroads.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 36,
    audioRatePerMin: 40,
    specialities: ["Marital Conflict Resolution", "Love Reunion Probability", "Subconscious Blockages"],
    ordersCompleted: 15300,
  },
  {
    id: "psychic-ankit-pariksh",
    name: "Pariksh",
    title: "Vedic, Numerology & Vastu Expert",
    badge: "Celebrity",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    rating: 5.0,
    reviewsCount: 14700,
    experienceYears: 14,
    languages: ["English", "Hindi"],
    skills: ["Vedic", "Numerology", "Vastu", "Nadi"],
    categories: ["Nadi Astrology", "Numerology", "Vaastu", "Career", "Business & Money"],
    bio: "Specialist in Nadi leaves calculations and commercial numerology. Helped thousands of entrepreneurs realign brand names, corporate logos, and investments with astronomical transits.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 42,
    audioRatePerMin: 48,
    specialities: ["Corporate & Brand Numerology", "Nadi Life Thumb Predictions", "Financial Transit Timing"],
    ordersCompleted: 17400,
  },
  {
    id: "astro-heena-online",
    name: "Astro Heena",
    title: "Love, Marriage & Relationship Counselor",
    badge: "Top Choice",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=300",
    rating: 4.9,
    reviewsCount: 15800,
    experienceYears: 7,
    languages: ["English", "Hindi"],
    skills: ["Vedic", "Kundli Milan", "Love Astrology"],
    categories: ["Love", "Marriage & Kundli", "Women astrologers"],
    bio: "Empathetic relationship counselor with deep Vedic roots. Specializing in marriage timing, partner compatibility, and practical astrological remedies for couple harmony.",
    isOnline: true,
    status: "available",
    chatRatePerMin: 18,
    audioRatePerMin: 22,
    specialities: ["When will I get married?", "Love marriage vs arranged", "Remedies for delay in marriage"],
    ordersCompleted: 21000,
  }
];

export const MAIN_ASTROLOGER: Astrologer = ASTROLOGERS[0];

export const CATEGORIES = [
  "Love",
  "Marriage & Kundli",
  "Career",
  "Women astrologers",
  "Business & Money",
  "Health & Family",
  "KP Astrology",
  "Lal Kitab Astrology",
  "Nadi Astrology",
  "Numerology",
  "Palmistry",
  "Prashana Astrology",
  "Psychic Reader",
  "Tarot Reading",
  "Vaastu"
];

export const LIVE_ACTIVITY_TICKER = [
  { text: "Priya from Mumbai just started a chat with Acharya Prem", time: "2 min ago" },
  { text: "Rahul from Mumbai booked Saturn puja with Pt. Ram Naresh", time: "just now" },
  { text: "Neha from Hyderabad got her Kundli read by Saanvi Sharma", time: "4 min ago" },
  { text: "Amit from Delhi consulted about career with Guru Devraj", time: "1 min ago" },
  { text: "Sneha from Bangalore received a Kundli reading from Pandit Sharma", time: "3 min ago" },
  { text: "Vikram from Chennai ordered a gemstone from AstroMall", time: "5 min ago" },
  { text: "Pooja from Jaipur checked her horoscope with Jyotishi Meera", time: "just now" },
  { text: "Arjun from Kolkata booked a Vastu consultation with Vastu Guru", time: "6 min ago" },
  { text: "Meera from Ahmedabad started a tarot reading with Divya Joshi", time: "2 min ago" },
  { text: "Karan from Lucknow matched Kundli with Pt. Raghav", time: "8 min ago" },
];

export interface ZodiacData {
  id: string;
  name: string;
  hindiName: string;
  dates: string;
  element: string;
  symbol: string;
  readings: {
    today: string;
    tomorrow: string;
    week: string;
    month: string;
  };
  mood: string;
  luckyNumber: number;
  luckyColor: string;
  colorHex: string;
  pillars: {
    love: { status: "Strong" | "High" | "Steady" | "Moderate"; score: number };
    career: { status: "Strong" | "High" | "Steady" | "Moderate"; score: number };
    health: { status: "Strong" | "High" | "Steady" | "Moderate"; score: number };
    money: { status: "Strong" | "High" | "Steady" | "Moderate"; score: number };
  };
}

export const ZODIAC_SIGNS: ZodiacData[] = [
  {
    id: "aries",
    name: "Aries",
    hindiName: "Mesh",
    dates: "Mar 21 – Apr 19",
    element: "Fire",
    symbol: "♈",
    readings: {
      today: "Mars infuses you with bold determination today. A sudden career proposition demands swift action. Trust your instincts, but refrain from blunt discussions with elders. An auspicious evening brings family joy.",
      tomorrow: "Your leadership qualities shine at workplace. Financial gains through an unexpected channel will lighten pending responsibilities.",
      week: "A dynamic week for Aries natives. Planetary alignments favor bold negotiations, travel plans, and fitness resolutions.",
      month: "The monthly transit positions Jupiter to bless your karmic house. Expect overdue promotions and blossoming romantic relationships."
    },
    mood: "🔥 Dynamic",
    luckyNumber: 9,
    luckyColor: "Crimson Red",
    colorHex: "#DC2626",
    pillars: {
      love: { status: "Strong", score: 88 },
      career: { status: "High", score: 92 },
      health: { status: "Steady", score: 80 },
      money: { status: "Strong", score: 86 }
    }
  },
  {
    id: "taurus",
    name: "Taurus",
    hindiName: "Vrishabh",
    dates: "Apr 20 – May 20",
    element: "Earth",
    symbol: "♉",
    readings: {
      today: "Don't keep your feelings hidden today. If something has been on your mind, take a break and spend some time doing what makes you feel good. The Moon's transit through your own sign brings deep focus on love and partnerships. Speak openly in relationships, but make sure you listen too.",
      tomorrow: "Peace returns to domestic affairs. Favorable day to invest in long-term assets or creative pursuits with your partner.",
      week: "Venus showers charm and magnetic attraction. Business collaborations signed this week will generate fruitful dividends.",
      month: "Financial stability hits a yearly peak. An auspicious family gathering or spiritual pilgrimage brings soulful tranquility."
    },
    mood: "😟 Nervous",
    luckyNumber: 7,
    luckyColor: "Emerald Green",
    colorHex: "#10B981",
    pillars: {
      love: { status: "Strong", score: 90 },
      career: { status: "High", score: 85 },
      health: { status: "Steady", score: 78 },
      money: { status: "Strong", score: 91 }
    }
  },
  {
    id: "gemini",
    name: "Gemini",
    hindiName: "Mithun",
    dates: "May 21 – Jun 20",
    element: "Air",
    symbol: "♊",
    readings: {
      today: "Mercury sparks sparkling intellectual dialogue today. You will easily convince skeptics of your visionary concepts. Keep digital clutter organized and stay hydrated during lengthy brainstorming sessions.",
      tomorrow: "A social gathering sparks an inspiring friendship. An old acquaintance returns with valuable professional leads.",
      week: "Communication skills peak. Great period for interviews, publishing, contract signings, and intellectual breakthroughs.",
      month: "New business partnerships gain significant momentum. Watch your diet around mid-month to sustain peak vitality."
    },
    mood: "💡 Inspired",
    luckyNumber: 5,
    luckyColor: "Sunny Yellow",
    colorHex: "#EAB308",
    pillars: {
      love: { status: "Steady", score: 75 },
      career: { status: "Strong", score: 94 },
      health: { status: "High", score: 82 },
      money: { status: "High", score: 84 }
    }
  },
  {
    id: "cancer",
    name: "Cancer",
    hindiName: "Kark",
    dates: "Jun 21 – Jul 22",
    element: "Water",
    symbol: "♋",
    readings: {
      today: "The Moon connects your emotional intuition directly with creative endeavors. Nurture your closest bonds and give yourself permission to rest. A financial dilemma resolves peacefully by sunset.",
      tomorrow: "Warmth fills your home sanctuary. Excellent day for settling property queries and reconnecting with childhood confidants.",
      week: "Emotional serenity deepens. Focus on self-care, meditation, and finalizing your core budget plans.",
      month: "A rejuvenating month. Family celebrations, maternal blessings, and property upgrades bring immense satisfaction."
    },
    mood: "🌊 Intuitive",
    luckyNumber: 2,
    luckyColor: "Pearl White",
    colorHex: "#F1F5F9",
    pillars: {
      love: { status: "Strong", score: 93 },
      career: { status: "Steady", score: 79 },
      health: { status: "High", score: 85 },
      money: { status: "High", score: 82 }
    }
  },
  {
    id: "leo",
    name: "Leo",
    hindiName: "Singh",
    dates: "Jul 23 – Aug 22",
    element: "Fire",
    symbol: "♌",
    readings: {
      today: "The Sun radiates through your chart, illuminating your executive authority and regal charisma. Colleagues look to you for direction. Generosity toward someone in need will multiply your good karma manifold.",
      tomorrow: "Recognition at work or public commendation is likely. Celebrate your milestones with humble gratitude.",
      week: "A power-packed week. Golden opportunities to take center-stage, lead ambitious teams, and secure funding.",
      month: "Solar energies bring radiant health and magnetic charisma. Romantic connections turn profoundly committed."
    },
    mood: "👑 Confident",
    luckyNumber: 1,
    luckyColor: "Royal Gold",
    colorHex: "#F59E0B",
    pillars: {
      love: { status: "High", score: 86 },
      career: { status: "Strong", score: 96 },
      health: { status: "Strong", score: 90 },
      money: { status: "Strong", score: 89 }
    }
  },
  {
    id: "virgo",
    name: "Virgo",
    hindiName: "Kanya",
    dates: "Aug 23 – Sep 22",
    element: "Earth",
    symbol: "♍",
    readings: {
      today: "Your analytical precision catches a crucial oversight before it escalates. Channel this keen focus into streamlining your routines. Don't be too hard on yourself; celebrate small incremental progress.",
      tomorrow: "Productivity is at an all-time high. A wellness ritual or nutritious diet shift brings instant vitality.",
      week: "Clutter vanishes both physically and mentally. Ideal time for audit work, research, and technical project delivery.",
      month: "Career stability is assured. Financial investments made in green or tech sectors demonstrate strong yield."
    },
    mood: "🎯 Focused",
    luckyNumber: 6,
    luckyColor: "Forest Green",
    colorHex: "#059669",
    pillars: {
      love: { status: "Steady", score: 77 },
      career: { status: "Strong", score: 92 },
      health: { status: "High", score: 87 },
      money: { status: "Strong", score: 90 }
    }
  },
  {
    id: "libra",
    name: "Libra",
    hindiName: "Tula",
    dates: "Sep 23 – Oct 22",
    element: "Air",
    symbol: "♎",
    readings: {
      today: "Venus transit brings aesthetic harmony and diplomatic grace to all your conversations. A long-standing disagreement with a partner dissolves into mutual respect. Pamper yourself with music or fine art.",
      tomorrow: "Romantic sparks fly effortlessly. Single Libras might encounter someone with mesmerizing charm.",
      week: "Balance is restored in both your personal and professional scales. Collaborative projects soar to completion.",
      month: "A golden month for matrimony, creative ventures, and aesthetic home makeovers. Finances flourish."
    },
    mood: "✨ Harmonious",
    luckyNumber: 6,
    luckyColor: "Pastel Pink",
    colorHex: "#EC4899",
    pillars: {
      love: { status: "Strong", score: 95 },
      career: { status: "High", score: 84 },
      health: { status: "High", score: 86 },
      money: { status: "High", score: 88 }
    }
  },
  {
    id: "scorpio",
    name: "Scorpio",
    hindiName: "Vrishchik",
    dates: "Oct 23 – Nov 21",
    element: "Water",
    symbol: "♏",
    readings: {
      today: "Your magnetic intensity is undeniable today. Dive deep into complex problems that baffle others; you will uncover hidden answers. Guard your confidential strategies until the ideal moment arrives.",
      tomorrow: "A transformative realization clarifies your long-term ambitions. Trust your gut over superficial advice.",
      week: "Mystical insights and spiritual breakthroughs. A major obstacle turns out to be your greatest stepping stone.",
      month: "Planetary positions awaken unyielding perseverance. Secret allies assist your financial and spiritual ascension."
    },
    mood: "🔮 Intense",
    luckyNumber: 8,
    luckyColor: "Deep Maroon",
    colorHex: "#881337",
    pillars: {
      love: { status: "Strong", score: 91 },
      career: { status: "Strong", score: 93 },
      health: { status: "Steady", score: 81 },
      money: { status: "Strong", score: 89 }
    }
  },
  {
    id: "sagittarius",
    name: "Sagittarius",
    hindiName: "Dhanu",
    dates: "Nov 22 – Dec 21",
    element: "Fire",
    symbol: "♐",
    readings: {
      today: "Jupiter expands your optimism and thirst for higher knowledge. An intellectual discussion with a mentor or guru broadens your perspective. Plan your next journey or register for an enlightening course.",
      tomorrow: "Exciting travel prospects or overseas business communications open new avenues of prosperity.",
      week: "Spiritual horizons expand. Excellent time for pilgrimage, higher education, philosophy, and legal victories.",
      month: "Luck favors the brave. Overseas opportunities, mentor blessings, and romantic optimism shine bright."
    },
    mood: "🏹 Optimistic",
    luckyNumber: 3,
    luckyColor: "Saffron Gold",
    colorHex: "#D97706",
    pillars: {
      love: { status: "High", score: 85 },
      career: { status: "Strong", score: 90 },
      health: { status: "Strong", score: 88 },
      money: { status: "Strong", score: 92 }
    }
  },
  {
    id: "capricorn",
    name: "Capricorn",
    hindiName: "Makar",
    dates: "Dec 22 – Jan 19",
    element: "Earth",
    symbol: "♑",
    readings: {
      today: "Saturn rewards your disciplined consistency with concrete validation. Senior executives or mentors take note of your dependability. Make realistic milestone checklists and conquer them methodically.",
      tomorrow: "Hard work yields tangible returns. Great day to negotiate contracts, purchase equipment, or invest conservatively.",
      week: "Long-term ambitions crystallize into structured action plans. Authority and reputation rise steadily.",
      month: "A pillar of strength in both family and business. Debt reductions and structured asset growth bring deep relief."
    },
    mood: "🛡️ Resilient",
    luckyNumber: 4,
    luckyColor: "Slate Grey",
    colorHex: "#475569",
    pillars: {
      love: { status: "Steady", score: 76 },
      career: { status: "Strong", score: 97 },
      health: { status: "High", score: 84 },
      money: { status: "Strong", score: 95 }
    }
  },
  {
    id: "aquarius",
    name: "Aquarius",
    hindiName: "Kumbh",
    dates: "Jan 20 – Feb 18",
    element: "Air",
    symbol: "♒",
    readings: {
      today: "Your inventive genius is in top gear. You will devise an unconventional yet brilliant solution to a community or team roadblock. Connect with like-minded humanitarians to amplify your vision.",
      tomorrow: "A sudden flash of inspiration resolves a tech or logistical riddle. Share your enthusiasm generously.",
      week: "Networking brings miraculous synergies. Great week for social impact, tech launches, and group collaborations.",
      month: "Cosmic energies encourage revolutionary upgrades in your career. True friends rally around your mission."
    },
    mood: "⚡ Visionary",
    luckyNumber: 11,
    luckyColor: "Electric Cyan",
    colorHex: "#06B6D4",
    pillars: {
      love: { status: "High", score: 82 },
      career: { status: "Strong", score: 91 },
      health: { status: "High", score: 83 },
      money: { status: "High", score: 87 }
    }
  },
  {
    id: "pisces",
    name: "Pisces",
    hindiName: "Meen",
    dates: "Feb 19 – Mar 20",
    element: "Water",
    symbol: "♓",
    readings: {
      today: "Deep spiritual currents flow through your psyche today. Your dream recall and psychic instincts are remarkably acute. Engage in prayer, meditation, or artistic creation to ground this transcendent energy.",
      tomorrow: "A gentle coincidence feels like pure cosmic grace. Someone touches your heart with an unexpected kindness.",
      week: "Spiritual healing and creative miracles. Excellent for meditation retreats, poetic expression, and divine surrender.",
      month: "Jupiter's benediction brings inner peace, emotional healing, and prosperity through ethical, compassionate endeavors."
    },
    mood: "✨ Mystical",
    luckyNumber: 7,
    luckyColor: "Ocean Blue",
    colorHex: "#3B82F6",
    pillars: {
      love: { status: "Strong", score: 94 },
      career: { status: "High", score: 82 },
      health: { status: "High", score: 89 },
      money: { status: "High", score: 85 }
    }
  }
];

export const BLOG_POSTS = [
  {
    id: "kartik-purnima-2026",
    title: "Kartik Purnima 2026: 3 Auspicious Yogas and Know the Rituals from Ganga Snan to Dev Diwali",
    author: "Astrotalk Team",
    views: "1,183 views",
    date: "2026-11-23 12:35:14",
    image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=400",
    summary: "Discover the divine significance of Kartik Purnima 2026. Learn the auspicious muhurat for holy Ganga Snan and lighting 365 diyas on Dev Deepawali."
  },
  {
    id: "weekly-horoscope-nov-2026",
    title: "Weekly Horoscope 23 to 29 November 2026",
    author: "Astrotalk Team",
    views: "3,214 views",
    date: "2026-11-22 22:00:42",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&q=80&w=400",
    summary: "Planetary transits this week bring sudden career momentum for Aries and deep emotional clarity for Scorpio. Read complete predictions for all 12 signs."
  },
  {
    id: "venus-transit-libra",
    title: "Venus Transit in Libra (22 Nov): Impact on All Zodiac Signs",
    author: "Astrotalk Team",
    views: "4,829 views",
    date: "2026-11-21 18:59:05",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400",
    summary: "Venus enters its own ruling sign of Libra, ushering in romance, luxury, and artistic flourishing. Here is how your love life will be touched."
  },
  {
    id: "tulsi-vivah-2026",
    title: "Tulsi Vivah 2026: Zodiac-Wise Remedies for Love and Harmony in Married Life",
    author: "Astrotalk Team",
    views: "2,493 views",
    date: "2026-11-20 21:00:12",
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&q=80&w=400",
    summary: "Perform these sacred Tulsi Vivah rituals according to your moon sign to remove Manglik dosha and invite lifelong marital peace and sweetness."
  }
];

export const FAQS = [
  {
    q: "Why Is Astrology So Accurate?",
    a: "Astrology accuracy comes from thousands of years of careful observation linking planetary movements to human experiences. Experienced astrologers study birth charts that map cosmic influences at your exact birth moment, providing personalized insights rather than generic predictions for everyone."
  },
  {
    q: "Why Should You Choose Astrotalk For An Astrology Horoscope?",
    a: "Astrotalk connects you with verified, experienced astrologers who provide personalized guidance based on your unique birth details and life circumstances. The platform offers various consultation formats, transparent pricing, and convenient scheduling that make divine wisdom accessible whenever you need spiritual support."
  },
  {
    q: "Is Astrology Prediction True?",
    a: "Astrology predictions reflect cosmic influences and potential outcomes based on planetary patterns, but your free will and actions ultimately determine your life path. Accurate predictions come from skilled astrologers who understand how cosmic energies interact with individual birth charts and life circumstances."
  },
  {
    q: "How Can Online Astrology Help Me In Predicting The Future?",
    a: "Online astrology analyzes your birth chart and current planetary transits to identify upcoming opportunities, challenges, and favorable timing for important decisions. This cosmic guidance helps you prepare for future events and make choices aligned with universal energy flows. Astro Talk has become a trusted name for those seeking real-time astrological guidance based on these cosmic patterns."
  },
  {
    q: "How reliable is the Astrotalk app?",
    a: "The Astrotalk app maintains high reliability through verified astrologer credentials, secure payment systems, and consistent customer support. User reviews and ratings help ensure quality consultations, while the platform's reputation depends on providing genuine spiritual guidance that helps people improve their lives."
  },
  {
    q: "How much does Astrotalk cost?",
    a: "Astrotalk offers various pricing options from free introductory sessions to premium consultations, with costs typically ranging based on astrologer experience and session length. Many users start with free astrology chat options before investing in longer, more detailed guidance sessions with their preferred practitioners."
  }
];

export const POPULAR_CITIES = [
  { name: "New Delhi, Delhi", state: "Delhi", country: "India", lat: 28.6139, lng: 77.2090, timezone: 5.5 },
  { name: "Mumbai, Maharashtra", state: "Maharashtra", country: "India", lat: 19.0760, lng: 72.8777, timezone: 5.5 },
  { name: "Bengaluru, Karnataka", state: "Karnataka", country: "India", lat: 12.9716, lng: 77.5946, timezone: 5.5 },
  { name: "Kolkata, West Bengal", state: "West Bengal", country: "India", lat: 22.5726, lng: 88.3639, timezone: 5.5 },
  { name: "Chennai, Tamil Nadu", state: "Tamil Nadu", country: "India", lat: 13.0827, lng: 80.2707, timezone: 5.5 },
  { name: "Jaipur, Rajasthan", state: "Rajasthan", country: "India", lat: 26.9124, lng: 75.7873, timezone: 5.5 },
  { name: "Varanasi, Uttar Pradesh", state: "Uttar Pradesh", country: "India", lat: 25.3176, lng: 82.9739, timezone: 5.5 },
  { name: "Ahmedabad, Gujarat", state: "Gujarat", country: "India", lat: 23.0225, lng: 72.5714, timezone: 5.5 },
  { name: "Hyderabad, Telangana", state: "Telangana", country: "India", lat: 17.3850, lng: 78.4867, timezone: 5.5 },
  { name: "Pune, Maharashtra", state: "Maharashtra", country: "India", lat: 18.5204, lng: 73.8567, timezone: 5.5 },
  { name: "Lucknow, Uttar Pradesh", state: "Uttar Pradesh", country: "India", lat: 26.8467, lng: 80.9462, timezone: 5.5 },
  { name: "Patna, Bihar", state: "Bihar", country: "India", lat: 25.5941, lng: 85.1376, timezone: 5.5 },
  { name: "Dubai, UAE", state: "Dubai", country: "United Arab Emirates", lat: 25.2048, lng: 55.2708, timezone: 4.0 },
  { name: "London, UK", state: "England", country: "United Kingdom", lat: 51.5074, lng: -0.1278, timezone: 0.0 },
  { name: "New York, USA", state: "NY", country: "United States", lat: 40.7128, lng: -74.0060, timezone: -5.0 },
  { name: "Toronto, Canada", state: "ON", country: "Canada", lat: 43.6532, lng: -79.3832, timezone: -5.0 }
];
