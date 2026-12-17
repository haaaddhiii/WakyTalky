export default function Logo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect width="44" height="44" rx="13" fill="#3463f0" />
      <path d="M27 13V7" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="13" y="12" width="18" height="25" rx="5.5" fill="#fff" />
      <rect x="17" y="16.5" width="10" height="6" rx="2" fill="#3463f0" />
      <path d="M17.5 28h9M17.5 32h9" stroke="#3463f0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
