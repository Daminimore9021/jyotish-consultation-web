export interface Astrologer {
  id: string;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  languages: string[];
  skills: string[];
  bio: string;
  isOnline: boolean;
  status: "available" | "busy" | "offline";
  chatRatePerMin?: number;
  audioRatePerMin?: number;
  specialities: string[];
  ordersCompleted: number;
}

export const MAIN_ASTROLOGER: Astrologer = {
  id: "ast-1",
  name: "Vinod Kumar Joshi",
  title: "Vedic Jyotish & Kundli Specialist",
  avatar: "", // No photo profile
  rating: 4.98,
  reviewsCount: 28450,
  experienceYears: 20,
  languages: ["Hindi", "English"],
  skills: [
    "Vedic Astrology",
    "Janam Kundli",
    "Kundli Milan",
    "Career & Business",
    "Marriage & Relationship",
    "Manglik & Kaal Sarp Upay",
    "Gemstone Guidance"
  ],
  bio: "Practicing authentic Vedic astrology and birth chart calculations for over two decades. Specialised in predictive timelines, planetary dashas, and traditional karmic remedies.",
  isOnline: true,
  status: "available",
  chatRatePerMin: 0,
  audioRatePerMin: 0,
  specialities: [
    "Kundli Matching & Marriage Timing",
    "Career Breakthrough & Business Growth",
    "Manglik, Kaal Sarp & Shani Sade Sati Upay",
    "Health, Wealth & Financial Stability",
    "Energised Gemstone (Ratna) Consultation"
  ],
  ordersCompleted: 34200,
};

export const ASTROLOGERS: Astrologer[] = [MAIN_ASTROLOGER];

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
