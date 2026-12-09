"use client";

import Link from "next/link";
import { motion } from "motion/react";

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

export default function DepartmentHero() {
  return (
    <section id="department-details" className="department-details section">
      <div className="container">
        <motion.div
          className="row"
          initial={fadeRight.initial}
          whileInView={fadeRight.whileInView}
          viewport={fadeRight.viewport}
          transition={fadeRight.transition}
        >
          <div className="col-xl-6 col-lg-7">
            <motion.div
              className="department-hero"
              initial={fadeRight.initial}
              whileInView={fadeRight.whileInView}
              viewport={fadeRight.viewport}
              transition={{ ...fadeRight.transition, delay: 0.2 }}
            >
              <div className="badge-wrap">
                <span className="specialty-badge">Neurology</span>
              </div>
              <motion.h1 className="department-title">Advanced Neurological Care</motion.h1>
              <motion.p className="department-intro">
                Our neurology department specializes in the diagnosis and treatment of disorders
                affecting the brain, spinal cord, and nervous system. From migraines to complex
                neurological conditions, our specialists provide comprehensive, personalized care.
              </motion.p>

              <div className="key-highlights">
                <div className="highlight-item">
                  <span className="highlight-number">24/7</span>
                  <span className="highlight-text">Emergency Neurology</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">15+</span>
                  <span className="highlight-text">Specialist Neurologists</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">95%</span>
                  <span className="highlight-text">Patient Satisfaction</span>
                </div>
              </div>

              <div className="action-group">
                <Link href="/appointment" className="btn-primary">
                  Schedule Consultation
                </Link>
                <Link href="/services" className="btn-secondary">
                  <span>View All Services</span> <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="col-xl-6 col-lg-5">
            <motion.div
              className="department-visual"
              initial={fadeLeft.initial}
              whileInView={fadeLeft.whileInView}
              viewport={fadeLeft.viewport}
              transition={{ ...fadeLeft.transition, delay: 0.3 }}
            >
              <div className="image-container">
                <img
                  src="/assets/img/health/neurology-2.webp"
                  alt="Neurology Department"
                  className="img-fluid primary-image"
                />
                <motion.div
                  className="floating-card"
                  initial={zoomIn.initial}
                  whileInView={zoomIn.whileInView}
                  viewport={zoomIn.viewport}
                  transition={{ ...zoomIn.transition, delay: 0.5 }}
                >
                  <div className="card-icon">
                    <i className="bi bi-brain"></i>
                  </div>
                  <div className="card-content">
                    <motion.h4>Brain Health Experts</motion.h4>
                    <motion.p>
                      Comprehensive neurological assessment and treatment
                    </motion.p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
