"use client";

import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

const fadeLeft = {
  initial: { opacity: 0, x: 24 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

const fadeRight = {
  initial: { opacity: 0, x: -24 },
  whileInView: { opacity: 1, x: 0 },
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

export default function CtaSection() {
  return (
    <motion.section
      id="call-to-action"
      className="call-to-action section light-background"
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
        <motion.div className="hero-content">
          <motion.div className="row align-items-center">
            <motion.div className="col-lg-6">
              <motion.div
                className="content-wrapper"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.2 }}
              >
                <motion.h1>Excellence in Medical Care, Every Day</motion.h1>
                <motion.p>
                  At Amani Care, we combine world-class medical expertise with
                  compassionate, patient-centered care. Our board-certified
                  specialists deliver personalized treatment plans using the
                  latest medical technology.
                </motion.p>
                <motion.div className="cta-wrapper">
                  <Link href="/appointment" className="primary-cta">
                    <span>Schedule Consultation</span>{" "}
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                  <Link href="/services" className="secondary-cta">
                    <span>Explore Services</span>{" "}
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-6">
              <motion.div
                className="image-container"
                initial={fadeLeft.initial}
                whileInView={fadeLeft.whileInView}
                viewport={fadeLeft.viewport}
                transition={{ ...fadeLeft.transition, delay: 0.3 }}
              >
                <img
                  src="/assets/img/health/facilities.webp"
                  alt="Medical Excellence"
                  className="img-fluid"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="features-section">
          <motion.div
            className="row g-0"
            whileInView={staggerParent.whileInView}
            viewport={staggerParent.viewport}
            transition={staggerParent.transition}
          >
            <motion.div className="col-lg-4">
              <motion.div
                className="feature-block"
                initial={staggerChild.initial}
                whileInView={staggerChild.whileInView}
                viewport={staggerChild.viewport}
                transition={{ ...staggerChild.transition, delay: 0.2 }}
              >
                <motion.div className="feature-icon">
                  <i className="bi bi-shield-check"></i>
                </motion.div>
                <motion.h3>Advanced Technology</motion.h3>
                <motion.p>
                  State-of-the-art diagnostic equipment and minimally invasive
                  surgical tools for precise, effective treatments.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-4">
              <motion.div
                className="feature-block"
                initial={staggerChild.initial}
                whileInView={staggerChild.whileInView}
                viewport={staggerChild.viewport}
                transition={{ ...staggerChild.transition, delay: 0.3 }}
              >
                <motion.div className="feature-icon">
                  <i className="bi bi-clock"></i>
                </motion.div>
                <motion.h3>24/7 Availability</motion.h3>
                <motion.p>
                  Round-the-clock emergency care and flexible appointment
                  scheduling to fit your busy life.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div className="col-lg-4">
              <motion.div
                className="feature-block"
                initial={staggerChild.initial}
                whileInView={staggerChild.whileInView}
                viewport={staggerChild.viewport}
                transition={{ ...staggerChild.transition, delay: 0.4 }}
              >
                <motion.div className="feature-icon">
                  <i className="bi bi-people"></i>
                </motion.div>
                <motion.h3>Expert Team</motion.h3>
                <motion.p>
                  50+ board-certified specialists across 10+ disciplines, united
                  by a commitment to exceptional patient outcomes.
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="contact-block">
          <motion.div className="row">
            <motion.div
              className="col-lg-8"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={fadeUp.viewport}
              transition={{ ...fadeUp.transition, delay: 0.5 }}
            >
              <motion.div className="contact-content">
                <motion.h2>Need Immediate Medical Assistance?</motion.h2>
                <motion.p>
                  Our emergency response team is available around the clock to
                  provide immediate medical support when you need it most.
                </motion.p>
              </motion.div>
            </motion.div>
            <motion.div
              className="col-lg-4"
              initial={fadeRight.initial}
              whileInView={fadeRight.whileInView}
              viewport={fadeRight.viewport}
              transition={{ ...fadeRight.transition, delay: 0.6 }}
            >
              <motion.div className="contact-actions">
                <a href="tel:+254701694004" className="emergency-call">
                  <i className="bi bi-telephone"></i>
                  <span>+254 701 694 004</span>
                </a>
                <Link href="/contact" className="contact-link">
                  Find Location
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
