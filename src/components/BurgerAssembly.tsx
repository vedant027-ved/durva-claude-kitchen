import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { signatureAnimation } from '../data/signatureAnimation';
import { BurgerLayerArt } from './BurgerLayerArt';

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature Scroll Animation Engine (GSAP + ScrollTrigger)
 * ---------------------------------------------------------
 * Pinned, scrub-controlled, reversible 7-layer burger assembly.
 * Supports aligned vector prototype layers and transparent PNG/WebP image layers.
 */
export function BurgerAssembly() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  const { enabled, layers, background, title, mode } = signatureAnimation;

  useEffect(() => {
    if (!enabled || layers.length === 0 || !sectionRef.current || !stageRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const ctx = gsap.context(() => {
        layers.forEach((layer) => {
          gsap.set(`[data-layer-id="${layer.id}"]`, {
            y: layer.assembledY,
            scale: layer.assembledScale ?? 1,
            opacity: 1,
          });
        });
      }, stageRef);
      setProgress(100);
      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      layers.forEach((layer) => {
        gsap.set(`[data-layer-id="${layer.id}"]`, {
          y: layer.initialY,
          scale: layer.initialScale ?? 0.94,
          opacity: 0.95,
          force3D: true,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(Math.round(self.progress * 100));
          },
        },
      });

      layers.forEach((layer, idx) => {
        tl.to(
          `[data-layer-id="${layer.id}"]`,
          {
            y: layer.assembledY,
            scale: layer.assembledScale ?? 1,
            opacity: 1,
            ease: 'power2.inOut',
            duration: 1,
          },
          idx * 0.04
        );
      });

      // Subtle studio glow emphasis once assembled
      tl.to(
        '.assembly-glow',
        {
          opacity: 0.9,
          scale: 1.08,
          duration: 0.6,
          ease: 'power2.out',
        },
        0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [enabled, layers]);

  if (!enabled || layers.length === 0) {
    return null;
  }

  return (
    <section
      id="burger-assembly"
      ref={sectionRef}
      style={{ backgroundColor: background }}
      className="relative min-h-[100svh] w-full overflow-hidden text-[#F8F5EE] flex flex-col justify-between py-16 sm:py-20 border-t border-[#F8F5EE]/10"
      aria-label={title}
    >
      <div className="container-editorial flex flex-col lg:grid lg:grid-cols-12 items-center gap-8 my-auto">
        {/* Left Editorial Column */}
        <div className="lg:col-span-4 text-center lg:text-left">
          <div className="inline-flex lg:flex items-center gap-3 mb-4">
            <span className="h-[1px] w-6 bg-[#E9A23B]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9A23B]">
              Signature Craft
            </span>
          </div>
          <h2 className="font-heading text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.02] tracking-tight text-[#F8F5EE]">
            {title}
          </h2>

          {/* Subtle progress indicator */}
          <div className="mt-8 hidden lg:block max-w-xs">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#87917A] mb-2">
              <span>Assembly</span>
              <span className="text-[#E9A23B] font-mono">{progress}%</span>
            </div>
            <div className="h-[2px] w-full bg-[#F8F5EE]/12 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#E9A23B] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-xs text-[#87917A]">
              Scroll to assemble · Reverse to inspect layers
            </p>
          </div>
        </div>

        {/* Center / Right Exploded Burger Stage */}
        <div className="lg:col-span-8 w-full flex items-center justify-center">
          <div
            ref={stageRef}
            className="relative h-[360px] w-full max-w-[360px] sm:h-[440px] sm:max-w-[420px] flex items-center justify-center"
          >
            {/* Studio rim glow */}
            <div
              className="assembly-glow pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-radial from-[#E9A23B]/20 via-[#173B2B]/40 to-transparent blur-2xl opacity-35"
              aria-hidden="true"
            />

            {layers.map((layer) => (
              <div
                key={layer.id}
                data-layer-id={layer.id}
                style={{ zIndex: layer.zIndex }}
                className="pointer-events-none absolute w-[72%] max-w-[330px] sm:max-w-[360px] will-change-transform select-none drop-shadow-[0_22px_28px_rgba(0,0,0,0.45)]"
              >
                {mode === 'image-layers' && layer.src ? (
                  <img
                    src={layer.src}
                    alt={layer.alt}
                    className="w-full h-auto object-contain"
                    loading="lazy"
                  />
                ) : (
                  <BurgerLayerArt role={layer.role} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile progress bar */}
      <div className="container-editorial lg:hidden flex items-center justify-between gap-4 pt-2">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#87917A]">
          Scroll to assemble
        </span>
        <span className="text-xs font-mono text-[#E9A23B]">{progress}%</span>
      </div>
    </section>
  );
}
