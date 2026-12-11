export type AstrologerAvailability =
  | "online"
  | "offline"
  | "busy"
  | "on-chat"
  | "on-audio";

export interface Astrologer {
  id: string;
  name: string;
  title: string;
  badge: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  languages: string[];
  skills: string[];
  bio: string;
  availability: AstrologerAvailability;
  chatEnabled: boolean;
  audioEnabled: boolean;
  workingDays: string;
  workingHours: string;
  nextAvailableTime: string;
  specialities: string[];
  consultationsCompleted: number;
}

export const MAIN_ASTROLOGER: Astrologer = {
  id: "vinod-kumar-joshi",
  name: "Vinod Kumar Joshi",
  title: "Chief Vedic Jyotish & Kundli Specialist",
  badge: "Verified Vedic Scholar",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  rating: 4.9,
  reviewsCount: 1842,
  experienceYears: 20,
  languages: ["Hindi", "English", "Sanskrit"],
  skills: [
    "Vedic Astrology",
    "Janam Kundli",
    "Kundli Milan",
    "Career & Business",
    "Marriage & Family",
    "Manglik & Dasha Remedies",
  ],
  bio: "Practicing authentic Parashari and Jaimini Vedic astrology for over 20 years. Dedicated to one-to-one personal guidance, accurate Dasha timelines, and practical karmic remedies without fear or superstition.",
  availability: "online",
  chatEnabled: true,
  audioEnabled: true,
  workingDays: "Mon – Sun",
  workingHours: "09:00 AM – 09:00 PM IST",
  nextAvailableTime: "Available Right Now",
  specialities: [
    "Janam Kundli & Planetary Dasha Analysis",
    "Marriage Timing & Kundli Compatibility",
    "Career Breakthrough & Life Decisions",
    "Manglik, Kaal Sarp & Shani Remedies",
  ],
  consultationsCompleted: 14250,
};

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
      today: "Mars infuses you with steady determination today. A thoughtful career decision brings clarity. Trust your instincts while speaking gently with elders.",
      tomorrow: "Leadership qualities stand out at work. Pending tasks resolve smoothly with focused attention.",
      week: "A balanced week favoring constructive planning, travel preparation, and wellness habits.",
      month: "Jupiter supports your karmic house, bringing steady growth in work and personal harmony.",
    },
    mood: "Dynamic",
    luckyNumber: 9,
    luckyColor: "Saffron Red",
    colorHex: "#c97812",
    pillars: {
      love: { status: "Strong", score: 88 },
      career: { status: "High", score: 92 },
      health: { status: "Steady", score: 80 },
      money: { status: "Strong", score: 86 },
    },
  },
  {
    id: "taurus",
    name: "Taurus",
    hindiName: "Vrishabh",
    dates: "Apr 20 – May 20",
    element: "Earth",
    symbol: "♉",
    readings: {
      today: "The Moon's transit brings calm reflection to personal relationships. Speak openly with loved ones and take a quiet moment for yourself.",
      tomorrow: "Peace fills domestic life. A favorable day for long-term family planning.",
      week: "Venus brings warmth and clear communication in partnerships.",
      month: "Steady stability across home and work matters, paired with spiritual calm.",
    },
    mood: "Grounded",
    luckyNumber: 6,
    luckyColor: "Warm Cream",
    colorHex: "#c97812",
    pillars: {
      love: { status: "Strong", score: 90 },
      career: { status: "High", score: 85 },
      health: { status: "Steady", score: 78 },
      money: { status: "Strong", score: 91 },
    },
  },
  {
    id: "gemini",
    name: "Gemini",
    hindiName: "Mithun",
    dates: "May 21 – Jun 20",
    element: "Air",
    symbol: "♊",
    readings: {
      today: "Mercury supports clear dialogue and fresh ideas. Organize priorities carefully before making commitments.",
      tomorrow: "Meaningful conversations open helpful professional doors.",
      week: "Strong focus for learning, writing, and constructive discussions.",
      month: "Collaborative projects gain momentum with disciplined routines.",
    },
    mood: "Inspired",
    luckyNumber: 5,
    luckyColor: "Sunlit Yellow",
    colorHex: "#f7ee7a",
    pillars: {
      love: { status: "Steady", score: 75 },
      career: { status: "Strong", score: 94 },
      health: { status: "High", score: 82 },
      money: { status: "High", score: 84 },
    },
  },
  {
    id: "cancer",
    name: "Cancer",
    hindiName: "Kark",
    dates: "Jun 21 – Jul 22",
    element: "Water",
    symbol: "♋",
    readings: {
      today: "Intuition is clear today. Nurture close bonds and give yourself peaceful rest.",
      tomorrow: "Warmth strengthens home life and clarifies domestic priorities.",
      week: "Emotional calm deepens through mindful routines and family support.",
      month: "A restorative month centered on family harmony and clear planning.",
    },
    mood: "Intuitive",
    luckyNumber: 2,
    luckyColor: "Ivory White",
    colorHex: "#8b7358",
    pillars: {
      love: { status: "Strong", score: 93 },
      career: { status: "Steady", score: 79 },
      health: { status: "High", score: 85 },
      money: { status: "High", score: 82 },
    },
  },
  {
    id: "leo",
    name: "Leo",
    hindiName: "Singh",
    dates: "Jul 23 – Aug 22",
    element: "Fire",
    symbol: "♌",
    readings: {
      today: "Solar warmth supports steady confidence and generous leadership. Guidance you offer others returns with goodwill.",
      tomorrow: "Recognition at work feels encouraging and grounded.",
      week: "Strong clarity for taking initiative and guiding important goals.",
      month: "Energies align around vitality, integrity, and meaningful commitments.",
    },
    mood: "Confident",
    luckyNumber: 1,
    luckyColor: "Saffron Gold",
    colorHex: "#c97812",
    pillars: {
      love: { status: "High", score: 86 },
      career: { status: "Strong", score: 96 },
      health: { status: "Strong", score: 90 },
      money: { status: "Strong", score: 89 },
    },
  },
  {
    id: "virgo",
    name: "Virgo",
    hindiName: "Kanya",
    dates: "Aug 23 – Sep 22",
    element: "Earth",
    symbol: "♍",
    readings: {
      today: "Careful attention catches important details early. Pace yourself and appreciate steady progress.",
      tomorrow: "Productivity flows naturally when paired with balanced rest.",
      week: "Clarity returns to schedules, research, and long-term organization.",
      month: "Measured effort brings reassuring stability in work and health.",
    },
    mood: "Focused",
    luckyNumber: 6,
    luckyColor: "Sage Green",
    colorHex: "#2cb459",
    pillars: {
      love: { status: "Steady", score: 77 },
      career: { status: "Strong", score: 92 },
      health: { status: "High", score: 87 },
      money: { status: "Strong", score: 90 },
    },
  },
  {
    id: "libra",
    name: "Libra",
    hindiName: "Tula",
    dates: "Sep 23 – Oct 22",
    element: "Air",
    symbol: "♎",
    readings: {
      today: "Venus supports diplomacy and warmth in important conversations. Mutual respect resolves misunderstandings.",
      tomorrow: "Balanced choices bring calm harmony to close relationships.",
      week: "Equilibrium returns to both work and personal priorities.",
      month: "Favorable energy for partnerships, creative expression, and peace.",
    },
    mood: "Harmonious",
    luckyNumber: 6,
    luckyColor: "Soft Sand",
    colorHex: "#c97812",
    pillars: {
      love: { status: "Strong", score: 95 },
      career: { status: "High", score: 84 },
      health: { status: "High", score: 86 },
      money: { status: "High", score: 88 },
    },
  },
  {
    id: "scorpio",
    name: "Scorpio",
    hindiName: "Vrishchik",
    dates: "Oct 23 – Nov 21",
    element: "Water",
    symbol: "♏",
    readings: {
      today: "Deep focus helps you untangle a complex situation calmly. Keep plans private until ready.",
      tomorrow: "Quiet reflection reveals a clear next step forward.",
      week: "Transformative insights turn obstacles into steady progress.",
      month: "Patience and discernment support lasting personal growth.",
    },
    mood: "Reflective",
    luckyNumber: 8,
    luckyColor: "Amber Ochre",
    colorHex: "#c97812",
    pillars: {
      love: { status: "Strong", score: 91 },
      career: { status: "Strong", score: 93 },
      health: { status: "Steady", score: 81 },
      money: { status: "Strong", score: 89 },
    },
  },
  {
    id: "sagittarius",
    name: "Sagittarius",
    hindiName: "Dhanu",
    dates: "Nov 22 – Dec 21",
    element: "Fire",
    symbol: "♐",
    readings: {
      today: "Jupiter widens perspective and optimism. Advice from a trusted mentor brings reassurance.",
      tomorrow: "Learning and thoughtful planning open encouraging paths.",
      week: "Spiritual curiosity and purposeful travel plans flourish.",
      month: "Sincerity and long-term vision align for steady blessings.",
    },
    mood: "Optimistic",
    luckyNumber: 3,
    luckyColor: "Saffron",
    colorHex: "#c97812",
    pillars: {
      love: { status: "High", score: 85 },
      career: { status: "Strong", score: 90 },
      health: { status: "Strong", score: 88 },
      money: { status: "Strong", score: 92 },
    },
  },
  {
    id: "capricorn",
    name: "Capricorn",
    hindiName: "Makar",
    dates: "Dec 22 – Jan 19",
    element: "Earth",
    symbol: "♑",
    readings: {
      today: "Saturn rewards disciplined patience with steady outcomes. Follow a clear step-by-step plan.",
      tomorrow: "Consistent effort builds lasting trust with colleagues and family.",
      week: "Structured goals move forward steadily with quiet confidence.",
      month: "Dependability anchors both family responsibilities and career progress.",
    },
    mood: "Resilient",
    luckyNumber: 4,
    luckyColor: "Earth Brown",
    colorHex: "#8b7358",
    pillars: {
      love: { status: "Steady", score: 76 },
      career: { status: "Strong", score: 97 },
      health: { status: "High", score: 84 },
      money: { status: "Strong", score: 95 },
    },
  },
  {
    id: "aquarius",
    name: "Aquarius",
    hindiName: "Kumbh",
    dates: "Jan 20 – Feb 18",
    element: "Air",
    symbol: "♒",
    readings: {
      today: "Fresh thinking solves a stubborn problem gracefully. Share ideas calmly with those you trust.",
      tomorrow: "Constructive collaboration brings encouraging clarity.",
      week: "Community and purposeful projects gain smooth momentum.",
      month: "Thoughtful upgrades and trusted friendships support steady progress.",
    },
    mood: "Thoughtful",
    luckyNumber: 11,
    luckyColor: "Warm Gold",
    colorHex: "#c97812",
    pillars: {
      love: { status: "High", score: 82 },
      career: { status: "Strong", score: 91 },
      health: { status: "High", score: 83 },
      money: { status: "High", score: 87 },
    },
  },
  {
    id: "pisces",
    name: "Pisces",
    hindiName: "Meen",
    dates: "Feb 19 – Mar 20",
    element: "Water",
    symbol: "♓",
    readings: {
      today: "Quiet intuition guides you well today. Prayer, journaling, or peaceful reflection brings deep balance.",
      tomorrow: "Kindness and gentle patience open meaningful understanding.",
      week: "Emotional clarity and creative calm support your daily rhythm.",
      month: "Jupiter brings inner steadiness and thoughtful forward momentum.",
    },
    mood: "Serene",
    luckyNumber: 7,
    luckyColor: "Leaf Green",
    colorHex: "#2cb459",
    pillars: {
      love: { status: "Strong", score: 94 },
      career: { status: "High", score: 82 },
      health: { status: "High", score: 89 },
      money: { status: "High", score: 85 },
    },
  },
];

