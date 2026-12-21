export function OpticalApertureLogo({
  className = "w-7 h-7",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  const outer = invert ? "#EEF3F6" : "#0F171E";
  const ring = invert ? "#F4A236" : "#0A565C";
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="3" stroke={outer} strokeWidth="2" />
      <circle cx="16" cy="16" r="6.5" stroke={ring} strokeWidth="2.2" />
      <path d="M16 6V9.5M16 22.5V26M6 16H9.5M22.5 16H26" stroke={outer} strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}
