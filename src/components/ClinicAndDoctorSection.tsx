import { Clock, ExternalLink, HeartHandshake, MapPin, Phone, Star } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ResilientClinicImage } from './DentalVisuals';
import { TypewriterText } from './TypewriterText';

export function ClinicAndDoctorSection() {
  return (
    <>
      {/* Section 13: Clinic Information & Location */}
      <section
        id="contact"
        className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
              <TypewriterText text="CLINIC LOCATION IN HALTU, KOLKATA" variant="label" />
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
              <TypewriterText text="Visit Dental Post Dental Clinic" variant="heading" />
            </h2>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Clinic Details Card */}
            <div className="lg:col-span-6 bg-[#FEFDFB] border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs">
              <div>
                <ResilientClinicImage
                  src={CLINIC_IMAGES.interior}
                  alt="Dental Post Dental Clinic welcoming reception and consultation interior"
                  containerClassName="w-full h-56 sm:h-64"
                  className="w-full h-full object-cover object-center"
                />

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2C3145]">
                        <TypewriterText text={CLINIC_INFO.name} variant="subheading" />
                      </h3>
                      <p className="text-sm font-medium text-[#646B7E] mt-0.5">
                        <TypewriterText text={CLINIC_INFO.bengaliName} variant="label" />
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2C3145] tabular-nums">
                      <Star className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" aria-hidden="true" />
                      <span>
                        {CLINIC_INFO.googleRating}/5 ({CLINIC_INFO.totalReviews} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3.5 text-sm text-[#3F4458]">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4.5 h-4.5 text-[#D82D75] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-[#2C3145]">
                          <TypewriterText text={CLINIC_INFO.address} variant="body" />
                        </p>
                        <p className="text-xs text-[#646B7E] mt-0.5">
                          Plus Code: {CLINIC_INFO.plusCode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-4.5 h-4.5 text-[#D82D75] shrink-0" aria-hidden="true" />
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#2C3145] hover:text-[#D82D75] transition-colors tabular-nums"
                      >
                        <TypewriterText text={CLINIC_INFO.phoneDisplay} variant="label" />
                      </a>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4.5 h-4.5 text-[#D82D75] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-[#2C3145]">
                          <TypewriterText text={CLINIC_INFO.openingHours} variant="body" />
                        </p>
                        <p className="text-xs text-[#646B7E]">
                          Please call {CLINIC_INFO.phoneDisplay} to confirm exact consultation timing.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <HeartHandshake className="w-4.5 h-4.5 text-[#D82D75] shrink-0" aria-hidden="true" />
                      <span className="font-medium text-[#2C3145]">
                        <TypewriterText
                          text="Welcoming & LGBTQ+ Friendly Clinic"
                          variant="body"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D82D75] hover:bg-[#BE2062] text-white text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2C3145] bg-white hover:bg-[#2C3145] hover:text-white text-[#2C3145] text-sm font-semibold whitespace-nowrap transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Maps Frame Based on Exact Address */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="w-full h-full min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F6F7FA] shadow-xs flex flex-col">
                <iframe
                  title="Dental Post Dental Clinic Location Map"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full flex-1 min-h-[320px] border-0"
                />
                <div className="bg-white border-t border-[#E5E7EB] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#646B7E]">
                  <span>7, Purbachal Main Rd, Ramlal Bazar, Haltu, Kolkata 700078</span>
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D82D75] hover:underline whitespace-nowrap"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Doctor Profile Section */}
      <section
        id="about"
        className="bg-[#F6F7FA] py-14 sm:py-20 border-b border-[#E5E7EB]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
              <TypewriterText text="PATIENT-FIRST CONSULTATION" variant="label" />
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
              <TypewriterText text="Meet Your Dental Care Professional" variant="heading" />
            </h2>
          </div>

          <div className="mt-10 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-5">
              <ResilientClinicImage
                src={CLINIC_IMAGES.dentistPortrait}
                alt="Dental care professional at Dental Post Dental Clinic"
                containerClassName="w-full h-full min-h-[300px]"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D82D75]">
                <TypewriterText text={CLINIC_INFO.name} variant="label" />
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold text-[#2C3145]">
                <TypewriterText text="Meet Our Dentist" variant="subheading" />
              </h3>

              <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-[#3F4458]">
                <TypewriterText
                  text="At Dental Post Dental Clinic, patient comfort, clear communication, and appropriate dental care are important parts of the consultation experience."
                  variant="body"
                />
              </p>

              <div className="mt-6 rounded-xl border border-dashed border-[#D1D5DB] bg-[#FEFDFB] p-4 text-xs sm:text-[13px] text-[#646B7E] leading-relaxed">
                <p className="font-semibold text-[#2C3145]">
                  Clinic Profile Placeholder
                </p>
                <p className="mt-1">
                  Official dentist name, registration details, and verified academic qualifications can be added directly here upon confirmation by Dental Post Dental Clinic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
