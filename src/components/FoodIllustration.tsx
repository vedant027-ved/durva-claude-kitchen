import type { FoodArtKey } from '../data/menuData';

interface FoodIllustrationProps {
  art: FoodArtKey;
  color?: string;
  className?: string;
}

function Plate() {
  return (
    <>
      <ellipse
        cx="50"
        cy="66"
        rx="36"
        ry="22"
        fill="#fdfaf6"
        stroke="#e5dbcd"
        strokeWidth="1.5"
      />
      <ellipse cx="50" cy="66" rx="26" ry="15" fill="#f4ece0" />
    </>
  );
}

function Steam({ cx }: { cx: number }) {
  return (
    <path
      d={`M${cx} 34c0-5 4-6 4-11M${cx + 8} 36c0-5 4-6 4-11`}
      fill="none"
      stroke="#cbbba6"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  );
}

export function FoodIllustration({
  art,
  color = '#d95d39',
  className = 'w-28 h-28',
}: FoodIllustrationProps) {
  switch (art) {
    case 'thali':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <circle
            cx="50"
            cy="30"
            r="15"
            fill="#fdfaf6"
            stroke="#e5dbcd"
            strokeWidth="1.5"
          />
          <circle cx="42" cy="28" r="7" fill="#f0b93a" />
          <circle cx="58" cy="26" r="6" fill="#7fae4c" />
          <circle cx="40" cy="66" r="7" fill="#d95d39" />
          <circle cx="58" cy="62" r="6.5" fill="#8ecae6" />
          <circle cx="48" cy="76" r="7" fill="#f0b93a" />
          <circle cx="63" cy="74" r="6" fill="#9c6644" />
        </svg>
      );
    case 'dosa':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <path
            d="M28 66 L72 66 L50 30 Z"
            fill="#f2c14e"
            stroke="#d9a21e"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M34 63 L66 63 L50 36 Z" fill="#fbe6b5" />
          <circle cx="50" cy="59" r="4" fill="#c98f2c" />
          <circle cx="44" cy="62" r="3" fill="#a5bf5c" />
        </svg>
      );
    case 'pav':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <ellipse cx="38" cy="58" rx="14" ry="10" fill={color || '#e8b567'} />
          <ellipse cx="62" cy="58" rx="14" ry="10" fill={color || '#e8b567'} />
          <ellipse cx="38" cy="55" rx="14" ry="8" fill="#f7d08a" opacity="0.8" />
          <ellipse cx="62" cy="55" rx="14" ry="8" fill="#f7d08a" opacity="0.8" />
        </svg>
      );
    case 'vada':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <circle
            cx="40"
            cy="58"
            r="13"
            fill="#c98f2c"
            stroke="#a5701d"
            strokeWidth="2"
          />
          <circle
            cx="62"
            cy="58"
            r="13"
            fill="#c98f2c"
            stroke="#a5701d"
            strokeWidth="2"
          />
          <circle cx="40" cy="58" r="5" fill="#e8b45a" />
          <circle cx="62" cy="58" r="5" fill="#e8b45a" />
        </svg>
      );
    case 'wrap':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <g transform="rotate(-18 50 55)">
            <rect
              x="24"
              y="44"
              width="52"
              height="20"
              rx="10"
              fill="#f2d3a0"
              stroke="#d9b26e"
              strokeWidth="2"
            />
            <rect x="30" y="47" width="40" height="14" rx="7" fill="#b8563c" />
            <path
              d="M38 47l-4 14M48 47l-4 14M58 47l-4 14"
              stroke="#e8c58c"
              strokeWidth="2"
            />
          </g>
        </svg>
      );
    case 'cup':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Steam cx={38} />
          <path
            d="M28 48h40v14a20 14 0 0 1-40 0z"
            fill="#fdfaf6"
            stroke="#e5dbcd"
            strokeWidth="2"
          />
          <path
            d="M32 48h32v13a16 11 0 0 1-32 0z"
            fill={color || '#6f4a2a'}
          />
          <path
            d="M68 52h8a7 7 0 0 1 0 14h-9"
            fill="none"
            stroke="#e5dbcd"
            strokeWidth="2.5"
          />
          <rect x="24" y="72" width="48" height="5" rx="2.5" fill="#e5dbcd" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <path
            d="M30 74V50a20 20 0 0 1 40 0v24z"
            fill={color || '#e8c48f'}
          />
          <path
            d="M30 58c8-6 32-6 40 0"
            stroke="#ffffff"
            strokeWidth="5"
            fill="none"
            opacity="0.75"
          />
          <circle cx="50" cy="30" r="3.5" fill="#e0503a" />
        </svg>
      );
    case 'croissant':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <path
            d="M26 66c-8-18 4-34 24-34s32 16 24 34c-6-10-14-14-24-14s-18 4-24 14z"
            fill="#e3a44f"
            stroke="#c2822f"
            strokeWidth="2"
          />
          <path
            d="M36 62c-3-9 2-16 14-16s17 7 14 16c-4-6-8-8-14-8s-10 2-14 8z"
            fill="#f2c88b"
          />
        </svg>
      );
    case 'naan':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <ellipse
            cx="50"
            cy="56"
            rx="30"
            ry="18"
            fill="#f0d5a8"
            stroke="#d4ac62"
            strokeWidth="2"
          />
          <circle cx="42" cy="52" r="2.5" fill="#c79a4e" />
          <circle cx="56" cy="58" r="2.5" fill="#c79a4e" />
          <circle cx="50" cy="48" r="2" fill="#c79a4e" />
          <circle cx="60" cy="50" r="2" fill="#c79a4e" />
        </svg>
      );
    case 'paneer':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Plate />
          <rect
            x="26"
            y="40"
            width="48"
            height="34"
            rx="6"
            fill="#f7e7c8"
            stroke="#e0c390"
            strokeWidth="2"
          />
          <rect x="32" y="46" width="36" height="10" rx="3" fill="#e6a23c" />
          <rect x="32" y="60" width="36" height="8" rx="3" fill="#c9772e" />
        </svg>
      );
    case 'khichdi':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Steam cx={34} />
          <path
            d="M22 50h56c0 17-12 28-28 28S22 67 22 50z"
            fill="#f2e3c0"
            stroke="#dcc995"
            strokeWidth="2"
          />
          <circle cx="38" cy="58" r="3" fill="#fff" />
          <circle cx="50" cy="62" r="3" fill="#fff" />
          <circle cx="60" cy="57" r="3" fill="#fff" />
          <circle cx="45" cy="68" r="2.5" fill="#b98c4a" />
          <circle cx="56" cy="66" r="2.5" fill="#b98c4a" />
        </svg>
      );
    case 'chai':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Steam cx={40} />
          <path
            d="M30 44h36v14a18 12 0 0 1-36 0z"
            fill="#fdfaf6"
            stroke="#e5dbcd"
            strokeWidth="2"
          />
          <path d="M33 44h30v13a15 10 0 0 1-30 0z" fill="#c98a4b" />
          <path
            d="M66 48h7a6 6 0 0 1 0 12h-8"
            fill="none"
            stroke="#e5dbcd"
            strokeWidth="2.5"
          />
        </svg>
      );
    case 'bowl':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <Steam cx={36} />
          <path
            d="M18 52h64c0 19-14 30-32 30S18 71 18 52z"
            fill={color || '#d95d39'}
          />
          <ellipse cx="50" cy="52" rx="32" ry="9" fill="#e58a5a" opacity="0.55" />
          <circle cx="38" cy="50" r="4" fill="#fdfaf6" opacity="0.85" />
          <circle cx="56" cy="54" r="3.5" fill="#fdfaf6" opacity="0.85" />
          <path d="M24 60h58" stroke="#00000022" strokeWidth="2" />
          <path
            d="M30 30c0-5 3-6 3-11"
            stroke="#cbbba6"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
