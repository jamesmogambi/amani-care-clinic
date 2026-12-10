"use client";

import AppointmentPageTitle from "@/components/sections/appointment/page-title";
import BookingSection from "@/components/sections/appointment/booking-section";

export default function AppointmentPage() {
  return (
    <main className="main">
      <AppointmentPageTitle />
      <BookingSection />
    </main>
  );
}
