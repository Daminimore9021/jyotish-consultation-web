"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  Eye,
  Search,
  ArrowRight,
  User,
  Share2,
  Tag,
  CheckCircle2,
  MessageSquare,
  X,
  Sun,
  Flame,
  ShieldCheck,
} from "lucide-react";
import BookingModal from "@/components/booking/BookingModal";
import { MAIN_ASTROLOGER } from "@/data/astrologyData";

interface BlogPostItem {
  id: string;
  title: string;
  category: "All" | "Daily & Weekly Horoscope" | "Planetary Transits" | "Kundli & Doshas" | "Love & Marriage" | "Vedic Remedies" | "Festivals & Muhurat";
  author: string;
  authorRole: string;
  views: string;
  readTime: string;
  date: string;
  image: string;
  summary: string;
  content: string[];
  keyTakeaways: string[];
  suggestedMantra?: string;
}

const ALL_BLOGS: BlogPostItem[] = [
  {
    id: "kartik-purnima-2026",
    title: "Kartik Purnima & Dev Deepawali 2026: Holy Snan Muhurat & Sacred Rituals",
    category: "Festivals & Muhurat",
    author: "Vinod Kumar Joshi",
    authorRole: "Chief Vedic Jyotish & Kundli Specialist",
    views: "14,820 views",
    readTime: "5 min read",
    date: "24 Nov 2026",
    image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=800",
    summary: "Discover the divine significance of Kartik Purnima 2026. Learn the auspicious muhurat for holy Ganga Snan and lighting 365 diyas on Dev Deepawali to dissolve negative karmic debts.",
    content: [
      "Kartik Purnima holds supreme spiritual reverence in Vedic tradition. Falling on the full moon day of the holy month of Kartik, it marks the celebration of Dev Deepawali—the day when the Gods descend to the sacred ghats of Varanasi to celebrate victory over the demon Tripurasura.",
      "According to Maharishi Parashara's classical astrological texts, bathing in sacred rivers (Snan) during Brahmamuhurta on Kartik Purnima purifies all seven chakras and balances agitated planetary energies—particularly Moon (Chandra) and Jupiter (Brihaspati).",
      "Donating raw food grains, warm blankets, and unboiled milk on this day neutralizes malefic transit effects of Saturn and Rahu. Devotees also light 365 cotton wicks soaked in pure desi ghee to symbolize light and protection for every day of the upcoming year."
    ],
    keyTakeaways: [
      "Brahmamuhurta Snan Muhurat: 04:42 AM to 05:35 AM",
      "Purnima Tithi Begins: 24 Nov 2026 at 09:15 AM",
      "Deepdaan in the evening invites the direct blessings of Mahalakshmi and Lord Shiva.",
      "Avoid harsh speech and non-vegetarian food completely on this sacred day."
    ],
    suggestedMantra: "Om Namo Bhagavate Vasudevaya || ॐ नमो भगवते वासुदेवाय ||"
  },
  {
    id: "weekly-horoscope-nov-2026",
    title: "Weekly Horoscope (23 to 29 November 2026): Fortunes & Cosmic Milestones for 12 Signs",
    category: "Daily & Weekly Horoscope",
    author: "Jai Satyguru Jyotish Editorial",
    authorRole: "Vedic Research Panel",
    views: "18,450 views",
    readTime: "6 min read",
    date: "23 Nov 2026",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&q=80&w=800",
    summary: "Planetary transits this week bring sudden career breakthroughs for Aries, emotional balance for Taurus, and lucrative trade gains for Scorpio. Read complete predictions for all 12 signs.",
    content: [
      "This week presents a remarkable conjunction of Mercury in Scorpio and Venus in Libra, stimulating profound intellect, diplomacy, and profitable negotiation skills across water and air signs.",
      "Aries natives will find blocked projects suddenly gaining unexpected speed as Mars aspects the 10th house. Ensure that enthusiasm is tempered with patient listening when communicating with seniors.",
      "For Taurus and Cancer natives, emotional relationships take center stage. An open, honest conversation over the weekend will clear long-standing misunderstandings and rekindle warmth.",
      "Earth signs (Virgo, Capricorn) are strongly encouraged to finalize asset purchases and contract signings before the upcoming transit transition."
    ],
    keyTakeaways: [
      "Auspicious Days This Week: Tuesday and Thursday",
      "Favorable Colors: Golden Yellow, Warm Amber, Cream White",
      "Best Time for Financial Decisions: 11:30 AM to 02:00 PM (Shubh Choghadiya)"
    ],
    suggestedMantra: "Om Som Somaya Namaha || ॐ सों सोमाय नमः ||"
  },
  {
    id: "venus-transit-libra-2026",
    title: "Venus Transit in Libra: Impact on Love, Wealth & Marriage for Every Raashi",
    category: "Planetary Transits",
    author: "Astro Heena",
    authorRole: "Love & Relationship Counselor",
    views: "9,930 views",
    readTime: "4 min read",
    date: "22 Nov 2026",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    summary: "Venus enters its own ruling sign of Libra, ushering in grace, romantic healing, and artistic flourishing. Here is how your relationships and personal finances will be touched.",
    content: [
      "In Vedic astrology, Shukra (Venus) represents beauty, luxury, romance, vehicles, and marital bliss. When Venus transits into its Swakshetra (own sign) Libra, it forms the exalted Malavya Pancha Mahapurusha Yoga in select horoscopes.",
      "Couples who have experienced emotional friction over the past few weeks will find natural gentleness returning to their communications. Single natives with favorable Venusian Dashas are likely to meet soulmate prospects.",
      "For businessmen in textiles, hospitality, media, jewelry, and creative arts, this transit brings a sharp surge in footfall and high-ticket customer acquisitions."
    ],
    keyTakeaways: [
      "Most Benefited Signs: Gemini, Libra, Aquarius, Taurus",
      "Recommended Remedy: Offer white fragrant flowers (Mogra) to Goddess Lakshmi on Fridays.",
      "Wear light pastel colors and maintain clean, organized living spaces."
    ],
    suggestedMantra: "Om Shukraya Namaha || ॐ शुक्राय नमः ||"
  },
  {
    id: "mangal-dosha-myths-vs-reality",
    title: "Mangal Dosha (Manglik) Myths vs Reality: Does It Really Break Marriages?",
    category: "Kundli & Doshas",
    author: "Vinod Kumar Joshi",
    authorRole: "Chief Vedic Jyotish",
    views: "22,100 views",
    readTime: "7 min read",
    date: "20 Nov 2026",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
    summary: "Separate ancient Vedic truths from fear-mongering superstitions. Discover why Mangal Dosha cancels in over 60% of horoscopes and how to apply authentic Vedic remedies.",
    content: [
      "Mangal Dosha (popularly termed Manglik) is perhaps the most misunderstood concept in contemporary matchmaking. When Mars occupies houses 1, 4, 7, 8, or 12 from the Lagna, Moon, or Venus, it is said to create high thermal energy in partnerships.",
      "However, Brihat Parashara Hora Shastra outlines over 20 specific planetary combinations that completely neutralize (Bhanga) Mangal Dosha. For example, if Mars is placed in Aries in the 1st house or in Capricorn in the 8th house, no dosha exists.",
      "Moreover, after the age of 28, Mars energy matures and transforms into constructive focus, professional drive, and courageous leadership rather than domestic discord."
    ],
    keyTakeaways: [
      "Over 60% of people diagnosed as Manglik actually have complete cancellation (Kumbha Vivah or Mangal Bhanga).",
      "Two Manglik individuals marrying creates energetic equilibrium, ensuring strong mutual loyalty.",
      "Reciting the Mangal Kavacham or Sundarkand on Tuesdays provides profound mental calm."
    ],
    suggestedMantra: "Om Kram Kreem Kroum Sah Bhaumaya Namaha || ॐ क्रां क्रीं क्रौं सः भौमाय नमः ||"
  },
  {
    id: "shani-sade-sati-complete-guide",
    title: "Shani Sade Sati Demystified: Why Saturn is a Guru, Not an Enemy",
    category: "Vedic Remedies",
    author: "Pt. Ram Naresh",
    authorRole: "Senior Vedic Astrologer & Karmic Guide",
    views: "16,740 views",
    readTime: "6 min read",
    date: "18 Nov 2026",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800",
    summary: "Saturn's 7.5-year transit does not exist to punish you—it cleanses accumulated karma and builds indestructible inner resilience. Learn the 3 proven Shani Shanti remedies.",
    content: [
      "Lord Shani (Saturn) is the divine dispenser of Justice (Karmaphala Daata). His Sade Sati transit occurs when Saturn travels through the 12th, 1st, and 2nd houses from your natal Moon sign.",
      "During this period, superficial illusions fall away. False friends depart, wasteful expenditures are halted, and the native is steered toward deep discipline, humility, and authentic self-reliance.",
      "History shows that the greatest milestones—founding enduring enterprises, writing masterpieces, achieving spiritual enlightenment—frequently occur during Sade Sati under disciplined effort."
    ],
    keyTakeaways: [
      "Feed stray black dogs with mustard oil coated bread (roti) on Saturday evenings.",
      "Respect domestic workers, laborers, and elders with genuine dignity.",
      "Avoid starting speculative gambling or signing blind contracts on Saturdays."
    ],
    suggestedMantra: "Om Sham Shanaishcharaya Namaha || ॐ शं शनैश्चराय नमः ||"
  },
  {
    id: "gemstones-vedic-science",
    title: "How to Choose the Right Gemstone: Why Buying by Rashi Alone Can Cause Harm",
    category: "Kundli & Doshas",
    author: "Vinod Kumar Joshi",
    authorRole: "Chief Vedic Jyotish",
    views: "12,300 views",
    readTime: "5 min read",
    date: "15 Nov 2026",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    summary: "Never wear a gemstone merely based on your Sun sign or general moon sign. Discover how Yogakaraka planets and Dasha lords dictate which gem brings prosperity vs distress.",
    content: [
      "Gemstones act as cosmic prism antennas. They absorb specific solar and planetary light wavelengths and transmit them continuously into the wearer's physical and subtle nadis.",
      "A common dangerous practice is wearing Yellow Sapphire (Pukhraj) or Blue Sapphire (Neelam) without analyzing functional malefic houses (6th, 8th, 12th lordships). If Jupiter or Saturn rules dusthanas, wearing their stones can amplify legal or health complications.",
      "An authentic Janam Kundli analysis identifies your functional benefic (Yogakaraka) Grahas. Only gemstones of these favorable planets must be energized (Prana Pratishtha) and worn in the prescribed metal on auspicious muhurats."
    ],
    keyTakeaways: [
      "Always consult a qualified Vedic astrologer before purchasing high-energy stones like Neelam, Manik, or Pukhraj.",
      "Gemstones must touch the skin directly and possess at least 3 to 5 carats depending on body weight.",
      "Lab certification ensures the gem is 100% natural, unheated, and untreated."
    ]
  },
  {
    id: "tulsi-vivah-remedies-2026",
    title: "Tulsi Vivah: Sacred Moon Sign Remedies for Marital Sweetness & Overcoming Delays",
    category: "Love & Marriage",
    author: "Astro Heena",
    authorRole: "Love & Marriage Counselor",
    views: "8,800 views",
    readTime: "4 min read",
    date: "14 Nov 2026",
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&q=80&w=800",
    summary: "Tulsi Vivah marks the commencement of auspicious wedding muhurats in the Hindu calendar. Perform these simple remedies according to your moon sign to attract a supportive life partner.",
    content: [
      "The ceremonial marriage of Goddess Tulsi with Lord Shaligram (an incarnation of Vishnu) invites profound auspiciousness into homes desiring peaceful marital relationships.",
      "For individuals encountering repetitive obstacles or delayed marriage yogas, offering red chunri, turmeric (Haldi), and holy Ganga jal to the Tulsi plant on this day awakens the dormant 7th house energies.",
      "Couples seeking to dissolve ego-clashes should perform joint parikrama (circumambulation) around the holy basil plant while chanting the Vishnu Sahasranama."
    ],
    keyTakeaways: [
      "Auspicious Muhurat for Tulsi Vivah: Evening Sandhya Kaal",
      "Offer yellow sweets (Besan Ladoo) to Lord Shaligram.",
      "Keep a clean Tulsi plant in the North or Northeast direction of your household."
    ],
    suggestedMantra: "Om Namo Bhagavate Vasudevaya || ॐ नमो भगवते वासुदेवाय ||"
  },
  {
    id: "numerology-mulank-destiny",
    title: "Vedic Numerology & Mulank: What Your Date of Birth Tells About Your Life Destiny",
    category: "Kundli & Doshas",
    author: "Jayesh",
    authorRole: "Vedic & Numerology Specialist",
    views: "11,400 views",
    readTime: "5 min read",
    date: "12 Nov 2026",
    image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800",
    summary: "Calculate your Mulank (Root Number) and Bhagyank (Destiny Number). Learn which careers, lucky vehicle numbers, and business names align with your cosmic frequencies.",
    content: [
      "In Vedic Numerology (Ank Jyotish), numbers are living energetic vibrations ruled by celestial Grahas. Your birth day determines your Mulank (ruler of physical behavior and personal temperament), while your full birth date produces your Bhagyank (the path of destiny).",
      "For instance, people born on the 1st, 10th, 19th, or 28th have Mulank 1 ruled by Surya (Sun). They thrive in entrepreneurial leadership, administrative roles, and independent ventures, but struggle under rigid micromanagement.",
      "Adjusting your business name or daily signature to harmonize with your Bhagyank dissolves hidden friction and opens effortless prosperity channels."
    ],
    keyTakeaways: [
      "Mulank 1, 3, 5, and 6 are natural magnets for public influence and financial growth.",
      "Avoid choosing vehicle or mobile numbers that add up to your enemy numbers.",
      "Check our free Mulank & Mobile Number Calculator on the homepage to find your exact numbers."
    ]
  }
];

