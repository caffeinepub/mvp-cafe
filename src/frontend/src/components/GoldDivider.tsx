import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function GoldDivider() {
  const { ref, className } = useScrollAnimation(0.3);
  return (
    <div
      ref={ref}
      className={`${className} flex items-center justify-center py-8`}
    >
      <div className="relative h-[2px] w-full max-w-md overflow-hidden bg-cafe-border">
        <div className="absolute top-0 left-0 h-full bg-gold animate-draw-line" />
      </div>
      <div className="mx-4 flex-shrink-0">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="#D4AF37"
          aria-hidden="true"
          role="presentation"
        >
          <circle cx="12" cy="12" r="3" />
          <circle
            cx="12"
            cy="12"
            r="6"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1"
          />
        </svg>
      </div>
      <div className="relative h-[2px] w-full max-w-md overflow-hidden bg-cafe-border">
        <div className="absolute top-0 left-0 h-full bg-gold animate-draw-line" />
      </div>
    </div>
  );
}
