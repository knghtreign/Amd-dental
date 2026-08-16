import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Treatments } from './components/Treatments';
import { Doctors } from './components/Doctors';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { LocationContact } from './components/LocationContact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { TreatmentDetailModal } from './components/TreatmentDetailModal';
import { AppointmentModal } from './components/AppointmentModal';
import { Treatment } from './types';

export default function App() {
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedTreatmentForBooking, setSelectedTreatmentForBooking] = useState<string | undefined>(undefined);
  const [activeTreatmentModal, setActiveTreatmentModal] = useState<Treatment | null>(null);

  const handleOpenBooking = (treatmentName?: string) => {
    setSelectedTreatmentForBooking(treatmentName);
    setAppointmentModalOpen(true);
  };

  const handleSelectTreatmentDetail = (treatment: Treatment) => {
    setActiveTreatmentModal(treatment);
  };

  const handleBookFromTreatmentDetail = (treatmentName: string) => {
    setActiveTreatmentModal(null);
    setSelectedTreatmentForBooking(treatmentName);
    setAppointmentModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F9F7] text-[#10201D] flex flex-col font-sans selection:bg-[#193A34] selection:text-white">
      {/* 1. Subtle Glass Header & Sticky Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Dental Clinic Flow */}
      <main className="flex-grow">
        {/* 2. High-Impact Dental Clinic Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 3. Number Counting Animated Statistics (4.9★, 350+ Reviews, 12+ Yrs, 10k+ Patients) */}
        <Stats />

        {/* 4. About A&M Dental Station & Precision Microscopy */}
        <About onOpenBooking={() => handleOpenBooking()} />

        {/* 5. Comprehensive Clinical Dental Treatments */}
        <Treatments
          onSelectTreatment={handleSelectTreatmentDetail}
          onBookTreatment={(name) => handleOpenBooking(name)}
        />

        {/* 6. Specialist Dental Surgeons (Dr. Ashish & Dr. Madhvi) */}
        <Doctors onOpenBooking={() => handleOpenBooking()} />

        {/* 7. Why Choose A&M Dental Station (4 Clinical Pillars) */}
        <WhyChooseUs />

        {/* 8. Genuine 4.9★ Google Patient Reviews & Ratings */}
        <Reviews />

        {/* 9. Clinic Location in Sector 70 Noida, Interactive Map & Appointment Form */}
        <LocationContact onOpenBooking={() => handleOpenBooking()} />

        {/* 10. Final "Ready to book your visit?" Call-To-Action */}
        <FinalCTA onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* 11. Deep Forest Green Professional Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* 12. Floating WhatsApp & Sticky Mobile Action Bar */}
      <FloatingContactButtons onOpenBooking={() => handleOpenBooking()} />

      {/* 13. Treatment Detailed Explainer Modal */}
      <TreatmentDetailModal
        treatment={activeTreatmentModal}
        isOpen={!!activeTreatmentModal}
        onClose={() => setActiveTreatmentModal(null)}
        onBookTreatment={handleBookFromTreatmentDetail}
      />

      {/* 14. Quick Interactive Appointment Booking Modal */}
      <AppointmentModal
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
        defaultTreatment={selectedTreatmentForBooking}
      />
    </div>
  );
}
