import { useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { CareProcessSection } from './components/CareProcessSection';
import { ClinicAndDoctorSection } from './components/ClinicAndDoctorSection';
import { CommonProblemsSection } from './components/CommonProblemsSection';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TransformationSection } from './components/TransformationSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [selectedConcern, setSelectedConcern] = useState<string>('');

  const handleSelectConcern = (concernTitle: string) => {
    setSelectedConcern(concernTitle);
    const appointmentEl = document.getElementById('appointment');
    if (appointmentEl) {
      appointmentEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FEFDFB] text-[#3F4458]">
      <SiteHeader />

      <main className="flex-1">
        <HeroSection />
        <TreatmentsSection onSelectTreatmentForBooking={handleSelectConcern} />
        <WhyChooseSection />
        <CommonProblemsSection />
        <CareProcessSection />
        <TransformationSection onSelectNeedForBooking={handleSelectConcern} />
        <ClinicAndDoctorSection />
        <AppointmentSection preselectedConcern={selectedConcern} />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <SiteFooter />
    </div>
  );
}
