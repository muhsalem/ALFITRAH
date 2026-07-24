/**
 * Al-Bayyinah signature logomark.
 * Eight-point Islamic star (Rub el Hizb ٨) enclosing the Arabic letter ب —
 * echoing the domes of Samarkand while remaining unmistakably ours.
 */
export function Logomark({
  className = "w-8 h-8",
  title = "Al-Bayyinah",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bay-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.78 0.13 195)" />
          <stop offset="100%" stopColor="oklch(0.55 0.14 205)" />
        </linearGradient>
      </defs>
      {/* Rub el Hizb — two overlapping squares rotated 45° */}
      <g fill="url(#bay-gold)">
        <rect x="12" y="12" width="40" height="40" rx="3" />
        <rect
          x="12"
          y="12"
          width="40"
          height="40"
          rx="3"
          transform="rotate(45 32 32)"
        />
      </g>
      {/* Inner disc */}
      <circle cx="32" cy="32" r="14" fill="oklch(0.14 0.04 220)" />
      <circle
        cx="32"
        cy="32"
        r="14"
        fill="none"
        stroke="url(#bay-gold)"
        strokeWidth="1.2"
      />
      {/* Arabic ب (Ba) — the first letter of البيّنة */}
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="Amiri, 'Noto Naskh Arabic', serif"
        fontSize="22"
        fontWeight="700"
        fill="url(#bay-gold)"
      >
        ب
      </text>
    </svg>
  );
}
