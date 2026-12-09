"use client";

import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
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

export default function DepartmentsSection() {
  return (
    <motion.section
      id="featured-departments"
      className="featured-departments section"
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
        <motion.h2>Featured Departments</motion.h2>
        <motion.p>
          Comprehensive medical departments staffed by board-certified
          specialists delivering exceptional patient care across all major
          healthcare disciplines.
        </motion.p>
      </motion.div>

      <motion.div
        className="container"
        initial={fadeUp.initial}
        whileInView={fadeUp.whileInView}
        viewport={fadeUp.viewport}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
      >
        <motion.div
          className="row g-5"
          whileInView={staggerParent.whileInView}
          viewport={staggerParent.viewport}
          transition={staggerParent.transition}
        >
          <motion.div
            className="col-lg-6"
            initial={zoomIn.initial}
            whileInView={zoomIn.whileInView}
            viewport={zoomIn.viewport}
            transition={{ ...zoomIn.transition, delay: 0.1 }}
          >
            <motion.div className="specialty-card">
              <motion.div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">Specialized Care</span>
                </div>
                <motion.h3>Cardiovascular Medicine</motion.h3>
                <motion.p>
                  Advanced diagnostic imaging and interventional procedures for
                  comprehensive heart health management with personalized
                  treatment protocols.
                </motion.p>
                <div className="specialty-features">
                  <span>
                    <i className="bi bi-check-circle-fill"></i> 24/7 Emergency
                    Cardiac Care
                  </span>
                  <span>
                    <i className="bi bi-check-circle-fill"></i> Minimally
                    Invasive Procedures
                  </span>
                </div>
                <Link href="/department-details" className="specialty-link">
                  Explore Cardiology <i className="bi bi-arrow-right"></i>
                </Link>
              </motion.div>
              <motion.div
                className="specialty-visual"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={{ ...zoomIn.transition, delay: 0.2 }}
              >
                <img
                  src="/assets/img/health/cardiology-1.jpg"
                  alt="Cardiovascular Medicine"
                  className="img-fluid"
                />
                <div className="visual-overlay">
                  <i className="bi bi-heart-pulse"></i>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            className="col-lg-6"
            initial={zoomIn.initial}
            whileInView={zoomIn.whileInView}
            viewport={zoomIn.viewport}
            transition={{ ...zoomIn.transition, delay: 0.2 }}
          >
            <motion.div className="specialty-card">
              <motion.div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">Expert Care</span>
                </div>
                <motion.h3>Neurological Sciences</motion.h3>
                <motion.p>
                  Cutting-edge neuroimaging and neurosurgical expertise for
                  complex brain and spinal cord conditions with innovative
                  treatment approaches.
                </motion.p>
                <div className="specialty-features">
                  <span>
                    <i className="bi bi-check-circle-fill"></i> Advanced Brain
                    Imaging
                  </span>
                  <span>
                    <i className="bi bi-check-circle-fill"></i> Robotic Surgery
                  </span>
                </div>
                <Link href="/department-details" className="specialty-link">
                  Explore Neurology <i className="bi bi-arrow-right"></i>
                </Link>
              </motion.div>
              <motion.div
                className="specialty-visual"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={{ ...zoomIn.transition, delay: 0.2 }}
              >
                <img
                  src="/assets/img/health/neurology-4.jpg"
                  alt="Neurological Sciences"
                  className="img-fluid"
                />
                <div className="visual-overlay">
                  <i className="bi bi-cpu"></i>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            className="col-lg-4"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            <motion.div className="department-highlight">
              <motion.div className="highlight-icon">
                <i className="bi bi-shield-plus"></i>
              </motion.div>
              <motion.h4>Orthopedic Surgery</motion.h4>
              <motion.p>
                Comprehensive musculoskeletal care utilizing advanced
                arthroscopic techniques and joint replacement procedures.
              </motion.p>
              <motion.ul
                className="highlight-list"
                whileInView={staggerParent.whileInView}
                viewport={staggerParent.viewport}
                transition={staggerParent.transition}
              >
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={staggerChild.transition}
                >
                  Sports Medicine
                </motion.li>
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.12 }}
                >
                  Joint Replacement
                </motion.li>
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.24 }}
                >
                  Spine Surgery
                </motion.li>
              </motion.ul>
              <Link href="/department-details" className="highlight-cta">
                Learn More
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="col-lg-4"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
          >
            <motion.div className="department-highlight">
              <motion.div className="highlight-icon">
                <i className="bi bi-people"></i>
              </motion.div>
              <motion.h4>Pediatric Care</motion.h4>
              <motion.p>
                Child-centered healthcare services from newborn to adolescence
                with family-focused treatment approaches.
              </motion.p>
              <motion.ul
                className="highlight-list"
                whileInView={staggerParent.whileInView}
                viewport={staggerParent.viewport}
                transition={staggerParent.transition}
              >
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={staggerChild.transition}
                >
                  Neonatal Intensive Care
                </motion.li>
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.12 }}
                >
                  Developmental Pediatrics
                </motion.li>
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.24 }}
                >
                  Pediatric Surgery
                </motion.li>
              </motion.ul>
              <Link href="/department-details" className="highlight-cta">
                Learn More
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="col-lg-4"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
          >
            <motion.div className="department-highlight">
              <motion.div className="highlight-icon">
                <i className="bi bi-activity"></i>
              </motion.div>
              <motion.h4>Cancer Treatment</motion.h4>
              <motion.p>
                Multidisciplinary oncology program offering personalized cancer
                care with latest therapeutic innovations.
              </motion.p>
              <motion.ul
                className="highlight-list"
                whileInView={staggerParent.whileInView}
                viewport={staggerParent.viewport}
                transition={staggerParent.transition}
              >
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={staggerChild.transition}
                >
                  Precision Medicine
                </motion.li>
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.12 }}
                >
                  Immunotherapy
                </motion.li>
                <motion.li
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.24 }}
                >
                  Radiation Oncology
                </motion.li>
              </motion.ul>
              <Link href="/department-details" className="highlight-cta">
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="emergency-banner"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={{ ...fadeUp.transition, delay: 0.4 }}
        >
          <motion.div className="row align-items-center">
            <motion.div className="col-lg-8">
              <motion.div className="emergency-content">
                <motion.h3>Emergency Services Available 24/7</motion.h3>
                <motion.p>
                  Our emergency department is equipped with state-of-the-art
                  technology and staffed by board-certified emergency physicians
                  ready to provide immediate care.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-4 text-lg-end">
              <a href="tel:+15551234567" className="emergency-btn">
                <i className="bi bi-telephone-fill"></i>
                Call Emergency: 0701694004
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
