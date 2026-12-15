import { CheckCircle2, Star } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO, WHY_CHOOSE_FEATURES } from '../data/clinicData';
import { ResilientClinicImage } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#FDF4F8]/65 py-14 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
            <TypewriterText
              text="PERSONALIZED CARE | PATIENT-CENTERED APPROACH"
              variant="label"
            />
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
            <TypewriterText text="Why Choose Dental Post Dental Clinic?" variant="heading" />
          </h2>

          <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2.5 text-sm text-[#2C3145]">
            <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
              <Star className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" aria-hidden="true" />
              <span>{CLINIC_INFO.googleRating} / 5 Google Rating</span>
            </span>
            <span className="text-[#9CA3AF]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">{CLINIC_INFO.totalReviews} Google Reviews</span>
            <span className="text-[#9CA3AF]" aria-hidden="true">
              ·
            </span>
            <span>{CLINIC_INFO.inclusivityNote}</span>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Clinic Consultation Photo */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-sm">
              <ResilientClinicImage
                src={CLINIC_IMAGES.consultation}
                alt="Dentist explaining a dental model clearly to a patient during consultation"
                containerClassName="w-full h-full min-h-[260px] lg:min-h-full"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right 6 Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {WHY_CHOOSE_FEATURES.map((feature) => (
              <div
                key={feature.number}
                className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col justify-start hover:border-[#D82D75]/40 transition-colors duration-150"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#FDF4F8] text-[#D82D75]">
                    <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-bold tracking-widest text-[#9CA3AF] tabular-nums">
                    {feature.number}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-[#2C3145]">
                  <TypewriterText text={feature.title} variant="subheading" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F4458]">
                  <TypewriterText text={feature.description} variant="body" delay={90} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
