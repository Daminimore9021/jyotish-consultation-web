import PageHero from "@/components/layout/PageHero";

export default function faqPage() {
  return (
    <main className="flex-1 min-h-[60vh]">
      <PageHero 
        title="Faq" 
        subtitle="Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet."
      />
      <div className="container mx-auto px-6 py-24 text-center">
        <p className="text-text-secondary text-sm font-light">Content for Faq coming soon...</p>
      </div>
    </main>
  );
}
