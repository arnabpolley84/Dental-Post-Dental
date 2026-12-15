import { CalendarCheck, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CARE_PROCESS_STEPS, CLINIC_INFO } from '../data/clinicData';
import { ResilientClinicImage } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

export function CareProcessSection() {
  return (
    <>
      <section
        id="process"
        className="bg-[#F6F7FA] py-14 sm:py-20 border-b border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
              <TypewriterText
                text="SAFE | PERSONALIZED | PATIENT-FOCUSED"
                variant="label"
              />
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
              <TypewriterText
                text="Our Step-by-Step Dental Care Process"
                variant="heading"
              />
            </h2>
          </div>

          {/* Alternating Step Cards With Connecting Vertical Spine */}
          <div className="relative mt-12 sm:mt-14 space-y-8 sm:space-y-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-[#D82D75]/20 via-[#D82D75]/50 to-[#D82D75]/20"
            />

            {CARE_PROCESS_STEPS.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
                >
                  {/* Step Center Marker on Desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#D82D75] text-white font-display text-xs font-bold items-center justify-center shadow-sm ring-4 ring-[#F6F7FA] tabular-nums"
                  >
                    0{idx + 1}
                  </div>

                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                    }`}
                  >
                    <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-sm">
                      <ResilientClinicImage
                        src={item.image}
                        alt={item.imageAlt}
                        containerClassName="w-full aspect-[16/10]"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#D82D75] tabular-nums">
                          <TypewriterText text={item.step} variant="label" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-display text-4xl sm:text-5xl font-bold text-[#2C3145]/10 select-none tabular-nums leading-none"
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#2C3145] leading-snug">
                        <TypewriterText text={item.title} variant="subheading" />
                      </h3>

                      <p className="mt-3 text-[15px] leading-relaxed text-[#3F4458]">
                        <TypewriterText text={item.description} variant="body" delay={100} />
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prominent Mid-Page CTA Banner */}
      <section className="bg-[#2C3145] text-white py-12 sm:py-16 border-b border-[#1E2233]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold leading-tight text-balance">
            <TypewriterText
              text="Take the First Step Towards Better Dental Health"
              variant="heading"
            />
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            <TypewriterText
              text="Your smile deserves attention. Contact Dental Post Dental Clinic to discuss your dental concerns and appointment availability."
              variant="body"
            />
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#D82D75] hover:bg-[#F54991] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors shadow-sm tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Now · {CLINIC_INFO.phoneDisplay}</span>
            </a>

            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg border border-white/30 bg-white/10 hover:bg-white hover:text-[#2C3145] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book an Appointment</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
