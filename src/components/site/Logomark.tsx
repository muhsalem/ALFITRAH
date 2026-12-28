/** Al-Fitrah light-compass mark, matching the browser and home-screen icons. */
export function Logomark({
  className = "w-8 h-8",
  title = "الفطرة — Al-Fitrah",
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
      fill="none"
    >
      <rect width="64" height="64" rx="16" fill="var(--brand-navy)" />
      <path d="M32 8C37.5 16.5 39 22 32 27C25 22 26.5 16.5 32 8Z" fill="var(--brand-turquoise)" />
      <path d="M32 56C26.5 47.5 25 42 32 37C39 42 37.5 47.5 32 56Z" fill="var(--brand-turquoise)" />
      <path d="M8 32C16.5 26.5 22 25 27 32C22 39 16.5 37.5 8 32Z" fill="var(--brand-turquoise)" />
      <path d="M56 32C47.5 37.5 42 39 37 32C42 25 47.5 26.5 56 32Z" fill="var(--brand-turquoise)" />
      <path d="M32 22L36.5 27.5L42 32L36.5 36.5L32 42L27.5 36.5L22 32L27.5 27.5L32 22Z" fill="#FFFFFF" />
    </svg>
  );
}
