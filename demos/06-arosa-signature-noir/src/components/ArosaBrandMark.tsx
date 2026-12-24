export function ArosaBrandMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 174 : 208}
        height={compact ? 42 : 48}
        viewBox="0 0 212 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Arosa Dental Clinic"
        className="shrink-0"
      >
        {/* Single subtle 4-point star emblem above crown */}
        <path
          d="M20 1.4L20.65 3.35L22.6 4L20.65 4.65L20 6.6L19.35 4.65L17.4 4L19.35 3.35L20 1.4Z"
          fill="#DFC184"
        />
        {/* Classical Tooth-Outline */}
        <path
          d="M20 5.5C16.2 5.5 14.3 7.2 11.4 7.2C7.6 7.2 5 10.7 5.4 16.3C5.9 23.3 8.9 28.3 10.6 35.9C11.4 39.4 12.6 41.5 14.1 41.5C15.9 41.5 16.7 36.6 18.2 32.8C18.9 31.1 21.1 31.1 21.8 32.8C23.3 36.6 24.1 41.5 25.9 41.5C27.4 41.5 28.6 39.4 29.4 35.9C31.1 28.3 34.1 23.3 34.6 16.3C35 10.7 32.4 7.2 28.6 7.2C25.7 7.2 23.8 5.5 20 5.5Z"
          stroke="#DFC184"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Refined Serif 'A' Monogram inside */}
        <path
          d="M15.4 27L20 15L24.6 27M17.1 23H22.9M13.8 27H17M23 27H26.2"
          stroke="#DFC184"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Wide-tracked serif AROSA */}
        <text
          x="48"
          y="25"
          fill="#F4EFE6"
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "23px",
            fontWeight: 500,
            letterSpacing: "0.24em",
          }}
        >
          AROSA
        </text>
        {/* Fine tapered brushed-champagne rule */}
        <path d="M48 30.5H158" stroke="#C4A05E" strokeWidth="0.7" strokeOpacity="0.65" />
        {/* Subtitle DENTAL CLINIC */}
        <text
          x="49"
          y="42"
          fill="#DFC184"
          style={{
            fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
            fontSize: "9.5px",
            fontWeight: 600,
            letterSpacing: "0.28em",
          }}
        >
          DENTAL CLINIC
        </text>
      </svg>
    </span>
  );
}

export function ArosaCrestSvg({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M40 10C32.4 10 28.6 13.4 22.8 13.4C15.2 13.4 10 20.4 10.8 31.6C11.8 45.6 17.8 55.6 21.2 70.8C22.8 77.8 25.2 82 28.2 82C31.8 82 33.4 72.2 36.4 64.6C37.8 61.2 42.2 61.2 43.6 64.6C46.6 72.2 48.2 82 51.8 82C54.8 82 57.2 77.8 58.8 70.8C62.2 55.6 68.2 45.6 69.2 31.6C70 20.4 64.8 13.4 57.2 13.4C51.4 13.4 47.6 10 40 10Z"
        stroke="#DFC184"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M30.8 51L40 27L49.2 51M34.2 43H45.8M27.6 51H34M46 51H52.4"
        stroke="#DFC184"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 2L41.1 5.3L44.4 6.4L41.1 7.5L40 10.8L38.9 7.5L35.6 6.4L38.9 5.3L40 2Z"
        fill="#DFC184"
      />
    </svg>
  );
}
