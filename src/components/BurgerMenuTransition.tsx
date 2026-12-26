import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Creative Burger-to-Menu Transition
 * ----------------------------------
 * Smoothly interpolates the dark culinary studio (#102A20) into the
 * warm ivory editorial menu (#F8F5EE) while revealing the menu introduction
 * from the new index.html with subtle parallax and hairline choreography.
 */
export function BurgerMenuTransition() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 55%',
          scrub: 0.7,
        },
      });

      tl.fromTo(
        sectionRef.current,
        { backgroundColor: '#102A20' },
        { backgroundColor: '#F8F5EE', ease: 'none', duration: 1 },
        0
      );

      if (lineRef.current) {
        tl.fromTo(
          lineRef.current,
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, ease: 'power2.out', duration: 0.7 },
          0.1
        );
      }

      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { y: 36, opacity: 0.15, color: '#F8F5EE' },
          { y: 0, opacity: 1, color: '#102A20', ease: 'power2.out', duration: 0.85 },
          0.1
        );
      }

      if (subRef.current) {
        tl.fromTo(
          subRef.current,
          { y: 24, opacity: 0, color: '#EFE8DA' },
          { y: 0, opacity: 1, color: '#5D635B', ease: 'power2.out', duration: 0.75 },
          0.25
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F8F5EE] py-20 sm:py-28 lg:py-32"
      aria-label="Transition to menu"
    >
      <div className="container-editorial">
        <div
          ref={lineRef}
          className="h-[1px] w-full origin-left bg-gradient-to-r from-[#E9A23B] via-[#102A20]/20 to-transparent mb-12 sm:mb-16"
        />

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[1px] w-6 bg-[#E9A23B]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#87917A]">
              {siteConfig.brandName} · Fresh &amp; Fast Delivery
            </span>
          </div>

          <h2
            ref={headingRef}
            className="font-heading text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#102A20]"
          >
            Home-style food,
            <br />
            made fresh every day
          </h2>

          <p
            ref={subRef}
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5D635B]"
          >
            From Maharashtrian thalis to crispy dosas and oven-warm bakery
            treats — order your favourites from the {siteConfig.brandName} menu.
          </p>
        </div>
      </div>
    </section>
  );
}
