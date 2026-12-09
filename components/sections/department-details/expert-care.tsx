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

export default function ExpertCareSection() {
  return (
    <motion.div
      className="expert-care-section"
      initial={fadeRight.initial}
      whileInView={fadeRight.whileInView}
      viewport={fadeRight.viewport}
      transition={{ ...fadeRight.transition, delay: 0.8 }}
    >
      <motion.div className="row align-items-center">
        <motion.div
          className="col-lg-5"
          initial={fadeRight.initial}
          whileInView={fadeRight.whileInView}
          viewport={fadeRight.viewport}
          transition={{ ...fadeRight.transition, delay: 0.9 }}
        >
          <div className="expert-image">
            <img
              src="/assets/img/health/neurology-4.webp"
              alt="Neurological Expert"
              className="img-fluid"
            />
          </div>
        </motion.div>

        <motion.div
          className="col-lg-7"
          initial={fadeLeft.initial}
          whileInView={fadeLeft.whileInView}
          viewport={fadeLeft.viewport}
          transition={{ ...fadeLeft.transition, delay: 0.9 }}
        >
          <motion.div className="expert-content">
            <motion.h3>Leading Neurological Expertise</motion.h3>
            <motion.p className="lead">
              Board-certified neurologists with years of experience in treating
              complex neurological conditions using the latest diagnostic
              technology and evidence-based treatments.
            </motion.p>

            <motion.div className="expertise-list">
              <motion.div className="expertise-item">
                <i className="bi bi-check2"></i>
                <motion.span>
                  Board-certified neurologists and neurosurgeons
                </motion.span>
              </motion.div>
              <motion.div className="expertise-item">
                <i className="bi bi-check2"></i>
                <motion.span>
                  State-of-the-art diagnostic equipment and facilities
                </motion.span>
              </motion.div>
              <motion.div className="expertise-item">
                <i className="bi bi-check2"></i>
                <motion.span>
                  Comprehensive care from diagnosis to rehabilitation
                </motion.span>
              </motion.div>
              <motion.div className="expertise-item">
                <i className="bi bi-check2"></i>
                <motion.span>
                  Personalized treatment plans for every patient
                </motion.span>
              </motion.div>
            </motion.div>

            <motion.div className="contact-info">
              <motion.div className="contact-item">
                <i className="bi bi-telephone"></i>
                <div>
                  <motion.span className="contact-label">
                    Emergency Neurology
                  </motion.span>
                  <motion.span className="contact-value">
                    +254 701 694 004
                  </motion.span>
                </div>
              </motion.div>
              <motion.div className="contact-item">
                <i className="bi bi-calendar-check"></i>
                <div>
                  <motion.span className="contact-label">
                    Appointments
                  </motion.span>
                  <motion.span className="contact-value">
                    Mon - Fri, 8:00 AM - 6:00 PM
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
