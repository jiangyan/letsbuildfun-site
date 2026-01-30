export default function Logo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      {/* Abstract "LB" monogram with rounded shapes */}
      <rect x="6" y="6" width="10" height="28" rx="5" fill="var(--theme-accent)" />
      <rect x="6" y="24" width="18" height="10" rx="5" fill="var(--theme-accent)" fillOpacity="0.7" />
      <circle cx="30" cy="12" r="6" fill="var(--theme-accent)" fillOpacity="0.85" />
      <circle cx="30" cy="26" r="6" fill="var(--theme-accent)" fillOpacity="0.55" />
    </svg>
  )
}
