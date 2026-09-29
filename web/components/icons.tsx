type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LeafIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M5 19c8 0 14-6 14-14 0 0-14-2-14 10 0 1.5.3 2.8.8 4" />
      <path d="M5 19c0-4 2-8 6-10.5" />
    </svg>
  );
}

export function PinIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function GlobeIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.8 2.5 4.2 5.8 4.2 9s-1.4 6.5-4.2 9c-2.8-2.5-4.2-5.8-4.2-9s1.4-6.5 4.2-9Z" />
    </svg>
  );
}

export function BriefcaseIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <rect x="3" y="7.5" width="18" height="12" rx="1.5" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
      <path d="M3 12.5h18" />
    </svg>
  );
}

export function RecycleIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M6.53 6.72A7.6 7.6 0 0 1 17.47 6.72 M19.31 9.91A7.6 7.6 0 0 1 13.84 19.37 M10.16 19.37A7.6 7.6 0 0 1 4.69 9.91" />
      <polygon points="19.57,8.9 13.45,7.16 18.05,2.72" fill="currentColor" stroke="none" />
      <polygon points="10.9,20.1 15.47,15.67 17.02,21.88" fill="currentColor" stroke="none" />
      <polygon points="5.52,7 7.08,13.17 0.93,11.41" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BarChartIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="4" y="14" width="3" height="6" rx="1" fill="currentColor" />
      <rect x="8.5" y="10" width="3" height="10" rx="1" fill="currentColor" />
      <rect x="13" y="6" width="3" height="14" rx="1" fill="currentColor" />
      <rect x="17.5" y="2" width="3" height="18" rx="1" fill="currentColor" />
    </svg>
  );
}

export function UsersIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17.5" cy="9" r="2.3" />
      <path d="M15.5 14.2c2.6.3 4.5 2.5 4.5 5.3" />
    </svg>
  );
}

export function GridIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M15 5 8 12l7 7" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
