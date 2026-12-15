import { useEffect, useState, FormEvent } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TypewriterText } from './TypewriterText';

interface AppointmentSectionProps {
  preselectedConcern: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  patientType: 'New' | 'Existing';
  preferredDate: string;
  preferredTime: string;
  concern: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  concern?: string;
}

const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Night / Urgent Enquiry (After 8:00 PM)',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentSection({ preselectedConcern }: AppointmentSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    patientType: 'New',
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    concern: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<{
    whatsappUrl: string;
    messageText: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedConcern) {
      setForm((prev) => ({
        ...prev,
        concern: `Enquiry regarding: ${preselectedConcern}`,
      }));
      setPreparedSummary(null);
    }
  }, [preselectedConcern]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (form.preferredDate < getTodayIso()) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time window.';
    }

    if (!form.concern.trim() || form.concern.trim().length < 4) {
      nextErrors.concern = 'Please briefly describe your dental concern.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedSummary(null);
      return;
    }

    const messageLines = [
      `Hello ${CLINIC_INFO.name}, I would like to request an appointment enquiry:`,
      `• Full Name: ${form.fullName.trim()}`,
      `• Patient Type: ${form.patientType} Patient`,
      `• Phone: ${form.phone.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Preferred Date: ${form.preferredDate}`,
      `• Preferred Time: ${form.preferredTime}`,
      `• Dental Concern: ${form.concern.trim()}`,
      `Please confirm available consultation timings.`,
    ];

    const messageText = messageLines.join('\n');
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageText
    )}`;

    setPreparedSummary({ whatsappUrl, messageText });
  };

  return (
    <section
      id="appointment"
      className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#D82D75]">
            <TypewriterText text="WORK SCHEDULE & ENQUIRY" variant="label" />
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#2C3145] leading-tight text-balance">
            <TypewriterText
              text="Book Your Dental Consultation Today"
              variant="heading"
            />
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#3F4458] leading-relaxed">
            <TypewriterText
              text="Get in touch with Dental Post Dental Clinic to discuss your dental concerns and enquire about appointment availability."
              variant="body"
            />
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Clinic Information & Schedule Card */}
          <div className="lg:col-span-5 bg-[#2C3145] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F54991]">
                <TypewriterText text="CLINIC SCHEDULE & CONTACT" variant="label" />
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">
                <TypewriterText text={CLINIC_INFO.name} variant="subheading" />
              </h3>
              <p className="mt-1 text-sm text-white/75">{CLINIC_INFO.bengaliName}</p>

              <div className="mt-7 space-y-5 text-sm text-white/90">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#F54991] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Clinic Hours</p>
                    <p className="mt-0.5 text-white/80">
                      <TypewriterText text={CLINIC_INFO.openingHours} variant="body" />
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      Please call ahead to confirm doctor availability before visiting.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F54991] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Phone Enquiry</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="mt-0.5 inline-block text-white/90 hover:text-[#F54991] font-semibold tabular-nums transition-colors"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F54991] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Clinic Address</p>
                    <p className="mt-0.5 text-white/80 leading-relaxed">
                      <TypewriterText text={CLINIC_INFO.address} variant="body" />
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HeartHandshake
                    className="w-5 h-5 text-[#F54991] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Patient Welcome</p>
                    <p className="mt-0.5 text-white/80">
                      Inclusive, supportive care · {CLINIC_INFO.inclusivityNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#D82D75] hover:bg-[#F54991] text-white text-sm font-semibold whitespace-nowrap transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>

              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white hover:text-[#2C3145] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Right Appointment Form Card */}
          <div className="lg:col-span-7 bg-[#FEFDFB] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-xs">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2C3145]">
              <TypewriterText text="Make An Appointment Enquiry" variant="subheading" />
            </h3>
            <p className="mt-1.5 text-sm text-[#646B7E]">
              Complete the details below to prepare your enquiry for clinic confirmation via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-full-name"
                    className="block text-sm font-semibold text-[#2C3145] mb-1.5"
                  >
                    Full Name <span className="text-[#D82D75]">*</span>
                  </label>
                  <input
                    id="appt-full-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your full name"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#2C3145] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D82D75]/25 focus:border-[#D82D75] ${
                      errors.fullName ? 'border-red-500' : 'border-[#D1D5DB]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1" role="alert">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-phone"
                    className="block text-sm font-semibold text-[#2C3145] mb-1.5"
                  >
                    Phone Number <span className="text-[#D82D75]">*</span>
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="e.g. 98300 00000"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#2C3145] placeholder:text-[#9CA3AF] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D82D75]/25 focus:border-[#D82D75] ${
                      errors.phone ? 'border-red-500' : 'border-[#D1D5DB]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1" role="alert">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-email"
                    className="block text-sm font-semibold text-[#2C3145] mb-1.5"
                  >
                    Email Address <span className="text-[#D82D75]">*</span>
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#2C3145] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D82D75]/25 focus:border-[#D82D75] ${
                      errors.email ? 'border-red-500' : 'border-[#D1D5DB]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1" role="alert">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#2C3145] mb-1.5">
                    Patient Type <span className="text-[#D82D75]">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F6F7FA] border border-[#D1D5DB]">
                    {(['New', 'Existing'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, patientType: type })}
                        className={`min-h-[36px] rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                          form.patientType === type
                            ? 'bg-white text-[#2C3145] shadow-xs'
                            : 'text-[#646B7E] hover:text-[#2C3145]'
                        }`}
                      >
                        {type} Patient
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-date"
                    className="block text-sm font-semibold text-[#2C3145] mb-1.5"
                  >
                    Preferred Date <span className="text-[#D82D75]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="appt-date"
                      type="date"
                      min={getTodayIso()}
                      required
                      value={form.preferredDate}
                      onChange={(e) => {
                        setForm({ ...form, preferredDate: e.target.value });
                        if (errors.preferredDate)
                          setErrors({ ...errors, preferredDate: undefined });
                      }}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#2C3145] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D82D75]/25 focus:border-[#D82D75] ${
                        errors.preferredDate ? 'border-red-500' : 'border-[#D1D5DB]'
                      }`}
                    />
                  </div>
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1" role="alert">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-time"
                    className="block text-sm font-semibold text-[#2C3145] mb-1.5"
                  >
                    Preferred Time <span className="text-[#D82D75]">*</span>
                  </label>
                  <select
                    id="appt-time"
                    value={form.preferredTime}
                    onChange={(e) =>
                      setForm({ ...form, preferredTime: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border border-[#D1D5DB] text-sm text-[#2C3145] focus:outline-none focus:ring-2 focus:ring-[#D82D75]/25 focus:border-[#D82D75]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="appt-concern"
                  className="block text-sm font-semibold text-[#2C3145] mb-1.5"
                >
                  Dental Concern / Message <span className="text-[#D82D75]">*</span>
                </label>
                <textarea
                  id="appt-concern"
                  rows={3}
                  required
                  value={form.concern}
                  onChange={(e) => {
                    setForm({ ...form, concern: e.target.value });
                    if (errors.concern) setErrors({ ...errors, concern: undefined });
                  }}
                  placeholder="Share your dental concern, symptoms, or preferred checkup enquiry..."
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#2C3145] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D82D75]/25 focus:border-[#D82D75] ${
                    errors.concern ? 'border-red-500' : 'border-[#D1D5DB]'
                  }`}
                />
                {errors.concern && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1" role="alert">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.concern}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#D82D75] hover:bg-[#BE2062] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors shadow-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request an Appointment</span>
                </button>

                <p className="text-xs text-[#646B7E]">
                  Requests require confirmation from the clinic.
                </p>
              </div>
            </form>

            {preparedSummary && (
              <div
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-base font-bold text-[#2C3145]">
                      Appointment Request Prepared — Pending Clinic Confirmation
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#3F4458] leading-relaxed">
                      This request is not automatically booked. Please send your prepared enquiry via WhatsApp or call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#2C3145] underline tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>{' '}
                      so Dental Post Dental Clinic can confirm your slot.
                    </p>

                    <pre className="mt-3 p-3 rounded-lg bg-white border border-emerald-200/80 text-xs text-[#3F4458] whitespace-pre-wrap font-sans leading-relaxed">
                      {preparedSummary.messageText}
                    </pre>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={preparedSummary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1EA851] hover:bg-[#178F43] text-white text-sm font-semibold whitespace-nowrap transition-colors shadow-xs"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send Enquiry via WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#2C3145] bg-white hover:bg-[#2C3145] hover:text-white text-[#2C3145] text-sm font-semibold whitespace-nowrap transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Call Clinic</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
