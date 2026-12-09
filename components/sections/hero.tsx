"use client";

import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.7 },
};

const fadeRight = {
  initial: { opacity: 0, x: -24 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

const fadeLeft = {
  initial: { opacity: 0, x: 24 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

export default function HeroSection() {
  return (
    <motion.section
      id="hero"
      className="hero section"
      initial={fadeUp.initial}
      animate={fadeUp.whileInView}
      transition={fadeUp.transition}
    >
      <motion.div
        className="container"
        initial={fadeUp.initial}
        animate={fadeUp.whileInView}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
      >
        <motion.div className="row align-items-center">
          <motion.div className="col-lg-6">
            <motion.div className="hero-content">
              <motion.div
                className="trust-badges mb-4"
                initial={fadeRight.initial}
                animate={fadeRight.whileInView}
                transition={{ ...fadeUp.transition, delay: 0.2 }}
              >
                <div className="badge-item">
                  <i className="bi bi-shield-check"></i>
                  <span>Accredited</span>
                </div>
                <div className="badge-item">
                  <i className="bi bi-clock"></i>
                  <span>24/7 Emergency</span>
                </div>
                <div className="badge-item">
                  <i className="bi bi-star-fill"></i>
                  <span>4.9/5 Rating</span>
                </div>
              </motion.div>

              <motion.h1
                initial={fadeRight.initial}
                animate={fadeRight.whileInView}
                transition={{ ...fadeUp.transition, delay: 0.3 }}
              >
                Excellence in <span className="highlight">Healthcare</span> With
                Compassionate Care
              </motion.h1>

              <motion.p
                className="hero-description"
                initial={fadeRight.initial}
                animate={fadeRight.whileInView}
                transition={{ ...fadeUp.transition, delay: 0.4 }}
              >
                Compassionate, expert care using cutting-edge medical
                technology. Personalized treatment plans from board-certified
                specialists tailored to your unique needs.
                {/* The highest standards
                of healthcare for you and your family. */}
              </motion.p>

              <motion.div
                className="hero-stats mb-4"
                initial={fadeRight.initial}
                animate={fadeRight.whileInView}
                transition={{ ...fadeUp.transition, delay: 0.5 }}
              >
                <div className="stat-item">
                  <h3>
                    <span
                      data-purecounter-start="0"
                      data-purecounter-end="15"
                      data-purecounter-duration="2"
                      className="purecounter"
                    >
                      0
                    </span>
                    +
                  </h3>
                  <p>Years Experience</p>
                </div>
                <div className="stat-item">
                  <h3>
                    <span
                      data-purecounter-start="0"
                      data-purecounter-end="5000"
                      data-purecounter-duration="2"
                      className="purecounter"
                    >
                      0
                    </span>
                    +
                  </h3>
                  <p>Patients Treated</p>
                </div>
                <div className="stat-item">
                  <h3>
                    <span
                      data-purecounter-start="0"
                      data-purecounter-end="50"
                      data-purecounter-duration="2"
                      className="purecounter"
                    >
                      0
                    </span>
                    +
                  </h3>
                  <p>Medical Experts</p>
                </div>
              </motion.div>

              <motion.div
                className="hero-actions"
                initial={fadeRight.initial}
                animate={fadeRight.whileInView}
                transition={{ ...fadeUp.transition, delay: 0.6 }}
              >
                <Link href="/appointment" className="btn btn-primary">
                  Book Appointment
                </Link>
                <a
                  href="https://www.youtube.com/watch?v=Y7f98aduVJ8"
                  className="btn btn-outline glightbox"
                >
                  <i className="bi bi-play-circle me-2"></i>
                  Watch Our Story
                </a>
              </motion.div>

              <motion.div
                className="emergency-contact"
                initial={fadeRight.initial}
                animate={fadeRight.whileInView}
                transition={{ ...fadeUp.transition, delay: 0.7 }}
              >
                <div className="emergency-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div className="emergency-info">
                  <small>Emergency Hotline</small>
                  <strong>+254 701 694 004</strong>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={fadeLeft.initial}
            animate={fadeLeft.whileInView}
            transition={{ ...fadeLeft.transition, delay: 0.4 }}
          >
            <motion.div className="hero-visual">
              <div className="main-image">
                <img
                  src="/assets/img/health/staff-10.jpg"
                  alt="Modern Healthcare Facility"
                  className="img-fluid"
                />
                <div className="floating-card appointment-card">
                  <div className="card-icon">
                    <i className="bi bi-calendar-check"></i>
                  </div>
                  <div className="card-content">
                    <h6>Next Available</h6>
                    <p>Today 2:30 PM</p>
                    <small>Dr. Sarah Johnson</small>
                  </div>
                </div>
                <div className="floating-card rating-card">
                  <div className="card-content">
                    <div className="rating-stars">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <h6>4.9/5</h6>
                    <small>1,234 Reviews</small>
                  </div>
                </div>
              </div>
              <div className="background-elements">
                <div className="element element-1"></div>
                <div className="element element-2"></div>
                <div className="element element-3"></div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
