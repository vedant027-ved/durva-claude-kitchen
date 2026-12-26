# Asset Manifest — Durva Claude Kitchen

## Temporary Demo Assets Currently Installed
- `public/images/hero/hero-burger.jpg` — AI-generated studio hero burger photograph (temporary demo asset; replace with final brand shoot).
- `public/images/menu/classic-chicken.jpg` — AI-generated Classic Chicken Burger studio photo (temporary demo asset).
- `public/images/menu/double-cheese.jpg` — AI-generated Double Cheese Burger studio photo (temporary demo asset).
- `public/images/menu/peri-peri-fries.jpg` — AI-generated Peri Peri Fries studio photo (temporary demo asset).
- `public/images/menu/chicken-wings.jpg` — AI-generated Spicy Chicken Wings studio photo (temporary demo asset).
- `public/images/menu/chocolate-shake.jpg` — AI-generated Chocolate Shake studio photo (temporary demo asset).

## Remaining Assets to Supply
1. **Crispy Paneer Burger** (`public/images/menu/crispy-paneer.jpg` or `.webp`):
   - Not generated due to image-generation quota limit; card currently displays an editorial dark-emerald fallback stage (`image: null`).
2. **Brand Logo** (`public/images/brand/`):
   - Optional SVG or transparent PNG/WebP wordmark (`brandContent.logo`).
3. **Signature Burger Assembly Photographed Layers** (`public/images/signature/layers/`):
   - Currently using an aligned 7-layer studio-shaded vector prototype (`BurgerLayerArt.tsx`, `mode: 'vector-prototype'`) for true transparency and perspective alignment.
   - To upgrade to real photography, supply aligned transparent `.png` or `.webp` layers (`top-bun`, `sauce`, `lettuce`, `tomato`, `cheese`, `patty`, `bottom-bun`) and set `mode: 'image-layers'` in `src/data/signatureAnimation.ts`.
