import type { SignatureLayerRole } from '../data/signatureAnimation';

interface BurgerLayerArtProps {
  role: SignatureLayerRole;
}

/**
 * Studio-shaded, three-quarter perspective vector prototype layers.
 * Provides true transparency and exact perspective alignment across all 7 layers
 * until photographed transparent PNG/WebP layers are supplied.
 */
export function BurgerLayerArt({ role }: BurgerLayerArtProps) {
  switch (role) {
    case 'top-bun':
      return (
        <svg viewBox="0 0 400 135" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="topBunGrad" cx="42%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#F5C56B" />
              <stop offset="48%" stopColor="#D98B2B" />
              <stop offset="88%" stopColor="#8C4B12" />
              <stop offset="100%" stopColor="#5C2E09" />
            </radialGradient>
            <linearGradient id="bunRim" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE1A3" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#5C2E09" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Dome */}
          <path
            d="M36 96 C36 32, 110 10, 200 10 C290 10, 364 32, 364 96 C364 114, 300 122, 200 122 C100 122, 36 114, 36 96 Z"
            fill="url(#topBunGrad)"
          />
          {/* Specular studio highlight */}
          <ellipse cx="165" cy="42" rx="88" ry="20" fill="url(#bunRim)" />
          {/* Toasted bottom edge */}
          <path
            d="M42 100 C95 118, 305 118, 358 100 C354 113, 295 122, 200 122 C105 122, 46 113, 42 100 Z"
            fill="#F4D398"
            opacity="0.4"
          />
          {/* Sesame seeds */}
          {[
            [120, 42, -18],
            [158, 28, 12],
            [202, 24, -8],
            [248, 30, 20],
            [284, 46, -15],
            [95, 64, 24],
            [140, 56, -12],
            [185, 48, 16],
            [230, 52, -22],
            [274, 64, 14],
            [312, 72, -10],
            [162, 74, 8],
            [218, 72, -14],
          ].map(([cx, cy, rot], idx) => (
            <ellipse
              key={idx}
              cx={cx}
              cy={cy}
              rx="6.5"
              ry="3.1"
              transform={`rotate(${rot} ${cx} ${cy})`}
              fill="#FAF0D7"
              opacity="0.92"
            />
          ))}
        </svg>
      );

    case 'sauce':
      return (
        <svg viewBox="0 0 400 72" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="sauceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5B44D" />
              <stop offset="55%" stopColor="#E18824" />
              <stop offset="100%" stopColor="#B85D12" />
            </linearGradient>
          </defs>
          <path
            d="M58 26 C110 12, 290 12, 342 26 C355 30, 352 44, 326 42 C306 40, 298 58, 282 54 C266 50, 252 38, 224 44 C198 49, 184 62, 166 56 C148 50, 134 38, 108 44 C84 50, 68 48, 56 38 C46 31, 48 29, 58 26 Z"
            fill="url(#sauceGrad)"
          />
          <path
            d="M84 26 C135 18, 265 18, 316 26"
            stroke="#FFE5B4"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.5"
          />
        </svg>
      );

    case 'lettuce':
      return (
        <svg viewBox="0 0 400 84" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="lettuceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7DC242" />
              <stop offset="55%" stopColor="#4A8C2A" />
              <stop offset="100%" stopColor="#265416" />
            </linearGradient>
          </defs>
          <path
            d="M28 44 C24 28, 52 16, 80 24 C98 10, 136 12, 156 22 C180 8, 222 8, 246 22 C270 12, 306 12, 326 26 C354 18, 376 30, 372 46 C366 62, 338 66, 312 58 C286 70, 250 66, 228 56 C204 70, 168 68, 146 56 C122 68, 88 66, 66 56 C44 64, 30 56, 28 44 Z"
            fill="url(#lettuceGrad)"
          />
          <path
            d="M46 40 C76 28, 112 44, 146 34 C178 24, 214 42, 250 32 C284 22, 318 42, 354 38"
            stroke="#AEE46F"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />
        </svg>
      );

    case 'tomato':
      return (
        <svg viewBox="0 0 400 72" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="tomatoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E64A33" />
              <stop offset="60%" stopColor="#B8291A" />
              <stop offset="100%" stopColor="#7A160C" />
            </linearGradient>
          </defs>
          {/* Left slice */}
          <ellipse cx="136" cy="38" rx="92" ry="20" fill="url(#tomatoGrad)" />
          <ellipse cx="136" cy="33" rx="84" ry="14" fill="#F06449" opacity="0.45" />
          {/* Right slice */}
          <ellipse cx="264" cy="40" rx="92" ry="20" fill="url(#tomatoGrad)" />
          <ellipse cx="264" cy="35" rx="84" ry="14" fill="#F06449" opacity="0.45" />
          {/* Gloss */}
          <ellipse cx="110" cy="30" rx="28" ry="4" fill="#FFD1C7" opacity="0.45" />
          <ellipse cx="242" cy="32" rx="28" ry="4" fill="#FFD1C7" opacity="0.45" />
        </svg>
      );

    case 'cheese':
      return (
        <svg viewBox="0 0 400 78" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD24C" />
              <stop offset="55%" stopColor="#F2A922" />
              <stop offset="100%" stopColor="#C97B10" />
            </linearGradient>
          </defs>
          <path
            d="M42 22 L358 22 C366 22, 370 30, 360 36 L316 42 L288 66 C282 71, 272 70, 268 62 L254 40 L184 42 L152 68 C146 73, 136 72, 132 64 L118 40 L40 36 C30 34, 32 22, 42 22 Z"
            fill="url(#cheeseGrad)"
          />
          <path
            d="M52 26 L346 26"
            stroke="#FFF0B8"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      );

    case 'patty':
      return (
        <svg viewBox="0 0 400 92" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="pattyGrad" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#D68638" />
              <stop offset="55%" stopColor="#9E521C" />
              <stop offset="100%" stopColor="#5C2A0B" />
            </radialGradient>
          </defs>
          {/* Crispy irregular chicken fillet silhouette */}
          <path
            d="M36 46 C32 26, 76 16, 132 18 C176 14, 232 14, 278 18 C332 18, 368 30, 364 48 C362 66, 326 76, 272 74 C228 78, 174 78, 128 74 C74 76, 38 64, 36 46 Z"
            fill="url(#pattyGrad)"
          />
          {/* Crispy crust highlights */}
          <ellipse cx="140" cy="36" rx="44" ry="8" fill="#F0B162" opacity="0.35" />
          <ellipse cx="255" cy="40" rx="52" ry="9" fill="#F0B162" opacity="0.3" />
          <ellipse cx="195" cy="54" rx="68" ry="8" fill="#3B1805" opacity="0.35" />
        </svg>
      );

    case 'bottom-bun':
      return (
        <svg viewBox="0 0 400 88" className="w-full h-auto overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="bottomBunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F0C782" />
              <stop offset="35%" stopColor="#D18329" />
              <stop offset="100%" stopColor="#7C410F" />
            </linearGradient>
          </defs>
          {/* Toasted top surface */}
          <ellipse cx="200" cy="24" rx="154" ry="16" fill="#F5D79D" />
          {/* Base body */}
          <path
            d="M46 24 L354 24 L348 56 C344 72, 285 78, 200 78 C115 78, 56 72, 52 56 Z"
            fill="url(#bottomBunGrad)"
          />
          <ellipse cx="200" cy="24" rx="134" ry="10" fill="#B86B1E" opacity="0.35" />
        </svg>
      );
  }
}
