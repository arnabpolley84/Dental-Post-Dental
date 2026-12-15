import { CalendarCheck, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, SUGGESTED_TREATMENTS } from '../data/clinicData';
import { DentalPostLogo } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Dental Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#2C3145] text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <DentalPostLogo lightText />
            <p className="mt-2.5 text-sm font-semibold text-white/90">
              <TypewriterText text={CLINIC_INFO.bengaliName} variant="label" />
            </p>
            <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-sm">
              <TypewriterText
                text="Personalized, welcoming dental care in Haltu, Kolkata focused on clear explanations, patient comfort, and oral health guidance."
                variant="body"
              />
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#D82D75] hover:bg-[#F54991] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>

              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-white/25 hover:bg-white hover:text-[#2C3145] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              <TypewriterText text="Quick Navigation" variant="label" />
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F54991] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Suggested Care Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              <TypewriterText text="Dental Care Categories" variant="label" />
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {SUGGESTED_TREATMENTS.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <a
                    href="#treatments"
                    className="hover:text-[#F54991] transition-colors inline-block py-0.5"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              <TypewriterText text="Contact & Hours" variant="label" />
            </h3>
            <div className="mt-4 space-y-3.5 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F54991] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#F54991] tabular-nums"
                >
                  <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" />
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F54991] shrink-0 mt-1" aria-hidden="true" />
                <p className="leading-relaxed">
                  <TypewriterText text={CLINIC_INFO.address} variant="body" />
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F54991] shrink-0 mt-1" aria-hidden="true" />
                <p>
                  <TypewriterText text={CLINIC_INFO.openingHours} variant="body" />
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60 text-center sm:text-left">
          <p>
            <TypewriterText
              text={`© ${new Date().getFullYear()} ${CLINIC_INFO.name}. All rights reserved.`}
              variant="label"
            />
          </p>
          <p>
            {CLINIC_INFO.inclusivityNote} · {CLINIC_INFO.plusCode}
          </p>
        </div>
      </div>
    </footer>
  );
}
