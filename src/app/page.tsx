import Hero from "@/components/sections/Hero";
import AstrologerShowcase from "@/components/sections/AstrologerShowcase";
import InteractiveServicesAndCalculators from "@/components/sections/InteractiveServicesAndCalculators";
import ZodiacFan from "@/components/sections/ZodiacFan";
import AstrotalkAppSection from "@/components/sections/AstrotalkAppSection";
import Testimonials from "@/components/sections/Testimonials";
import BlogSection from "@/components/sections/BlogSection";
import WhyAstrotalkAndFAQs from "@/components/sections/WhyAstrotalkAndFAQs";

export default function Home() {
  return (
    <main className="flex-1">
      {/* 1. Hero with Live Counters, Bullets & Live Activity Ticker & 4 Quick Actions */}
      <Hero />

      {/* 2. Top Astrologers Live Showcase with 15 Category Filter */}
      <AstrologerShowcase />

      {/* 3. Our Services (12 Items) & Working Calculators (Love, Panchang, Tarot, Numerology) */}
      <InteractiveServicesAndCalculators />

      {/* 4. Your Daily Horoscope Reading (Raashi Selector: Today, Tomorrow, Week, Month) */}
      <ZodiacFan />

      {/* 5. Astrotalk App Promotion with Interactive Live Chat Phone Mockup */}
      <AstrotalkAppSection />

      {/* 6. Real People. Real Reviews (19L+ Verified Reviews) */}
      <Testimonials />

      {/* 7. Read from Our Blog */}
      <BlogSection />

      {/* 8. Why Do You Need Astrology? & Expandable First-Time FAQs */}
      <WhyAstrotalkAndFAQs />
    </main>
  );
}
