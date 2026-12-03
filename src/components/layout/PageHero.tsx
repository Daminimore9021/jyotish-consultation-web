export default function PageHero({ title, subtitle }: { title: string, subtitle?: string }) {
  return (
    <section className="relative pt-24 pb-14 flex items-center justify-center text-center overflow-hidden bg-gradient-to-b from-amber-50/40 via-white to-slate-50 border-b border-slate-200">
      <div className="container mx-auto px-6 relative z-10">
        <h1 className="font-serif text-3xl md:text-5xl text-slate-900 font-bold mb-3 tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
