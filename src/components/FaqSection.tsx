import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
            <TypewriterText text="PATIENT INFORMATION" variant="label" />
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
            <TypewriterText
              text="Frequently Asked Questions About Dental Care"
              variant="heading"
            />
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-2xl bg-[#FEFDFB] overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FDF4F8]/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D82D75]"
                >
                  <span className="font-display text-[15px] sm:text-base font-semibold text-[#2C3145] leading-snug">
                    <TypewriterText text={item.question} variant="subheading" />
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D82D75] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#3F4458] border-t border-[#F3F4F6]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
