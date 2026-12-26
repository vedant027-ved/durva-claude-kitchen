import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-stage', {
        scale: 0.96,
        opacity: 0,
        duration: 1.05,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const nameParts = siteConfig.brandName.split(' ');
  const firstLine =
    nameParts.length >= 2 ? `${nameParts[0]} ${nameParts[1]}` : siteConfig.brandName;
  const secondLine =
    nameParts.length > 2 ? nameParts.slice(2).join(' ') : null;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={rootRef}
      className="bg-culinary-studio relative min-h-[100svh] w-full overflow-hidden text-[#F8F5EE] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-14"
    >
      {/* Subtle architectural hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-20 h-px bg-[#F8F5EE]/10"
        aria-hidden="true"
      />

      <div className="container-editorial my-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 py-4 sm:py-8">
        {/* Left / Editorial Typographic Composition */}
        <div className="lg:col-span-5 flex flex-col items-start z-10">
          <div className="hero-reveal flex items-center gap-3 mb-5 sm:mb-7">
            <span className="h-[1px] w-8 bg-[#E9A23B]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E9A23B]">
              {siteConfig.brandName}
            </span>
          </div>

          <h1 className="hero-reveal font-heading font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.5rem,7.2vw,6.75rem)] text-[#F8F5EE]">
            <span className="block">{firstLine}</span>
            {secondLine && (
              <span className="block text-[#EFE8DA]/90">{secondLine}</span>
            )}
          </h1>

          <div className="hero-reveal mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('menu')}
              className="focus-ring group inline-flex items-center gap-3 rounded-full bg-[#E9A23B] px-7 py-4 text-sm font-bold tracking-wide text-[#102A20] transition-all duration-300 hover:bg-[#f0b052] cursor-pointer"
            >
              <span>View the Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('burger-assembly')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#F8F5EE]/20 px-6 py-4 text-sm font-semibold text-[#F8F5EE]/90 transition-colors hover:bg-[#F8F5EE]/10 cursor-pointer"
            >
              <span>Watch Assembly</span>
            </button>
          </div>
        </div>

        {/* Right / Oversized Gourmet Burger Visual Centerpiece (55-65% visual presence) */}
        <div className="hero-stage lg:col-span-7 flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-[740px] aspect-[4/3] sm:aspect-[5/4] lg:aspect-[16/13] flex items-center justify-center">
            {/* Warm studio rim light behind burger */}
            <div
              className="pointer-events-none absolute -inset-6 rounded-full bg-radial from-[#E9A23B]/20 via-[#173B2B]/35 to-transparent blur-3xl"
              aria-hidden="true"
            />

            <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-[#F8F5EE]/10 shadow-[0_36px_70px_rgba(0,0,0,0.5)]">
              <img
                src={`${import.meta.env.BASE_URL}images/hero/hero-burger.jpg`}
                alt="Durva Claude Kitchen gourmet burger"
                className="h-full w-full object-cover scale-[1.03]"
              />
              {/* Soft emerald vignette to blend edges seamlessly into #102A20 */}
              <div
                className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#102A20]/75"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom editorial scroll cue */}
      <div className="container-editorial flex items-center justify-between pt-4 text-xs text-[#F8F5EE]/50">
        <span className="hidden sm:inline tracking-[0.16em] uppercase text-[11px]">
          Scroll
        </span>
        <button
          type="button"
          onClick={() => scrollTo('burger-assembly')}
          aria-label="Scroll to burger assembly"
          className="focus-ring inline-flex items-center gap-2 text-[#F8F5EE]/65 hover:text-[#E9A23B] transition-colors cursor-pointer"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
