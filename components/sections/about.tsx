"use client";

import Link from "next/link";
import { motion } from "motion/react";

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

export default function AboutSection() {
  return (
    <motion.section
      id="home-about"
      className="home-about section"
      initial={fadeUp.initial}
      whileInView={fadeUp.whileInView}
      viewport={fadeUp.viewport}
      transition={fadeUp.transition}
    >
      <motion.div
        className="container"
        initial={fadeUp.initial}
        whileInView={fadeUp.whileInView}
        viewport={fadeUp.viewport}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
      >
        <motion.div className="row align-items-center">
          <motion.div
            className="col-lg-6 mb-5 mb-lg-0"
            initial={fadeRight.initial}
            whileInView={fadeRight.whileInView}
            viewport={fadeRight.viewport}
            transition={{ ...fadeRight.transition, delay: 0.2 }}
          >
            <motion.div className="about-content">
              <motion.h2 className="section-heading">
                Compassionate Care, Advanced Medicine
              </motion.h2>
              <motion.p className="lead-text">
                For over two decades, we've been dedicated to providing
                exceptional healthcare that combines cutting-edge medical
                technology with the personal touch our patients deserve.
              </motion.p>
              <motion.p>
                Our multidisciplinary team of specialists works collaboratively
                to ensure every patient receives comprehensive care tailored to
                their unique needs. From preventive services to complex
                procedures, we maintain the highest standards of medical
                excellence while fostering an environment of trust and healing.
              </motion.p>
              <motion.div
                className="stats-grid"
                whileInView={staggerParent.whileInView}
                viewport={staggerParent.viewport}
                transition={staggerParent.transition}
              >
                <motion.div
                  className="stat-item"
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={staggerChild.transition}
                >
                  <div
                    className="stat-number purecounter"
                    data-purecounter-start="0"
                    data-purecounter-end="15000"
                    data-purecounter-duration="1"
                  >
                    0
                  </div>
                  <div className="stat-label">Patients Served</div>
                </motion.div>
                <motion.div
                  className="stat-item"
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.12 }}
                >
                  <div
                    className="stat-number purecounter"
                    data-purecounter-start="0"
                    data-purecounter-end="25"
                    data-purecounter-duration="1"
                  >
                    0
                  </div>
                  <div className="stat-label">Years of Excellence</div>
                </motion.div>
                <motion.div
                  className="stat-item"
                  initial={staggerChild.initial}
                  whileInView={staggerChild.whileInView}
                  viewport={staggerChild.viewport}
                  transition={{ ...staggerChild.transition, delay: 0.24 }}
                >
                  <div
                    className="stat-number purecounter"
                    data-purecounter-start="0"
                    data-purecounter-end="50"
                    data-purecounter-duration="1"
                  >
                    0
                  </div>
                  <div className="stat-label">Medical Specialists</div>
                </motion.div>
              </motion.div>
              <motion.div className="cta-section">
                <Link href="/about" className="btn-primary">
                  Learn More About Us
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            className="col-lg-6"
            initial={fadeLeft.initial}
            whileInView={fadeLeft.whileInView}
            viewport={fadeLeft.viewport}
            transition={{ ...fadeLeft.transition, delay: 0.3 }}
          >
            <motion.div className="about-visual">
              <div className="main-image">
                <img
                  src="/assets/img/health/facilities-9.jpg"
                  alt="Modern medical facility"
                  className="img-fluid"
                />
              </div>
              <motion.div
                className="floating-card"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={{ ...zoomIn.transition, delay: 0.4 }}
              >
                <div className="card-content">
                  <div className="icon">
                    <i className="bi bi-heart-pulse"></i>
                  </div>
                  <div className="card-text">
                    <h4>24/7 Emergency Care</h4>
                    <p>Always here when you need us most</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="experience-badge"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.5 }}
              >
                <div className="badge-content">
                  <span className="years">25+</span>
                  <span className="text">Years of Trusted Care</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
