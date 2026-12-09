"use client";

import AboutPageTitle from "@/components/sections/about/page-title";
import AboutContent from "@/components/sections/about/about-content";
import ValuesSection from "@/components/sections/about/values";
import CertificationsSection from "@/components/sections/about/certifications";

export default function AboutPage() {
  return (
    <main className="main">
      <AboutPageTitle />
      <section id="about" className="about section">
        <div className="container">
          <AboutContent />
          <ValuesSection />
          <CertificationsSection />
        </div>
      </section>
    </main>
  );
}
