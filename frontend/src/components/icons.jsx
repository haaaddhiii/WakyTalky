const Icon = ({ size = 18, weight = 2.2, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const SearchIcon = (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Icon>;
export const CloseIcon = (p) => <Icon {...p}><path d="M5 5l14 14M19 5L5 19" /></Icon>;
export const BackIcon = (p) => <Icon {...p}><path d="M15 5l-7 7 7 7" /></Icon>;
export const LockIcon = (p) => <Icon {...p}><rect x="4" y="11" width="16" height="10" rx="3" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>;
export const SendIcon = (p) => <Icon {...p}><path d="M12 20V5M5.5 11.5L12 5l6.5 6.5" /></Icon>;
export const TrashIcon = (p) => <Icon {...p}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></Icon>;
export const CheckIcon = (p) => <Icon {...p}><path d="M4 12.5l5.5 5.5L20 7" /></Icon>;
export const MoonIcon = (p) => <Icon {...p}><path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.8 6.8 0 0 0 10 10z" /></Icon>;
export const SunIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5" /></Icon>;
export const SettingsIcon = (p) => <Icon {...p}><path d="M3 7h9M18 7h3M3 17h3M12 17h9" /><circle cx="15" cy="7" r="3" /><circle cx="9" cy="17" r="3" /></Icon>;
