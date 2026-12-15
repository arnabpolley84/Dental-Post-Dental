import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { CLINIC_INFO, PATIENT_REVIEWS } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = PATIENT_REVIEWS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const activeReview = PATIENT_REVIEWS[activeIndex];

  return (
    <section
      id="reviews"
      className="bg-[#FDF4F8]/70 py-14 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
            <TypewriterText text="OUR TESTIMONIALS" variant="label" />
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
            <TypewriterText text="What Our Patients Say About Us" variant="heading" />
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#3F4458] leading-relaxed">
            <TypewriterText
              text="Read about the experiences shared by patients who have visited Dental Post Dental Clinic."
              variant="body"
            />
          </p>

          <div className="mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-[#2C3145] tabular-nums">
            <span className="inline-flex items-center gap-0.5 text-[#F4B400]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" />
              ))}
            </span>
            <span>
              {CLINIC_INFO.googleRating}/5 Google Rating · {CLINIC_INFO.totalReviews} Total Reviews
            </span>
          </div>
        </div>

        {/* Active Highlight Carousel + Navigation Arrows */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-10 shadow-xs relative">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="inline-flex items-center gap-1 text-[#F4B400]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4.5 h-4.5 fill-[#F4B400] text-[#F4B400]" />
                ))}
              </div>
              <Quote className="w-7 h-7 text-[#D82D75]/25 shrink-0" aria-hidden="true" />
            </div>

            <blockquote className="text-base sm:text-lg leading-relaxed text-[#2C3145] min-h-[96px]">
              <TypewriterText
                key={activeReview.id}
                text={`“${activeReview.quote}”`}
                variant="body"
              />
            </blockquote>

            <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-base font-bold text-[#2C3145]">
                  <TypewriterText
                    key={`${activeReview.id}-name`}
                    text={activeReview.reviewer}
                    variant="label"
                  />
                </p>
                <p className="text-xs text-[#646B7E]">{activeReview.source}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous patient review"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F6F7FA] text-[#2C3145] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next patient review"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F6F7FA] text-[#2C3145] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Slide Dots & Direct Selection Cards */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {PATIENT_REVIEWS.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View review by ${review.reviewer}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-[#D82D75]'
                    : 'w-2.5 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                }`}
              />
            ))}
          </div>

          {/* 3-Card Overview Grid Underneath */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PATIENT_REVIEWS.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left bg-white border rounded-xl p-5 transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'border-[#D82D75] shadow-xs'
                    : 'border-[#E5E7EB] hover:border-[#D82D75]/40'
                }`}
              >
                <div className="flex items-center gap-0.5 text-[#F4B400] mb-2.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} className="w-3.5 h-3.5 fill-[#F4B400] text-[#F4B400]" />
                  ))}
                </div>
                <p className="text-xs sm:text-[13px] text-[#3F4458] leading-relaxed line-clamp-4">
                  “{review.quote}”
                </p>
                <p className="mt-3 font-display text-sm font-semibold text-[#2C3145]">
                  {review.reviewer}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
