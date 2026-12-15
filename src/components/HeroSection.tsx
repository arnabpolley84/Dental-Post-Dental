import { CalendarCheck, Clock, MapPin, Phone, Star, HeartHandshake } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ResilientClinicImage } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#FEFDFB] via-[#FEFDFB] to-[#FDF4F8]/70 border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Typography & Conversion Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#D82D75] mb-3">
              <TypewriterText
                text="Dental Post Dental Clinic · Haltu, Kolkata"
                variant="label"
                immediate
                delay={40}
              />
            </p>

            <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.15] tracking-tight text-[#2C3145] text-balance">
              <TypewriterText
                text="Complete Dental Care for a Healthier, More Confident Smile"
                variant="hero"
                immediate
                delay={100}
              />
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-base leading-relaxed text-[#3F4458] max-w-xl">
              <TypewriterText
                text="Discover personalized dental care at Dental Post Dental Clinic, Kolkata. Our focus is on helping patients understand their dental concerns and explore suitable treatment options."
                variant="body"
                immediate
                delay={260}
              />
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#D82D75] hover:bg-[#BE2062] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors duration-150 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C3145]"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book an Appointment</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg border border-[#2C3145] bg-white hover:bg-[#2C3145] hover:text-white text-[#2C3145] text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D82D75]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Now · {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Clean Unboxed Trust Metadata Strip */}
            <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#2C3145]">
              <div className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                <span className="inline-flex items-center text-[#F4B400]" aria-hidden="true">
                  <Star className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" />
                </span>
                <span>{CLINIC_INFO.googleRating} Google Rating</span>
              </div>
              <span className="text-[#9CA3AF]" aria-hidden="true">
                |
              </span>
              <a
                href="#reviews"
                className="font-medium text-[#3F4458] hover:text-[#D82D75] transition-colors tabular-nums"
              >
                {CLINIC_INFO.totalReviews} Patient Reviews
              </a>
              <span className="text-[#9CA3AF]" aria-hidden="true">
                |
              </span>
              <span className="text-[#3F4458] font-medium">
                {CLINIC_INFO.bengaliName}
              </span>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-sm">
              <ResilientClinicImage
                src={CLINIC_IMAGES.hero}
                alt="Friendly dentist consulting with a smiling patient at Dental Post Dental Clinic in Kolkata"
                loading="eager"
                containerClassName="w-full h-full min-h-[240px] sm:min-h-[340px] lg:min-h-[410px]"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Clinic Highlights Strip Below Hero Split */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#D82D75] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#646B7E]">
                Location
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#2C3145]">
                <TypewriterText text="Ramlal Bazar, Haltu, Kolkata" variant="label" immediate delay={180} />
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#D82D75] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#646B7E]">
                Google Hours
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#2C3145]">
                <TypewriterText text="Listed Open 24 Hours" variant="label" immediate delay={240} />
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#D82D75] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#646B7E]">
                Direct Contact
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-0.5 block text-sm font-semibold text-[#2C3145] hover:text-[#D82D75] tabular-nums"
              >
                <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" immediate delay={300} />
              </a>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex items-start gap-3">
            <HeartHandshake className="w-5 h-5 text-[#D82D75] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#646B7E]">
                Clinic Environment
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#2C3145]">
                <TypewriterText text="Welcoming & LGBTQ+ Friendly" variant="label" immediate delay={360} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
