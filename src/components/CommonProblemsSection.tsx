import { AlertCircle } from 'lucide-react';
import { CLINIC_IMAGES, COMMON_DENTAL_PROBLEMS } from '../data/clinicData';
import { ResilientClinicImage } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

export function CommonProblemsSection() {
  return (
    <section
      id="dental-problems"
      className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Content + 8 Problems Grid */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
              <TypewriterText text="UNDERSTAND YOUR DENTAL HEALTH" variant="label" />
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
              <TypewriterText
                text="Common Dental Problems You Should Not Ignore"
                variant="heading"
              />
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#3F4458] leading-relaxed max-w-2xl">
              <TypewriterText
                text="Understanding common dental problems can help you recognize when professional dental advice may be needed."
                variant="body"
              />
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMMON_DENTAL_PROBLEMS.map((problem) => (
                <div
                  key={problem.title}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FEFDFB] p-4 hover:border-[#D82D75]/40 transition-colors duration-150"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="w-4.5 h-4.5 text-[#D82D75] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-[15px] sm:text-base font-semibold text-[#2C3145]">
                        <TypewriterText text={problem.title} variant="subheading" />
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#3F4458]">
                        <TypewriterText text={problem.description} variant="body" delay={70} />
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Large Clinical Examination Photo */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F6F7FA] shadow-sm">
              <ResilientClinicImage
                src={CLINIC_IMAGES.examination}
                alt="Patient seated comfortably during a gentle routine dental checkup"
                containerClassName="w-full h-full min-h-[300px] lg:min-h-full"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
