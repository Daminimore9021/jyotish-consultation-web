import { motion } from "framer-motion";

export default function PageHero({ title, subtitle }: { title: string, subtitle?: string }) {
  return (
    <section className="relative pt-32 pb-24 flex items-center justify-center text-center overflow-hidden border-b border-white/5">
      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h1 className="font-serif text-4xl md:text-5xl text-white mb-4 tracking-wider">{title}</h1>
        {subtitle && (
          <p className="text-xs text-text-secondary max-w-lg mx-auto font-light leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
