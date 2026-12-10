"use client";

import DepartmentDetailsPageTitle from "@/components/sections/department-details/page-title";
import DepartmentHero from "@/components/sections/department-details/department-hero";
import ServicesOverview from "@/components/sections/department-details/services-overview";
import ExpertCareSection from "@/components/sections/department-details/expert-care";

export default function DepartmentDetailsPage() {
  return (
    <main className="main">
      <DepartmentDetailsPageTitle />
      <section className="department-details">
        <div className="container">
          <DepartmentHero />
          <ServicesOverview />
          <ExpertCareSection />
        </div>
      </section>
    </main>
  );
}
