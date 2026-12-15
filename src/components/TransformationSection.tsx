import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Info,
  MapPin,
  MoveHorizontal,
  Phone,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  DENTAL_CARE_NEEDS,
  TRANSFORMATION_BENEFITS,
} from '../data/clinicData';
import { TreatmentCardVisual } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

interface TransformationSectionProps {
  onSelectNeedForBooking: (needTitle: string) => void;
}

export function TransformationSection({
  onSelectNeedForBooking,
}: TransformationSectionProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(52);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  return (
    <>
      {/* Section 10: Before & After Transformation */}
      <section
        id="transformations"
        className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
              <TypewriterText text="RESULTS YOU CAN SEE" variant="label" />
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
              <TypewriterText text="Dental Smile Transformations" variant="heading" />
            </h2>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Interactive Comparison Visual */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-xs font-medium text-[#646B7E]">
                  Illustrative Example · Not an Actual Clinic Patient Result
                </span>

                <div
                  role="group"
                  aria-label="Comparison view mode"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F6F7FA] border border-[#E5E7EB]"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('slider')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === 'slider'
                        ? 'bg-white text-[#2C3145] shadow-xs'
                        : 'text-[#646B7E] hover:text-[#2C3145]'
                    }`}
                  >
                    Comparison Slider
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('side-by-side')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === 'side-by-side'
                        ? 'bg-white text-[#2C3145] shadow-xs'
                        : 'text-[#646B7E] hover:text-[#2C3145]'
                    }`}
                  >
                    Side by Side
                  </button>
                </div>
              </div>

              {viewMode === 'slider' ? (
                <div className="relative rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F6F7FA] aspect-[16/10] select-none shadow-sm">
                  {/* Illustrative After Base Layer */}
                  <img
                    src={CLINIC_IMAGES.transformation}
                    alt="Illustrative healthy dental smile appearance after routine dental care"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />

                  {/* Illustrative Before Clipped Layer (Warm duller enamel tone for illustrative contrast) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img
                      src={CLINIC_IMAGES.transformation}
                      alt="Illustrative dental smile tone before hygiene and aesthetic care"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center sepia-[0.28] brightness-[0.88] contrast-[0.94] saturate-[0.8]"
                    />
                  </div>

                  {/* Labels */}
                  <span className="absolute top-3 left-3 bg-[#2C3145]/85 text-white text-xs font-semibold px-2.5 py-1 rounded-md pointer-events-none">
                    Before (Illustrative)
                  </span>
                  <span className="absolute top-3 right-3 bg-[#D82D75]/90 text-white text-xs font-semibold px-2.5 py-1 rounded-md pointer-events-none">
                    After (Illustrative)
                  </span>

                  {/* Divider Line & Handle */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-md pointer-events-none"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#2C3145] border border-[#E5E7EB] shadow-md flex items-center justify-center">
                      <MoveHorizontal className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Accessible Range Control Overlay */}
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    aria-label="Compare illustrative before and after dental smile view"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative rounded-2xl overflow-hidden border border-[#E5E7EB] aspect-[4/3]">
                    <img
                      src={CLINIC_IMAGES.transformation}
                      alt="Illustrative before view showing duller enamel tone"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center sepia-[0.28] brightness-[0.88] contrast-[0.94] saturate-[0.8]"
                    />
                    <span className="absolute top-3 left-3 bg-[#2C3145]/85 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                      Before (Illustrative)
                    </span>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden border border-[#E5E7EB] aspect-[4/3]">
                    <img
                      src={CLINIC_IMAGES.transformation}
                      alt="Illustrative after view showing bright clean smile"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <span className="absolute top-3 left-3 bg-[#D82D75]/90 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                      After (Illustrative)
                    </span>
                  </div>
                </div>
              )}

              <p className="mt-2.5 text-xs text-[#646B7E] leading-relaxed">
                <TypewriterText
                  text="Disclaimer: Images shown are illustrative examples for patient education and do not represent actual Dental Post Dental Clinic patient photographs or guaranteed outcomes."
                  variant="body"
                />
              </p>
            </div>

            {/* Right Benefit List */}
            <div className="lg:col-span-5">
              <div className="bg-[#FEFDFB] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-[#2C3145]">
                  <TypewriterText
                    text="What Personalized Dental Planning Focuses On"
                    variant="subheading"
                  />
                </h3>
                <p className="mt-2 text-sm text-[#3F4458] leading-relaxed">
                  <TypewriterText
                    text="Individual outcomes depend on clinical evaluation and oral health condition. Consultations focus on clear, realistic guidance:"
                    variant="body"
                  />
                </p>

                <ul className="mt-5 space-y-3.5">
                  {TRANSFORMATION_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#D82D75] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] font-medium text-[#2C3145]">
                        <TypewriterText text={benefit} variant="body" />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                  <a
                    href="#appointment"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#D82D75] hover:text-[#BE2062] transition-colors"
                  >
                    <span>Discuss Your Dental Goals</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Different Dental Care Needs We Address */}
      <section
        id="care-needs"
        className="bg-[#FDF4F8]/65 py-14 sm:py-20 border-b border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
              <TypewriterText text="COMPREHENSIVE ORAL GUIDANCE" variant="label" />
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
              <TypewriterText
                text="Different Dental Care Needs We Address"
                variant="heading"
              />
            </h2>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DENTAL_CARE_NEEDS.map((need) => (
              <div
                key={need.id}
                className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-200"
              >
                <div>
                  <TreatmentCardVisual visualKey={need.key} className="h-40" />
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg font-semibold text-[#2C3145]">
                      <TypewriterText text={need.title} variant="subheading" />
                    </h3>
                    <p className="mt-2 text-sm text-[#3F4458] leading-relaxed">
                      <TypewriterText text={need.subtitle} variant="body" delay={80} />
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectNeedForBooking(need.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D82D75] hover:text-[#BE2062] min-h-[40px] cursor-pointer"
                  >
                    <span>Enquire About Care</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-[#646B7E] inline-flex items-center justify-center gap-1.5 w-full">
            <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Suggested care categories — please confirm specific service availability directly with the clinic.
            </span>
          </p>
        </div>
      </section>

      {/* Section 12: Final Prominent Contact CTA */}
      <section className="bg-[#2C3145] text-white py-14 sm:py-16 border-b border-[#1E2233]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-10 text-center">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold leading-tight text-balance">
              <TypewriterText
                text="Give Your Smile the Dental Care It Deserves"
                variant="heading"
              />
            </h2>
            <p className="mt-3.5 text-[15px] sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
              <TypewriterText
                text="Connect with Dental Post Dental Clinic and take the next step towards maintaining a healthier smile."
                variant="body"
              />
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-white/90">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#F54991] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </span>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F54991] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.shortAddress}</span>
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#D82D75] hover:bg-[#F54991] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>

              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg border border-white/30 bg-white/10 hover:bg-white hover:text-[#2C3145] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
