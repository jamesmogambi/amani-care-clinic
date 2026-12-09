"use client";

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

export default function AboutContent() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          className="row align-items-center"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={fadeUp.transition}
        >
          <motion.div
            className="col-lg-6"
            initial={fadeRight.initial}
            whileInView={fadeRight.whileInView}
            viewport={fadeRight.viewport}
            transition={{ ...fadeRight.transition, delay: 0.1 }}
          >
            <div className="about-content">
              <motion.h2>Compassionate Care for Every Family</motion.h2>
              <motion.p className="lead">
                For over two decades, we have been dedicated to providing exceptional healthcare services
                to our community. Our commitment goes beyond medical treatment—we believe in building lasting
                relationships with our patients and their families.
              </motion.p>
              <motion.p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat.
              </motion.p>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number" data-purecounter-start="0" data-purecounter-end="15000" data-purecounter-duration="2">15000</span>
                  <span className="stat-label">Patients Treated</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number" data-purecounter-start="0" data-purecounter-end="25" data-purecounter-duration="2">25</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number" data-purecounter-start="0" data-purecounter-end="50" data-purecounter-duration="2">50</span>
                  <span className="stat-label">Medical Specialists</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={fadeLeft.initial}
            whileInView={fadeLeft.whileInView}
            viewport={fadeLeft.viewport}
            transition={{ ...fadeLeft.transition, delay: 0.2 }}
          >
            <div className="image-wrapper">
              <img src="/assets/img/health/facilities-6.webp" className="img-fluid main-image" alt="Healthcare facility" />
              <motion.div
                className="floating-image"
                initial={zoomIn.initial}
                whileInView={zoomIn.whileInView}
                viewport={zoomIn.viewport}
                transition={{ ...zoomIn.transition, delay: 0.4 }}
              >
                <img src="/assets/img/health/staff-8.webp" className="img-fluid" alt="Medical team" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
