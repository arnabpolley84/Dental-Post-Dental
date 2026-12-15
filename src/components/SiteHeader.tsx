import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DentalPostLogo } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Dental Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FEFDFB]/95 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2.5 sm:py-3 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">
        <a
          href="#home"
          onClick={handleNavClick}
          className="inline-flex items-center shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D82D75] rounded-lg"
          aria-label={CLINIC_INFO.name}
        >
          <DentalPostLogo compact />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-6 text-[12.5px] xl:text-sm font-medium text-[#2C3145]"
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1.5 hover:text-[#D82D75] transition-colors duration-150 relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#D82D75] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D82D75] rounded-sm"
            >
              <TypewriterText
                text={item.label}
                variant="nav"
                immediate
                delay={idx * 45}
                showCursorWhileTyping={false}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#appointment"
            className="hidden lg:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#D82D75] hover:bg-[#BE2062] text-white text-[12.5px] xl:text-sm font-semibold px-3.5 xl:px-4 py-2.5 transition-colors duration-150 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C3145]"
          >
            <TypewriterText
              text="Book Appointment"
              variant="nav"
              immediate
              delay={240}
              showCursorWhileTyping={false}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] bg-white text-[#2C3145] hover:bg-[#F6F7FA] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#D82D75]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-[#E5E7EB] bg-[#FEFDFB] shadow-lg max-h-[calc(100dvh-72px)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex items-center min-h-[44px] px-3 py-2 rounded-lg text-[15px] font-medium text-[#2C3145] hover:bg-[#FDF4F8] hover:text-[#D82D75] whitespace-nowrap transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 mt-1 border-t border-[#E5E7EB] flex flex-col sm:flex-row gap-2.5">
              <a
                href="#appointment"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg bg-[#D82D75] hover:bg-[#BE2062] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                Book Appointment
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                onClick={handleNavClick}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg border border-[#2C3145] text-[#2C3145] text-sm font-semibold whitespace-nowrap hover:bg-[#F6F7FA] transition-colors tabular-nums"
              >
                Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
