"use client";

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
  transition: { staggerChildren: 0.12, delayChildren: 0.08, duration: 0.5 },
};

const staggerChild = {
  initial: { opacity: 0, y: 12 },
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

export default function DoctorsSection() {
  return (
    <motion.section
      id="find-a-doctor"
      className="find-a-doctor section"
      initial={fadeUp.initial}
      whileInView={fadeUp.whileInView}
      viewport={fadeUp.viewport}
      transition={fadeUp.transition}
    >
      <motion.div
        className="container section-title"
        initial={fadeUp.initial}
        whileInView={fadeUp.whileInView}
        viewport={fadeUp.viewport}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
      >
        <motion.h2>Find A Doctor</motion.h2>
        <motion.p>Meet our team of board-certified medical professionals dedicated to providing expert care across all specialties.</motion.p>
      </motion.div>

      <motion.div
        className="container"
        initial={fadeUp.initial}
        whileInView={fadeUp.whileInView}
        viewport={fadeUp.viewport}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
      >
        <motion.div
          className="row justify-content-center mb-5"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
        >
          <motion.div className="col-lg-8 text-center">
            <motion.div className="search-section">
              <motion.h3 className="search-title">Find Your Perfect Healthcare Provider</motion.h3>
              <motion.p className="search-subtitle">
                Search through our comprehensive directory of experienced medical professionals.
              </motion.p>
              <form className="search-form" action="#!" method="#">
                <div className="search-input-group">
                  <div className="input-wrapper">
                    <i className="bi bi-person"></i>
                    <input
                      type="text"
                      className="form-control"
                      name="doctor_name"
                      placeholder="Enter doctor name"
                    />
                  </div>
                  <div className="select-wrapper">
                    <i className="bi bi-heart-pulse"></i>
                    <select className="form-select" name="specialty">
                      <option value="">All Specialties</option>
                      <option value="cardiology">Cardiology</option>
                      <option value="neurology">Neurology</option>
                      <option value="orthopedics">Orthopedics</option>
                      <option value="pediatrics">Pediatrics</option>
                      <option value="dermatology">Dermatology</option>
                      <option value="oncology">Oncology</option>
                    </select>
                  </div>
                  <button type="submit" className="search-btn">
                    <i className="bi bi-search"></i>
                    Find Doctors
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="doctors-grid"
          whileInView={staggerParent.whileInView}
          viewport={staggerParent.viewport}
          transition={staggerParent.transition}
        >
          {doctors
            .slice(0, 6)
            .map((doctor, idx) => (
            <motion.div
              key={doctor.id}
              className="doctor-profile"
              initial={staggerChild.initial}
              whileInView={staggerChild.whileInView}
              viewport={staggerChild.viewport}
              transition={{ ...staggerChild.transition, delay: (idx * 0.1) + 0.1 }}
            >
              <div className="profile-header">
                <div className="doctor-avatar">
                  <img src={doctor.image} alt={doctor.name} className="img-fluid" />
                  <div className={`status-indicator ${doctor.status}`}></div>
                </div>
                <div className="doctor-details">
                  <h4>{doctor.name}</h4>
                  <span className="specialty-tag">{doctor.subSpecialty}</span>
                  <div className="experience-info">
                    <i className="bi bi-award"></i>
                    <span>{doctor.experience} years experience</span>
                  </div>
                </div>
              </div>
              <div className="rating-section">
                <div className="stars">{stars(doctor.rating)}</div>
                <span className="rating-score">{doctor.rating}</span>
                <span className="review-count">({doctor.reviewCount} reviews)</span>
              </div>
              <div className="action-buttons">
                <Link href={`/doctors/${doctor.id}`} className="btn-secondary">View Details</Link>
                <Link href="/appointment" className="btn-primary">
                  {doctor.status === "available" ? "Book Now" : "Schedule"}
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-5"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={{ ...fadeUp.transition, delay: 0.7 }}
        >
          <Link href="/doctors" className="btn-view-all">
            View All Doctors <i className="bi bi-arrow-right"></i>
          </Link>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