const CATEGORIES = [
  "All",
  "Daily & Weekly Horoscope",
  "Planetary Transits",
  "Kundli & Doshas",
  "Love & Marriage",
  "Vedic Remedies",
  "Festivals & Muhurat"
];

export default function LearningCenterPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<BlogPostItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const filteredBlogs = ALL_BLOGS.filter((post) => {
    const matchesCat = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredPost = ALL_BLOGS[0];

  return (
    <main id="blog-section" className="flex-1 min-h-screen bg-slate-50 text-slate-900">
      
      {/* 1. Header Banner */}
      <section className="relative pt-12 pb-14 bg-gradient-to-b from-amber-50/50 via-white to-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            <span>Jai Satyguru Jyotish · Vedic Knowledge Center</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
            Vedic Astrology Blog & Insights
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mt-3 leading-relaxed">
            Authentic articles authored by Vinod Kumar Joshi & our panel of verified Vedic astrologers. Discover the ancient science of planets, transits, Kundli doshas, and proven remedies.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto mt-8 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4 text-amber-600" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, planet, zodiac sign, or remedy..."
              className="w-full h-12 pl-11 pr-4 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:border-amber-400 shadow-sm focus:shadow-md transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap mt-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-amber-400 text-slate-950 shadow-sm scale-105"
                    : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Featured Big Article (Shown when no search query) */}
      {!searchQuery && selectedCategory === "All" && (
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group">
            
            {/* Image (Compact & Proportional) */}
            <div className="lg:col-span-5 relative h-56 sm:h-64 lg:h-auto min-h-[220px] max-h-[320px] overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-amber-400 text-slate-950 text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                Featured Insight
              </div>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between space-y-3">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                  <span className="text-amber-700 font-bold bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200 text-[11px]">
                    {featuredPost.category}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    {featuredPost.readTime}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-amber-600" />
                    {featuredPost.views}
                  </span>
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                  {featuredPost.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {featuredPost.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-900 block">{featuredPost.author}</span>
                  <span className="text-[10px] text-amber-700 block">{featuredPost.authorRole}</span>
                </div>

                <button
                  onClick={() => setActiveArticle(featuredPost)}
                  className="h-9 px-4 inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow-sm transition-all cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* 3. Main Articles Grid */}
      <section className="py-8 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
              {selectedCategory === "All" ? "Latest Astrology Articles" : `${selectedCategory} Articles`}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Showing {filteredBlogs.length} articles</p>
          </div>

          <Link
            href="/astrologers?type=chat"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-800 font-bold"
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
            <span>Consult an Astrologer Live</span>
          </Link>
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="py-16 text-center bg-white border border-slate-200 rounded-3xl p-8">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="font-serif text-lg font-bold text-slate-800">No matching articles found</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Try searching with different terms like &ldquo;Saturn&rdquo;, &ldquo;Horoscope&rdquo;, &ldquo;Love&rdquo;, or &ldquo;Kundli&rdquo;.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-slate-200 hover:border-amber-400 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Article Thumbnail */}
                  <div className="relative h-36 sm:h-40 overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/95 text-slate-900 border border-slate-200 backdrop-blur-sm shadow-sm">
                      {post.category}
                    </span>
                    <span className="absolute bottom-3 left-3 text-[10px] text-white/90 font-medium flex items-center gap-1 drop-shadow">
                      <Clock className="w-3 h-3 text-amber-400" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Text Content */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-3 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1 font-semibold text-slate-600">
                        <User className="w-3 h-3 text-amber-600" />
                        {post.author}
                      </span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h4 className="font-serif text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Eye className="w-3 h-3 text-amber-600" />
                    {post.views}
                  </span>

                  <button
                    onClick={() => setActiveArticle(post)}
                    className="inline-flex items-center gap-1 text-xs text-amber-700 font-bold group-hover:text-amber-800 transition-colors cursor-pointer"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </article>
            ))}
          </div>
        )}

      </section>

      {/* 4. Astrologer Callout Banner */}
      <section className="bg-amber-50 border-t border-amber-200 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-amber-300 text-amber-800 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>Personalized Vedic Consultation</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900">
            Have questions about how these planetary transits affect your Janam Kundli?
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Connect with Vinod Kumar Joshi & our panel of verified Vedic Jyotishis right now. Your first introductory chat session is completely free.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/astrologers?type=chat"
              className="h-11 px-7 inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Start Free Chat with Astrologer</span>
            </Link>

            <Link
              href="/kundli"
              className="h-11 px-6 inline-flex items-center justify-center bg-white border border-slate-200 hover:border-amber-400 text-slate-800 font-bold rounded-xl text-xs shadow-sm transition-all"
            >
              <span>Get Free Janam Kundli Report</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Full Article Reading Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-2xl text-slate-900 overflow-y-auto max-h-[86vh] [scrollbar-width:thin] [scrollbar-color:#F59E0B_#F1F5F9]">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 pb-6 border-b border-slate-100">
              <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                {activeArticle.category}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                {activeArticle.title}
              </h2>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="font-bold text-slate-800">{activeArticle.author} ({activeArticle.authorRole})</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
                <span>•</span>
                <span>{activeArticle.views}</span>
              </div>
            </div>

            {/* Article Image (Compact Header Banner) */}
            <div className="my-4 rounded-2xl overflow-hidden h-44 sm:h-52 w-full">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Body Content */}
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              {activeArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Takeaways & Remedies Box */}
            <div className="my-6 p-5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2.5">
              <h4 className="font-serif text-sm font-bold text-amber-900 flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-600" />
                <span>Key Vedic Insights & Auspicious Guidance</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {activeArticle.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {activeArticle.suggestedMantra && (
                <div className="pt-2 border-t border-amber-200/60 mt-3">
                  <span className="text-[11px] font-bold text-amber-900 block">Prescribed Daily Mantra:</span>
                  <p className="text-xs font-bold text-amber-800 font-serif mt-0.5">
                    {activeArticle.suggestedMantra}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Bottom CTA */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-slate-900 block">Want a deeper analysis of your chart?</span>
                <span className="text-[11px] text-slate-500">First chat session is 100% free with verified astrologers.</span>
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setActiveArticle(null);
                    setIsBookingOpen(true);
                  }}
                  className="w-full sm:w-auto h-10 px-5 inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs shadow transition-all cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                  <span>Consult Now</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal
        astrologer={MAIN_ASTROLOGER}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultMode="chat"
      />

    </main>
  );
}