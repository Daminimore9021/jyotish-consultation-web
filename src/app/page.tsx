import Hero from "@/components/sections/Hero";
import KundliBanner from "@/components/sections/KundliBanner";
import AstrologerShowcase from "@/components/sections/AstrologerShowcase";
import MoonPhases from "@/components/sections/MoonPhases";
import InfoCards from "@/components/sections/InfoCards";
import ZodiacFan from "@/components/sections/ZodiacFan";
import Testimonials from "@/components/sections/Testimonials";
import Subscribe from "@/components/sections/Subscribe";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <KundliBanner />
      <AstrologerShowcase />
      <MoonPhases />
      <InfoCards />
      <ZodiacFan />
      <Testimonials />
      <Subscribe />
    </main>
  );
}
