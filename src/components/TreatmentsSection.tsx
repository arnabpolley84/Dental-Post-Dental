import { useState } from 'react';
import { ArrowRight, Info, X } from 'lucide-react';
import { SUGGESTED_TREATMENTS, TreatmentOption } from '../data/clinicData';
import { TreatmentCardVisual } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

interface TreatmentsSectionProps {
  onSelectTreatmentForBooking: (treatmentName: string) => void;
}

export function TreatmentsSection({
  onSelectTreatmentForBooking,
}: TreatmentsSectionProps) {
  const [activeTreatment, setActiveTreatment] = useState<TreatmentOption | null>(null);

  const featuredTreatments = SUGGESTED_TREATMENTS.slice(0, 2);
  const additionalTreatments = SUGGESTED_TREATMENTS.slice(2);

  const renderCard = (item: TreatmentOption, idx: number, isFeatured = false) => (
    <article
      key={item.id}
      className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
    >
      <div>
        <TreatmentCardVisual
          visualKey={item.visualKey}
          className={isFeatured ? 'h-48' : 'h-40'}
        />
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-[#646B7E] mb-1.5 tabular-nums">
            {String(idx + 1).padStart(2, '0')}. Suggested Category · Confirm With Clinic
          </p>
          <h3 className="font-display text-lg font-semibold text-[#2C3145] leading-snug">
            <TypewriterText text={item.name} variant="subheading" />
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3F4458]">
            <TypewriterText text={item.description} variant="body" delay={80} />
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center justify-between gap-3 border-t border-[#F3F4F6]">
        <button
          type="button"
          onClick={() => setActiveTreatment(item)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D82D75] hover:text-[#BE2062] min-h-[40px] py-1.5 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#D82D75] rounded-sm cursor-pointer"
        >
          <span>Learn More</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() => onSelectTreatmentForBooking(item.name)}
          className="text-xs font-semibold text-[#2C3145] hover:text-[#D82D75] whitespace-nowrap min-h-[40px] px-2 py-1.5 transition-colors cursor-pointer"
        >
          Enquire
        </button>
      </div>
    </article>
  );

  return (
    <section id="treatments" className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
            <TypewriterText text="PERSONALIZED DENTAL CARE" variant="label" />
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
            <TypewriterText
              text="Explore Dental Care Solutions for Your Smile"
              variant="heading"
            />
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base text-[#3F4458] leading-relaxed">
            <TypewriterText
              text="Understand different dental care options and discover the importance of maintaining healthy teeth and gums."
              variant="body"
            />
          </p>
        </div>

        {/* 2 Featured Primary Cards + 8 Cards in 4-Column Grid = Zero Orphan Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredTreatments.map((item, idx) => renderCard(item, idx, true))}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalTreatments.map((item, idx) => renderCard(item, idx + 2, false))}
        </div>

        <div className="mt-8 rounded-xl bg-[#F6F7FA] border border-[#E5E7EB] px-4 py-3.5 flex items-start gap-3 max-w-4xl mx-auto">
          <Info className="w-4 h-4 text-[#2C3145] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-[13px] text-[#3F4458] leading-relaxed">
            <TypewriterText
              text="Patient Guidance Notice: The dental care categories above are suggested educational placeholders and have not yet been individually verified with Dental Post Dental Clinic. Please call 079808 79811 or submit an enquiry to confirm specific treatment availability."
              variant="body"
            />
          </p>
        </div>
      </div>

      {/* Interactive Treatment Guidance Modal */}
      {activeTreatment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C3145]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          onClick={() => setActiveTreatment(null)}
        >
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <TreatmentCardVisual visualKey={activeTreatment.visualKey} className="h-44" />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D82D75]">
                    Suggested Dental Category
                  </p>
                  <h3
                    id="treatment-modal-title"
                    className="mt-1 font-display text-xl font-bold text-[#2C3145]"
                  >
                    {activeTreatment.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTreatment(null)}
                  aria-label="Close treatment details"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E7EB] text-[#2C3145] hover:bg-[#F6F7FA] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3F4458]">
                {activeTreatment.description}
              </p>

              <div className="mt-4 rounded-xl bg-[#FDF4F8] border border-[#F54991]/20 p-3.5 text-xs sm:text-sm text-[#2C3145] leading-relaxed">
                {activeTreatment.guidanceNote}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTreatment(null)}
                  className="min-h-[42px] px-4 py-2 rounded-lg border border-[#E5E7EB] text-sm font-medium text-[#2C3145] hover:bg-[#F6F7FA] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = activeTreatment.name;
                    setActiveTreatment(null);
                    onSelectTreatmentForBooking(name);
                  }}
                  className="min-h-[42px] px-5 py-2 rounded-lg bg-[#D82D75] hover:bg-[#BE2062] text-white text-sm font-semibold cursor-pointer"
                >
                  Enquire About This Care
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
