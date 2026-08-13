import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Technology } from './components/Technology';
import { PatientExperience } from './components/PatientExperience';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { AppointmentCTA } from './components/AppointmentCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { AppointmentModal } from './components/AppointmentModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);

  const handleOpenBooking = () => {
    setSelectedServiceForBooking(undefined);
    setBookingModalOpen(true);
  };

  const handleOpenBookingWithService = (serviceName: string) => {
    setSelectedServiceForBooking(serviceName);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Bar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        <Hero onOpenBooking={handleOpenBooking} />
        <About />
        <Services onOpenBookingWithService={handleOpenBookingWithService} />
        <WhyChooseUs onOpenBooking={handleOpenBooking} />
        <Technology />
        <PatientExperience onOpenBooking={handleOpenBooking} />
        <Gallery />
        <Testimonials onOpenBooking={handleOpenBooking} />
        <AppointmentCTA onOpenBooking={handleOpenBooking} />
        <Contact onOpenBooking={handleOpenBooking} />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Floating Action Contact Widgets */}
      <FloatingContactButtons onOpenBooking={handleOpenBooking} />

      {/* Global Booking Modal */}
      <AppointmentModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        defaultTreatment={selectedServiceForBooking}
      />
    </div>
  );
}
