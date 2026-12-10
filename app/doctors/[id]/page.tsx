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

const staggerParent = {
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.12 },
  transition: { staggerChildren: 0.1, delayChildren: 0.1, duration: 0.5 },
};

const staggerChild = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

const stars = (count: number) => {
  const full = Math.floor(count);
  const half = count % 1 >= 0.5;
  return (
    <>
      {Array.from({ length: full }, (_, i) => (
        <i key={`full-${i}`} className="bi bi-star-fill"></i>
      ))}
      {half && <i key="half" className="bi bi-star-half"></i>}
      {Array.from({ length: 5 - full - (half ? 1 : 0) }, (_, i) => (
        <i key={`empty-${i}`} className="bi bi-star"></i>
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
            <motion.h2
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={fadeUp.transition}
            >
              Doctor Not Found
            </motion.h2>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
            >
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
    <>
      <div className="page-title light-background">
        <div className="container">
          <div className="heading">
            <motion.h1
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={fadeUp.transition}
            >
              {doctor.name}
            </motion.h1>
            <motion.p
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
            >
              {doctor.specialty} Specialist · {doctor.hospital}
            </motion.p>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/doctors">Doctors</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {doctor.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="doctor-detail-section section light-background">
        <div className="container">
          <motion.div
            className="row"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={fadeUp.transition}
          >
            <div className="col-lg-5">
              <div className="doctor-detail-image">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="img-fluid"
                />
                <div className={`status-badge ${doctor.status}`}>
                  {doctor.status === "available" && "Available for Booking"}
                  {doctor.status === "busy" && "Currently Busy"}
                  {doctor.status === "offline" && "Offline"}
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="doctor-detail-content">
                <div className="doctor-header">
                  <span className="specialty-badge">{doctor.specialty}</span>
                  <motion.h1
                    initial={staggerChild.initial}
                    whileInView={staggerChild.whileInView}
                    viewport={staggerChild.viewport}
                    transition={staggerChild.transition}
                  >
                    {doctor.name}
                  </motion.h1>
                  <motion.div
                    className="doctor-meta"
                    initial={staggerChild.initial}
                    whileInView={staggerChild.whileInView}
                    viewport={staggerChild.viewport}
                    transition={{ ...staggerChild.transition, delay: 0.1 }}
                  >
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
                      <span>
                        {doctor.location}, {doctor.county}
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="rating-section"
                    initial={staggerChild.initial}
                    whileInView={staggerChild.whileInView}
                    viewport={staggerChild.viewport}
                    transition={{ ...staggerChild.transition, delay: 0.2 }}
                  >
                    <div className="stars">{stars(doctor.rating)}</div>
                    <span className="rating-score">{doctor.rating}</span>
                    <span className="review-count">
                      ({doctor.reviewCount} reviews)
                    </span>
                  </motion.div>
                </div>

                <motion.div
                  className="doctor-info-grid"
                  initial={staggerParent.whileInView}
                  viewport={staggerParent.viewport}
                  transition={staggerParent.transition}
                >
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
                </motion.div>

                <motion.div
                  className="action-buttons"
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.3 }}
                >
                  <Link href="/appointment" className="btn-primary">
                    {doctor.status === "available"
                      ? "Book Appointment"
                      : "Schedule Appointment"}
                  </Link>
                  <Link href="/" className="btn-secondary">
                    <i className="bi bi-arrow-left"></i> Back to Doctors
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="doctor-expertise-section section">
        <div className="container">
          <motion.div
            className="row"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={fadeUp.transition}
          >
            <div className="col-lg-6">
              <div className="expertise-content">
                <span className="section-subtitle">About</span>
                <h2 className="section-heading">Professional Expertise</h2>
                <p className="lead-text">
                  Dr. {doctor.name.split(" ").slice(1).join(" ")} is a
                  board-certified {doctor.specialty.toLowerCase()} specialist
                  with {doctor.experience} years of clinical experience. They
                  specialize in{" "}
                  {doctor.subSpecialty?.toLowerCase() ||
                    doctor.specialty.toLowerCase()}{" "}
                  and are affiliated with {doctor.hospital}.
                </p>
                <div className="expertise-list">
                  <div className="expertise-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Board Certified in {doctor.specialty}</span>
                  </div>
                  <div className="expertise-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Specialized in {doctor.subSpecialty}</span>
                  </div>
                  <div className="expertise-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>
                      Fluent in {doctor.languages.slice(0, 2).join(" & ")}
                    </span>
                  </div>
                  <div className="expertise-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>
                      {doctor.experience}+ years of clinical experience
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="expertise-visual">
                <div className="qualification-card">
                  <div className="card-header">
                    <i className="bi bi-award"></i>
                    <h4>Education & Training</h4>
                  </div>
                  <div className="card-body">
                    <p className="qualification-text">{doctor.qualification}</p>
                    <div className="license-info">
                      <div className="license-label">Medical License</div>
                      <div className="license-number">
                        {doctor.licenseNumber}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="availability-card">
                  <div className="card-header">
                    <i className="bi bi-calendar-check"></i>
                    <h4>Weekly Availability</h4>
                  </div>
                  <div className="card-body">
                    <ul className="availability-list">
                      {doctor.availableDays.map((day) => (
                        <li key={day}>
                          <span className="day-name">{day}</span>
                          <span className="day-status available">
                            Available
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function DoctorDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="doctor-detail-section section">
          <div className="container">
            <div className="text-center py-5">Loading...</div>
          </div>
        </div>
      }
    >
      <DoctorDetailContent />
    </Suspense>
  );
}
