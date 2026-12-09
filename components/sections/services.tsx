"use client";

import { motion } from "motion/react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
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

const zoomIn = {
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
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

export default function ServicesSection() {
  return (
    <motion.section
      id="featured-services"
      className="featured-services section"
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
        <motion.h2>Featured Services</motion.h2>
        <motion.p>
          Exceptional healthcare combining cutting-edge medical technology with
          personalized patient care.
        </motion.p>
      </motion.div>

      <motion.div
        className="container"
        initial={fadeUp.initial}
        whileInView={fadeUp.whileInView}
        viewport={fadeUp.viewport}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
      >
        <motion.div className="row g-0">
          <motion.div
            className="col-lg-8"
            initial={fadeRight.initial}
            whileInView={fadeRight.whileInView}
            viewport={fadeRight.viewport}
            transition={{ ...fadeRight.transition, delay: 0.2 }}
          >
            <motion.div className="featured-service-main">
              <div className="service-image-wrapper">
                <img
                  src="/assets/img/health/consultation-4.jpg"
                  alt="Premier Healthcare Services"
                  className="img-fluid"
                  loading="lazy"
                />
                <div className="service-overlay">
                  <div className="service-badge">
                    <i className="bi bi-heart-pulse"></i>
                    <span>Emergency Care</span>
                  </div>
                </div>
              </div>
              <motion.div className="service-details">
                <motion.h2>Comprehensive Healthcare Excellence</motion.h2>
                <motion.p>
                  We provide comprehensive medical services designed to meet all
                  your healthcare needs, from preventive care to advanced
                  treatments, delivered by experienced specialists in
                  state-of-the-art facilities.
                </motion.p>
                <Link href="/services" className="main-cta">
                  Explore Our Services
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            className="col-lg-4"
            initial={fadeLeft.initial}
            whileInView={fadeLeft.whileInView}
            viewport={fadeLeft.viewport}
            transition={{ ...fadeLeft.transition, delay: 0.3 }}
          >
            <motion.div
              className="services-sidebar"
              whileInView={staggerParent.whileInView}
              viewport={staggerParent.viewport}
              transition={staggerParent.transition}
            >
              <motion.div
                className="service-item"
                initial={staggerChild.initial}
                whileInView={staggerChild.whileInView}
                viewport={staggerChild.viewport}
                transition={staggerChild.transition}
              >
                <motion.div className="service-icon-wrapper">
                  <i className="bi bi-capsule"></i>
                </motion.div>
                <motion.div className="service-info">
                  <motion.h4>Dermatology Clinic</motion.h4>
                  <motion.p>
                    Specialized skin care treatments for all ages, including
                    medical dermatology, cosmetic procedures, and skin cancer
                    screening.
                  </motion.p>
                  <a href="#!" className="service-link">
                    Learn More
                  </a>
                </motion.div>
              </motion.div>
              <motion.div
                className="service-item"
                initial={staggerChild.initial}
                whileInView={staggerChild.whileInView}
                viewport={staggerChild.viewport}
                transition={{ ...staggerChild.transition, delay: 0.12 }}
              >
                <motion.div className="service-icon-wrapper">
                  <i className="bi bi-bandaid"></i>
                </motion.div>
                <motion.div className="service-info">
                  <motion.h4>Surgery Center</motion.h4>
                  <motion.p>
                    Advanced surgical procedures performed by board-certified
                    surgeons in our modern operating rooms with the latest
                    technology.
                  </motion.p>
                  <a href="#!" className="service-link">
                    Learn More
                  </a>
                </motion.div>
              </motion.div>
              <motion.div
                className="service-item"
                initial={staggerChild.initial}
                whileInView={staggerChild.whileInView}
                viewport={staggerChild.viewport}
                transition={{ ...staggerChild.transition, delay: 0.24 }}
              >
                <motion.div className="service-icon-wrapper">
                  <i className="bi bi-activity"></i>
                </motion.div>
                <motion.div className="service-info">
                  <motion.h4>Diagnostics Lab</motion.h4>
                  <motion.p>
                    Accurate diagnostic testing and imaging services with fast
                    results to support your treatment decisions.
                  </motion.p>
                  <a href="#!" className="service-link">
                    Learn More
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="specialties-grid"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={{ ...fadeUp.transition, delay: 0.3 }}
        >
          <motion.div
            className="row align-items-center"
            whileInView={staggerParent.whileInView}
            viewport={staggerParent.viewport}
            transition={staggerParent.transition}
          >
            <motion.div className="col-lg-3 col-md-6">
              <motion.div
                className="specialty-card"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={zoomIn.transition}
              >
                <motion.div className="specialty-image">
                  <img
                    src="/assets/img/health/maternal-2.webp"
                    alt="Maternal Care"
                    className="img-fluid"
                    loading="lazy"
                  />
                </motion.div>
                <motion.div className="specialty-content">
                  <motion.h5>Maternal Care</motion.h5>
                  <motion.span>
                    Expert pregnancy &amp; delivery support
                  </motion.span>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-3 col-md-6">
              <motion.div
                className="specialty-card"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={zoomIn.transition}
              >
                <motion.div className="specialty-image">
                  <img
                    src="/assets/img/health/vaccination-3.webp"
                    alt="Vaccination"
                    className="img-fluid"
                    loading="lazy"
                  />
                </motion.div>
                <motion.div className="specialty-content">
                  <motion.h5>Vaccination</motion.h5>
                  <motion.span>Complete immunization programs</motion.span>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-3 col-md-6">
              <motion.div
                className="specialty-card"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={zoomIn.transition}
              >
                <motion.div className="specialty-image">
                  <img
                    src="/assets/img/health/emergency-1.webp"
                    alt="Emergency Care"
                    className="img-fluid"
                    loading="lazy"
                  />
                </motion.div>
                <motion.div className="specialty-content">
                  <motion.h5>Emergency Care</motion.h5>
                  <motion.span>24/7 critical care services</motion.span>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-3 col-md-6">
              <motion.div
                className="specialty-card"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={zoomIn.transition}
              >
                <motion.div className="specialty-image">
                  <img
                    src="/assets/img/health/facilities-6.webp"
                    alt="Advanced Tech"
                    className="img-fluid"
                    loading="lazy"
                  />
                </motion.div>
                <motion.div className="specialty-content">
                  <motion.h5>Advanced Technology</motion.h5>
                  <motion.span>State-of-the-art medical equipment</motion.span>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
