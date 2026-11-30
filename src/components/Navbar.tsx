import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Who I Help', href: '#who-i-help' },
  { label: 'Services & Fees', href: '#services' },
  { label: 'Resources', href: '#resources' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#1F473E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-[60px] border-b border-[#DCD7CD] bg-[#F8F7F4]/92 backdrop-blur-md md:h-[76px]">
        <div className="container-sanctuary flex h-full items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark + Brand Mark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-serif-display text-[1.2rem] font-semibold tracking-[-0.02em] text-[#1A2421] whitespace-nowrap shrink-0 sm:text-[1.25rem]"
          >
            <BrandMark className="h-7 w-7 shrink-0" />
            <span>{PRACTICE_INFO.practiceName}</span>
          </a>

          {/* Zone 2: Concise single-line desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[0.9375rem] font-medium text-[#3D4A45]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1A2421] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1F473E] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#booking"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#943E27] px-5 py-2.5 text-[0.9rem] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7A311E]"
            >
              Book Session
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] text-[#1A2421] transition-colors hover:bg-[#EFECE6] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="border-b border-[#DCD7CD] bg-[#F8F7F4] px-5 pb-6 pt-3 shadow-sm lg:hidden"
          >
            <div className="mx-auto flex max-w-[1140px] flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[48px] items-center rounded-lg px-3 text-[1rem] font-medium text-[#1A2421] transition-colors hover:bg-[#EFECE6]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={handleLinkClick}
                className="mt-1 flex min-h-[48px] items-center justify-center rounded-lg bg-[#943E27] px-5 text-[1rem] font-semibold text-white transition-colors hover:bg-[#7A311E]"
              >
                Book Session
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
