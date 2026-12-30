interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-[#101B35] whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#101B35" />
        <path
          d="M15.6 8.4a5 5 0 1 0 0 7.2"
          stroke="#42BC24"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect x="13" y="10.8" width="5.2" height="2.4" rx="1.2" fill="#FFFFFF" />
      </svg>
      <span>
        Co<span className="text-[#247812]">Craf</span>
      </span>
    </span>
  );
}
