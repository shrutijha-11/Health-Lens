export function BrandLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18 32C18 32 6 24.5 6 13.5C6 8.5 10 5 15 5C17.2 5 18.8 6.4 18.8 6.4C18.8 6.4 20.5 4 24 4C28.5 4 31 7.8 31 12.5C31 23.5 18 32 18 32Z"
        fill="#22C55E"
      />
      <path
        d="M18 31C18 31 9 23.5 9 14.5C9 10.6 11.8 8 15.2 8C17.6 8 18.9 10.4 18.9 10.4V31H18Z"
        fill="#16A34A"
      />
      <path
        d="M18.5 11.5C21.5 9.5 25.5 10.2 27.5 13.2"
        stroke="#DCFCE7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M18.5 12V28" stroke="#DCFCE7" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Icon({ name, size = 18, color = "currentColor" }) {
  switch (name) {
    case "search":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "arrow":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "chevron":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case "play":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <circle cx="12" cy="12" r="9.5" fill="#0f172a" stroke="#0f172a" />
          <polygon points="10,8.5 16,12 10,15.5" fill="#ffffff" stroke="none" />
        </svg>
      );
    case "cap":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12.5V17c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" />
        </svg>
      );
    case "leaf":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "users":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "flame":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#f97316">
          <path d="M12.5 2C12.5 2 17 6.2 17 11.2c0 1.3-.4 2.4-1 3.3 1.2-.8 2-2.2 2-3.8 0 0 2.5 2.2 2.5 5.3A8.5 8.5 0 0 1 12 22a8.5 8.5 0 0 1-8.5-8.5c0-4.4 3.5-8.2 9-11.5Z" />
        </svg>
      );
    case "heart":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
          <path d="M12 20.5s-7.5-4.8-9.5-9.2C.9 7.8 3.2 4.5 6.7 4.5c2 0 3.7 1 5.3 2.8 1.6-1.8 3.3-2.8 5.3-2.8 3.5 0 5.8 3.3 4.2 6.8-2 4.4-9.5 9.2-9.5 9.2Z" />
        </svg>
      );
    case "drop":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#0ea5e9">
          <path d="M12 2.5S5.5 10.2 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 10.2 12 2.5 12 2.5Z" />
        </svg>
      );
    case "chart":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round">
          <path d="M6 19v-5" />
          <path d="M12 19V9" />
          <path d="M18 19V5" />
        </svg>
      );
    case "utensils":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case "user":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
        </svg>
      );
    case "target":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
        </svg>
      );
    case "list":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 9h8M8 13h8M8 17h5" />
        </svg>
      );
    default:
      return null;
  }
}