export const BLOG_POSTS = [
  {
    id: "understanding-janam-kundli",
    title: "Understanding Your Janam Kundli: Houses, Lagna & Planetary Dashas",
    author: "Vinod Kumar Joshi",
    views: "1,183 views",
    date: "2026-11-23",
    image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=400",
    summary:
      "Learn how your Ascendant (Lagna), Moon sign, and Vimshottari Mahadasha shape career, marriage, and personal decisions.",
  },
  {
    id: "weekly-planetary-transits",
    title: "Weekly Planetary Guidance: Navigating Saturn & Jupiter Transits",
    author: "Vinod Kumar Joshi",
    views: "3,214 views",
    date: "2026-11-22",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&q=80&w=400",
    summary:
      "Practical insights on planetary movements this week and simple daily mindfulness practices for clarity.",
  },
  {
    id: "venus-harmony-relationships",
    title: "Venus Transit & Harmony in Marriage and Personal Bonds",
    author: "Vinod Kumar Joshi",
    views: "4,829 views",
    date: "2026-11-21",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400",
    summary:
      "How Venus strengthens understanding, patience, and balance in marriage and family relationships.",
  },
  {
    id: "simple-vedic-remedies",
    title: "Practical Vedic Remedies Without Superstition or Fear",
    author: "Vinod Kumar Joshi",
    views: "2,493 views",
    date: "2026-11-20",
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&q=80&w=400",
    summary:
      "Discover grounded, ethical karmic practices and mantra routines aligned with classical Parashari Jyotish.",
  },
];

