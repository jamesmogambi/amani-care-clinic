"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { doctors } from "@/data/doctors";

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

const specialties = [
  "All Specialties",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Dermatology",
  "Oncology",
  "General Practice",
  "Obstetrics & Gynecology",
  "Ophthalmology",
  "General Surgery",
];

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.subSpecialty?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.hospital.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSpecialty =
        selectedSpecialty === "All Specialties" || doctor.specialty === selectedSpecialty;

      return matchesSearch && matchesSpecialty;
    });
  }, [searchTerm, selectedSpecialty]);

  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <motion.h1
                  className="heading-title"
                  initial={fadeUp.initial}
                  whileInView={fadeUp.whileInView}
                  viewport={fadeUp.viewport}
                  transition={fadeUp.transition}
                >
                  Doctors
                </motion.h1>
                <motion.p
                  className="mb-0"
                  initial={fadeUp.initial}
                  whileInView={fadeUp.whileInView}
                  viewport={fadeUp.viewport}
                  transition={{ ...fadeUp.transition, delay: 0.1 }}
                >
                  Meet our team of board-certified medical professionals dedicated to providing expert care across all specialties.
                </motion.p>
              </div>
            </div>
          </div>
        </div>
        <nav className="breadcrumbs">
          <div className="container">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li className="current">Doctors</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="doctors" className="doctors section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <motion.div
            className="search-section-modern"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            <form className="search-form-modern" action="#!" method="#">
              <div className="search-input-group-modern">
                <div className="input-wrapper-modern">
                  <i className="bi bi-person"></i>
                  <input
                    type="text"
                    className="form-control"
                    name="doctor_name"
                    placeholder="Search by name, specialty, or hospital..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="select-wrapper-modern">
                  <i className="bi bi-heart-pulse"></i>
                  <select
                    className="form-select"
                    name="specialty"
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                  >
                    {specialties.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>
                <button type="button" className="search-btn-modern" onClick={() => setSearchTerm("")}>
                  <i className="bi bi-x-circle"></i>
                  Clear
                </button>
              </div>
            </form>
            <div className="results-count">
              Showing <strong>{filteredDoctors.length}</strong> of <strong>{doctors.length}</strong> doctors
            </div>
          </motion.div>

          <motion.div
            className="row gy-4"
            initial={staggerParent.whileInView}
            viewport={staggerParent.viewport}
            transition={staggerParent.transition}
          >
            {filteredDoctors.length === 0 ? (
              <motion.div
                className="col-12 text-center py-5"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={fadeUp.transition}
              >
                <i className="bi bi-search" style={{ fontSize: "3rem", color: "var(--accent-color)" }}></i>
                <h3 className="mt-3">No doctors found</h3>
                <p className="text-muted">Try adjusting your search or filter criteria</p>
                <button
                  type="button"
                  className="btn-primary mt-3"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedSpecialty("All Specialties");
                  }}
                >
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              filteredDoctors.map((doctor, idx) => (
                <motion.div
                  key={doctor.id}
                  className="col-lg-3 col-md-6"
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: (idx * 0.08) + 0.1 }}
                >
                  <div className="doctor-card">
                    <div className="doctor-image">
                      <Link href={`/doctors/${doctor.id}`}>
                        <img src={doctor.image} alt={doctor.name} className="img-fluid" />
                      </Link>
                      <div className="doctor-overlay">
                        <div className="social-links">
                          <a href={`tel:${doctor.phone}`} aria-label="Call">
                            <i className="bi bi-phone"></i>
                          </a>
                          <a href={`mailto:${doctor.email}`} aria-label="Email">
                            <i className="bi bi-envelope"></i>
                          </a>
                          <Link href={`/doctors/${doctor.id}`} aria-label="View Details">
                            <i className="bi bi-info-circle"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="doctor-content">
                      <Link href={`/doctors/${doctor.id}`} className="doctor-name-link">
                        <h4>{doctor.name}</h4>
                      </Link>
                      <span className="specialty">{doctor.specialty}</span>
                      <p>{doctor.subSpecialty ? `Specialized in ${doctor.subSpecialty}` : `Expert in ${doctor.specialty}`}</p>
                      <div className="doctor-meta">
                        <div className="experience">
                          <i className="bi bi-award"></i>
                          <span>{doctor.experience}+ Years Experience</span>
                        </div>
                        <div className="department">
                          <i className="bi bi-building"></i>
                          <span>{doctor.hospital}</span>
                        </div>
                      </div>
                      <div className="card-footer">
                        <div className="rating-mini">
                          <div className="stars">{stars(doctor.rating)}</div>
                          <span className="rating-score">{doctor.rating}</span>
                          <span className="review-count">({doctor.reviewCount})</span>
                        </div>
                        <Link href="/appointment" className="btn-appointment">
                          {doctor.status === "available" ? "Book Now" : "Schedule"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}