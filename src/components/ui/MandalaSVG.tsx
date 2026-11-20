export const MandalaSVG = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="250" cy="250" r="240" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity="0.2" />
    <circle cx="250" cy="250" r="200" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <circle cx="250" cy="250" r="160" stroke="currentColor" strokeWidth="1" strokeDasharray="12 12" opacity="0.4" />
    
    <path d="M 250 50 L 250 450 M 50 250 L 450 250 M 108 108 L 392 392 M 108 392 L 392 108" stroke="currentColor" strokeWidth="1" opacity="0.2" />
    
    <path d="M 250 80 Q 280 200 420 250 Q 280 300 250 420 Q 220 300 80 250 Q 220 200 250 80 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3" />
    <path d="M 250 120 L 330 250 L 250 380 L 170 250 Z" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    
    <circle cx="250" cy="250" r="80" stroke="currentColor" strokeWidth="1" opacity="0.6" fill="none" />
    <circle cx="250" cy="250" r="40" stroke="currentColor" strokeWidth="1" opacity="0.8" fill="none" />
    
    {[...Array(12)].map((_, i) => (
      <circle 
        key={i}
        cx={Number((250 + Math.cos(i * 30 * Math.PI / 180) * 200).toFixed(3))} 
        cy={Number((250 + Math.sin(i * 30 * Math.PI / 180) * 200).toFixed(3))} 
        r="4" 
        fill="currentColor" 
        opacity="0.5" 
      />
    ))}
  </svg>
);
