"use client";

import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import DepartmentsSection from "@/components/sections/departments";
import ServicesSection from "@/components/sections/services";
import DoctorsSection from "@/components/sections/doctors";
import CtaSection from "@/components/sections/cta";
import ContactBlockSection from "@/components/sections/contact-block";

export default function Home() {
  return (
    <main className="main">
      <HeroSection />
      <AboutSection />
      <DepartmentsSection />
      <ServicesSection />
      <DoctorsSection />
      <CtaSection />
      <ContactBlockSection />
    </main>
  );
}