export const FAQS = [
  {
    q: "Who conducts all consultations on this platform?",
    a: "All consultations are conducted personally by our sole verified Vedic Astrologer, Vinod Kumar Joshi (20+ years of experience). This ensures consistent, authentic, one-to-one guidance without confusion.",
  },
  {
    q: "Which consultation modes are supported?",
    a: "You can consult via one-to-one Text Chat or one-to-one Audio Call whenever Vinod Kumar Joshi is available during working hours. Video calls and group sessions are not offered to protect privacy.",
  },
  {
    q: "Is there any wallet recharge or per-minute billing?",
    a: "No. There is no wallet, recharge plan, payment gateway, or per-minute billing. Any session duration timer displayed during chat or audio calls is for time tracking only.",
  },
  {
    q: "Do I need an OTP to register or log in?",
    a: "No OTP verification is required. Registration and login use your email address or mobile number with a secure password, and you can update or reset your password anytime.",
  },
  {
    q: "Are my birth details and chat records kept private?",
    a: "Yes. Your birth details (date, time, and place of birth), chat transcripts, and audio call history are strictly confidential and accessible only for your consultations with Vinod Kumar Joshi.",
  },
  {
    q: "What happens if Vinod Kumar Joshi is Offline or Busy?",
    a: "Because only one active consultation is handled at a time, you will clearly see Busy, On a Chat Session, On an Audio Call, or Offline status along with the working hours and next available time.",
  },
];

