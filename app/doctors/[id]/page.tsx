"use client";

import { useParams } from "next/navigation";
import { doctors } from "@/data/doctors";
import { motion } from "motion/react";
import Link from "next/link";
import { Suspense } from "react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

const stars = (count: number) => {
  const full = Math.floor(count);
  const half = count % 1 >= 0.5;
  return (
    <>
      {Array.from({ length: full }, () => (
        <i key="full" className="bi bi-star-fill"></i>
      ))}
      {half && <i className="bi bi-star-half"></i>}
      {Array.from({ length: 5 - full - (half ? 1 : 0) }, () => (
        <i key="empty" className="bi bi-star"></i>
      ))}
    </>
  );
};

function DoctorDetailContent() {
  const params = useParams();
  const doctorId = params.id as string;
  const doctor = doctors.find((d) => d.id === doctorId);

  if (!doctor) {
    return (
      <section className="doctor-detail-section section">
        <div className="container">
          <div className="text-center py-5">
            <motion.h2 initial={fadeUp.initial} whileInView={fadeUp.whileInView} viewport={fadeUp.viewport} transition={fadeUp.transition}>
              Doctor Not Found
            </motion.h2>
            <motion.p initial={fadeUp.initial} whileInView={fadeUp.whileInView} viewport={fadeUp.viewport} transition={{ ...fadeUp.transition, delay: 0.1 }}>
              The doctor you are looking for does not exist.
            </motion.p>
            <Link href="/doctors" className="btn-primary mt-3">
              Back to Doctors
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="doctor-detail-section section">
      <div className="container">
        <motion.div className="row" initial={fadeUp.initial} whileInView={fadeUp.whileInView} viewport={fadeUp.viewport} transition={fadeUp.transition}>
          <div className="col-lg-5">
            <div className="doctor-detail-image">
              <img src={doctor.image} alt={doctor.name} className="img-fluid" />
              <div className={`status-badge ${doctor.status}`}>
                {doctor.status === "available" && "Available"}
                {doctor.status === "busy" && "Busy"}
                {doctor.status === "offline" && "Offline"}
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="doctor-detail-content">
              <div className="doctor-header">
                <span className="specialty-badge">{doctor.specialty}</span>
                <h1>{doctor.name}</h1>
                <div className="doctor-meta">
                  <div className="meta-item">
                    <i className="bi bi-heart-pulse"></i>
                    <span>{doctor.subSpecialty}</span>
                  </div>
                  <div className="meta-item">
                    <i className="bi bi-award"></i>
                    <span>{doctor.experience} years experience</span>
                  </div>
                  <div className="meta-item">
                    <i className="bi bi-building"></i>
                    <span>{doctor.hospital}</span>
                  </div>
                  <div className="meta-item">
                    <i className="bi bi-geo-alt"></i>
                    <span>{doctor.location}, {doctor.county}</span>
                  </div>
                </div>
              </div>

              <div className="rating-section">
                <div className="stars">{stars(doctor.rating)}</div>
                <span className="rating-score">{doctor.rating}</span>
                <span className="review-count">({doctor.reviewCount} reviews)</span>
              </div>

              <div className="doctor-info-grid">
                <div className="info-card">
                  <i className="bi bi-person-badge"></i>
                  <div>
                    <h4>Qualification</h4>
                    <p>{doctor.qualification}</p>
                  </div>
                </div>
                <div className="info-card">
                  <i className="bi bi-card-checklist"></i>
                  <div>
                    <h4>License Number</h4>
                    <p>{doctor.licenseNumber}</p>
                  </div>
                </div>
                <div className="info-card">
                  <i className="bi bi-translate"></i>
                  <div>
                    <h4>Languages</h4>
                    <p>{doctor.languages.join(", ")}</p>
                  </div>
                </div>
                <div className="info-card">
                  <i className="bi bi-calendar-check"></i>
                  <div>
                    <h4>Available Days</h4>
                    <p>{doctor.availableDays.join(", ")}</p>
                  </div>
                </div>
                <div className="info-card">
                  <i className="bi bi-phone"></i>
                  <div>
                    <h4>Phone</h4>
                    <p>{doctor.phone}</p>
                  </div>
                </div>
                <div className="info-card">
                  <i className="bi bi-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>{doctor.email}</p>
                  </div>
                </div>
                <div className="info-card">
                  <i className="bi bi-currency-dollar"></i>
                  <div>
                    <h4>Consultation Fee</h4>
                    <p>KES {doctor.consultationFee.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="action-buttons">
                <Link href="/appointment" className="btn-primary">
                  {doctor.status === "available" ? "Book Appointment" : "Schedule Appointment"}
                </Link>
                <Link href="/doctors" className="btn-secondary">
                  <i className="bi bi-arrow-left"></i> Back to Doctors
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function DoctorDetailPage() {
  return (
    <Suspense fallback={<div className="doctor-detail-section section"><div className="container"><div className="text-center py-5">Loading...</div></div></div>}>
      <DoctorDetailContent />
    </Suspense>
  );
}