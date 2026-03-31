export default function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[9999] bg-espresso flex flex-col items-center justify-center transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          role="presentation"
        >
          <path
            d="M28 18 Q30 10 28 4"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-steam"
            style={{ animationDelay: "0s" }}
          />
          <path
            d="M40 16 Q42 8 40 2"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-steam"
            style={{ animationDelay: "0.3s" }}
          />
          <path
            d="M52 18 Q54 10 52 4"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-steam"
            style={{ animationDelay: "0.6s" }}
          />
          <path
            d="M18 28 L22 68 Q22 72 26 72 L54 72 Q58 72 58 68 L62 28 Z"
            fill="#C8A882"
          />
          <path
            d="M62 36 Q74 36 74 48 Q74 60 62 60"
            stroke="#C8A882"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse
            cx="40"
            cy="74"
            rx="26"
            ry="4"
            fill="#C8A882"
            opacity="0.6"
          />
          <path
            d="M21 34 L59 34"
            stroke="#2C1810"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-script text-2xl text-gold">MVP Cafe</p>
        <p className="font-sans text-sm text-beige opacity-60">
          Your Perfect Coffee Moment
        </p>
      </div>
    </div>
  );
}
