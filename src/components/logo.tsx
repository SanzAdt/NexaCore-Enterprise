type LogoProps = {
  variant?: "default" | "light" | "mark";
  className?: string;
};

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "#FFFFFF" : "#061426";
  const metaColor = isLight ? "#B9E8FF" : "#667085";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-label="NexaCore">
      <svg viewBox="0 0 92 92" className="h-10 w-10 shrink-0" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="nc-logo-gradient" x1="10" y1="14" x2="76" y2="78" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0066FF" />
            <stop offset="1" stopColor="#00B8FF" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="76" height="76" rx="20" fill={isLight ? "rgba(255,255,255,.08)" : "#061426"} />
        <path d="M24 62V30l44 32V30" fill="none" stroke="url(#nc-logo-gradient)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 24c8-10 44-10 52 0v22c0 16-12 28-26 34-14-6-26-18-26-34V24Z" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="2" />
        <circle cx="24" cy="30" r="4.5" fill="#00B8FF" />
        <circle cx="68" cy="62" r="4.5" fill="#00B8FF" />
        <circle cx="46" cy="46" r="5.5" fill="#FFFFFF" />
      </svg>
      {variant !== "mark" && (
        <span className="leading-none">
          <span className="block font-display text-xl font-extrabold tracking-tight" style={{ color: textColor }}>
            NexaCore
          </span>
          <span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[.18em] sm:block" style={{ color: metaColor }}>
            Digital Infrastructure
          </span>
        </span>
      )}
    </span>
  );
}