export const POPULAR_CITIES = [
  { name: "New Delhi, Delhi", state: "Delhi", country: "India", lat: 28.6139, lng: 77.209, timezone: 5.5 },
  { name: "Mumbai, Maharashtra", state: "Maharashtra", country: "India", lat: 19.076, lng: 72.8777, timezone: 5.5 },
  { name: "Bengaluru, Karnataka", state: "Karnataka", country: "India", lat: 12.9716, lng: 77.5946, timezone: 5.5 },
  { name: "Kolkata, West Bengal", state: "West Bengal", country: "India", lat: 22.5726, lng: 88.3639, timezone: 5.5 },
  { name: "Chennai, Tamil Nadu", state: "Tamil Nadu", country: "India", lat: 13.0827, lng: 80.2707, timezone: 5.5 },
  { name: "Jaipur, Rajasthan", state: "Rajasthan", country: "India", lat: 26.9124, lng: 75.7873, timezone: 5.5 },
  { name: "Varanasi, Uttar Pradesh", state: "Uttar Pradesh", country: "India", lat: 25.3176, lng: 82.9739, timezone: 5.5 },
  { name: "Ahmedabad, Gujarat", state: "Gujarat", country: "India", lat: 23.0225, lng: 72.5714, timezone: 5.5 },
  { name: "Hyderabad, Telangana", state: "Telangana", country: "India", lat: 17.385, lng: 78.4867, timezone: 5.5 },
  { name: "Pune, Maharashtra", state: "Maharashtra", country: "India", lat: 18.5204, lng: 73.8567, timezone: 5.5 },
  { name: "Lucknow, Uttar Pradesh", state: "Uttar Pradesh", country: "India", lat: 26.8467, lng: 80.9462, timezone: 5.5 },
  { name: "Patna, Bihar", state: "Bihar", country: "India", lat: 25.5941, lng: 85.1376, timezone: 5.5 },
  { name: "Dubai, UAE", state: "Dubai", country: "United Arab Emirates", lat: 25.2048, lng: 55.2708, timezone: 4.0 },
  { name: "London, UK", state: "England", country: "United Kingdom", lat: 51.5074, lng: -0.1278, timezone: 0.0 },
  { name: "New York, USA", state: "NY", country: "United States", lat: 40.7128, lng: -74.006, timezone: -5.0 },
  { name: "Toronto, Canada", state: "ON", country: "Canada", lat: 43.6532, lng: -79.3832, timezone: -5.0 },
];
