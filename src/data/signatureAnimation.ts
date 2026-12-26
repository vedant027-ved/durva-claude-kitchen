export type SignatureLayerRole =
  | 'top-bun'
  | 'sauce'
  | 'lettuce'
  | 'tomato'
  | 'cheese'
  | 'patty'
  | 'bottom-bun';

export interface SignatureLayer {
  id: string;
  role: SignatureLayerRole;
  label: string;
  /** Optional transparent PNG/WebP path; when omitted, renders the aligned vector-studio prototype layer */
  src?: string | null;
  alt: string;
  /** Vertical offset in px at 0% scroll (separated state) */
  initialY: number;
  /** Vertical offset in px at 100% scroll (assembled state) */
  assembledY: number;
  /** Optional scale at start */
  initialScale?: number;
  /** Optional scale when assembled */
  assembledScale?: number;
  /** Stacking order (higher renders in front) */
  zIndex: number;
}

export interface SignatureAnimationConfig {
  enabled: boolean;
  type: 'burger-assembly';
  mode: 'vector-prototype' | 'image-layers';
  title: string;
  layers: SignatureLayer[];
  background: string;
}

/**
 * SIGNATURE SCROLL ANIMATION CONFIGURATION
 * ----------------------------------------
 * Uses aligned multi-layer studio-shaded vector prototype (`mode: 'vector-prototype'`)
 * for the demo so all 7 layers have true transparency and exact perspective alignment.
 * To upgrade to photographed assets later, add transparent PNG/WebP `src` paths
 * and set `mode: 'image-layers'`.
 */
export const signatureAnimation: SignatureAnimationConfig = {
  enabled: true,
  type: 'burger-assembly',
  mode: 'vector-prototype',
  title: 'Built Layer by Layer',
  background: '#102A20',
  layers: [
    {
      id: 'top-bun',
      role: 'top-bun',
      label: 'Toasted Sesame Bun',
      alt: 'Toasted sesame top bun',
      initialY: -195,
      assembledY: -62,
      initialScale: 0.94,
      assembledScale: 1,
      zIndex: 70,
    },
    {
      id: 'sauce',
      role: 'sauce',
      label: 'Signature Sauce',
      alt: 'Signature sauce layer',
      initialY: -130,
      assembledY: -38,
      initialScale: 0.92,
      assembledScale: 1,
      zIndex: 60,
    },
    {
      id: 'lettuce',
      role: 'lettuce',
      label: 'Crisp Lettuce',
      alt: 'Fresh crisp lettuce',
      initialY: -65,
      assembledY: -22,
      initialScale: 0.95,
      assembledScale: 1,
      zIndex: 50,
    },
    {
      id: 'tomato',
      role: 'tomato',
      label: 'Vine Tomatoes',
      alt: 'Fresh tomato slices',
      initialY: 0,
      assembledY: -6,
      initialScale: 0.94,
      assembledScale: 1,
      zIndex: 40,
    },
    {
      id: 'cheese',
      role: 'cheese',
      label: 'Melted Cheddar',
      alt: 'Melted cheddar cheese',
      initialY: 65,
      assembledY: 12,
      initialScale: 0.96,
      assembledScale: 1,
      zIndex: 30,
    },
    {
      id: 'patty',
      role: 'patty',
      label: 'Crispy Chicken Patty',
      alt: 'Crispy golden chicken patty',
      initialY: 130,
      assembledY: 32,
      initialScale: 0.95,
      assembledScale: 1,
      zIndex: 20,
    },
    {
      id: 'bottom-bun',
      role: 'bottom-bun',
      label: 'Toasted Base Bun',
      alt: 'Toasted bottom bun',
      initialY: 195,
      assembledY: 62,
      initialScale: 0.94,
      assembledScale: 1,
      zIndex: 10,
    },
  ],
};
