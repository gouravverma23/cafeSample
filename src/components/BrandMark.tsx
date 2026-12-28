/**
 * Original minimal geometric café emblem (morning sun arch over a minimalist cup & saucer).
 * Distinct from any third-party botanical logo mark.
 */
export function BrandMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle morning arch */}
      <path
        d="M5 13.5A9 9 0 0 1 23 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Rising steam curves */}
      <path
        d="M11.5 11.5C11.5 10 12.6 9.5 12.6 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16 11.5C16 10 17.1 9.5 17.1 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Minimalist cup */}
      <path
        d="M8 14.5H19V17.5C19 20.5376 16.5376 23 13.5 23C10.4624 23 8 20.5376 8 17.5V14.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Cup handle */}
      <path
        d="M19 15.8H20.8C21.8 15.8 22.6 16.6 22.6 17.6C22.6 18.6 21.8 19.4 20.8 19.4H19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <path
        d="M6.5 24.5H20.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
