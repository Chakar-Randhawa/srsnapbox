export default function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} text-ink`} aria-hidden="true" fill="none">
      <path d="M4 11V6a2 2 0 0 1 2-2h5M21 4h5a2 2 0 0 1 2 2v5M28 21v5a2 2 0 0 1-2 2h-5M11 28H6a2 2 0 0 1-2-2v-5" stroke="rgb(var(--brand))" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="10.5" y="10" width="11" height="12" rx="2" fill="currentColor" />
      <circle cx="21.5" cy="10" r="3.2" fill="#FFC83D" stroke="rgb(var(--page))" strokeWidth="1.2" />
    </svg>
  );
}
