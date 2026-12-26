import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 650);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#102A20] text-[#F8F5EE] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center px-6 text-center">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-2 w-2 rounded-full bg-[#E9A23B]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E9A23B]">
            Kitchen
          </span>
        </div>

        <p className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F8F5EE]">
          {siteConfig.brandName}
        </p>

        <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-[#F8F5EE]/15">
          <div
            className="h-full bg-[#E9A23B] transition-all duration-700 ease-out"
            style={{ width: exiting ? '100%' : '68%' }}
          />
        </div>
      </div>
    </div>
  );
}
