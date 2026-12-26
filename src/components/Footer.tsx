import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#102A20] text-[#F8F5EE] border-t border-[#F8F5EE]/10">
      <div className="container-editorial py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#E9A23B]" aria-hidden="true" />
              <span className="font-heading text-xl font-extrabold tracking-tight">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#87917A]">
              Fresh &amp; fast delivery
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm" aria-label="Footer navigation">
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className="focus-ring text-[#F8F5EE]/80 hover:text-[#E9A23B] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollTo('burger-assembly')}
              className="focus-ring text-[#F8F5EE]/80 hover:text-[#E9A23B] transition-colors cursor-pointer"
            >
              Craft
            </button>
            <button
              type="button"
              onClick={() => scrollTo('menu')}
              className="focus-ring text-[#F8F5EE]/80 hover:text-[#E9A23B] transition-colors cursor-pointer"
            >
              Menu
            </button>
          </nav>
        </div>

        <div className="mt-10 border-t border-[#F8F5EE]/10 pt-6 text-xs text-[#87917A]">
          <p>&copy; {new Date().getFullYear()} {siteConfig.brandName}</p>
        </div>
      </div>
    </footer>
  );
}
