export function BrandLogo({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#141414" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#3B82F6"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      <path
        d="M41.5 21.5C41.5 18.7386 37.9183 16.5 32.5 16.5C26.701 16.5 22.5 19.3 22.5 23.4C22.5 27.9 27.2 29.5 32.8 30.8C38.6 32.1 42.5 33.9 42.5 39.2C42.5 44.1 37.9 47.5 31.5 47.5C25.5 47.5 21.5 44.7 21.5 41.2"
        stroke="#F8FAFC"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="43.5" cy="44.5" r="4" fill="#3B82F6" />
    </svg>
  )
}
