type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
};

export default function Logo({ className = "", showWordmark = true, wordmarkClassName = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="h-[26px] w-[26px] shrink-0"
        fill="none"
      >
        <rect x="11.5" y="6.5" width="21" height="35" rx="7" stroke="currentColor" strokeWidth="2" />
        <rect x="33.5" y="20" width="3.6" height="8" rx="1.4" fill="currentColor" />
        <path d="M22 24V13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 24l6.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="22" cy="24" r="1.5" fill="currentColor" />
      </svg>
      {showWordmark ? (
        <span
          className={`text-[13px] font-medium uppercase tracking-[0.44em] leading-none ${wordmarkClassName}`}
        >
          CADRAN
        </span>
      ) : null}
    </span>
  );
}
