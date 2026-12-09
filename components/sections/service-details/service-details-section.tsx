"use client";

import { motion } from "motion/react";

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

export default function ServiceDetailsSection() {
  return (
    <motion.section
      id="service-details-2"
      className="service-details-2 section"
      initial={fadeUp.initial}
      whileInView={fadeUp.whileInView}
      viewport={fadeUp.viewport}
      transition={fadeUp.transition}
    >
      <div className="container">
        {/* Service Header (centered full width) */}
        <motion.div
          className="row"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={fadeUp.transition}
        >
          <motion.div className="col-lg-8 mx-auto text-center mb-5">
            <div className="service-header">
              <div className="service-category">
                <span>Advanced Neurology</span>
              </div>
              <motion.h2>Comprehensive Neurological Care Services</motion.h2>
              <motion.p className="lead">
                Expert diagnosis and treatment for complex neurological
                conditions using state-of-the-art technology
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        {/* Service Details + Visual */}
        <motion.div className="row gy-4 align-items-center">
          <motion.div
            className="col-lg-5"
            initial={staggerChild.initial}
            whileInView={staggerChild.whileInView}
            viewport={staggerChild.viewport}
            transition={staggerChild.transition}
          >
            <div className="service-details">
              <motion.div className="detail-item">
                <div className="icon-wrapper">
                  <i className="bi bi-activity"></i>
                </div>
                <div className="content">
                  <motion.h4>Neurological Assessment</motion.h4>
                  <motion.p>
                    Comprehensive evaluation of brain, spinal cord, and nervous
                    system function using advanced diagnostic tools to identify
                    neurological conditions early.
                  </motion.p>
                </div>
              </motion.div>

              <motion.div className="detail-item">
                <div className="icon-wrapper">
                  <i className="bi bi-diagram-2"></i>
                </div>
                <div className="content">
                  <motion.h4>Brain Imaging &amp; Diagnosis</motion.h4>
                  <motion.p>
                    State-of-the-art MRI, CT scans, and EEG testing to
                    accurately diagnose neurological conditions and guide
                    personalized treatment planning.
                  </motion.p>
                </div>
              </motion.div>

              <motion.div className="detail-item">
                <div className="icon-wrapper">
                  <i className="bi bi-prescription2"></i>
                </div>
                <div className="content">
                  <motion.h4>Treatment Planning</motion.h4>
                  <motion.p>
                    Individualized treatment plans combining medication
                    management, therapy referrals, and lifestyle recommendations
                    for long-term neurological health.
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-7"
            initial={staggerChild.initial}
            whileInView={staggerChild.whileInView}
            viewport={staggerChild.viewport}
            transition={{ ...staggerChild.transition, delay: 0.12 }}
          >
            <div className="service-visual">
              <img
                src="/assets/img/health/oncologist.jpg"
                alt="Neurology Services"
                className="img-fluid"
                loading="lazy"
              />
              <div className="visual-overlay">
                <div className="stats-card">
                  <div className="stat">
                    <span className="number">95%</span>
                    <span className="label">Success Rate</span>
                  </div>
                  <div className="stat">
                    <span className="number">24/7</span>
                    <span className="label">Emergency Care</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Service Overview */}
        <motion.div className="row gy-4 mt-5">
          <motion.div className="col-12">
            <div className="service-overview">
              <div className="row align-items-center">
                <motion.div className="col-lg-6">
                  <motion.h3>Why Choose Our Neurology Department</motion.h3>
                  <motion.p>
                    Our neurology department provides expert care for disorders
                    affecting the brain, spinal cord, and peripheral nervous
                    system. From initial diagnosis through ongoing management,
                    our board-certified specialists deliver personalized,
                    evidence-based treatment using the latest medical
                    technology.
                  </motion.p>

                  <div className="features-grid">
                    <div className="feature">
                      <i className="bi bi-award"></i>
                      <span>Board Certified Specialists</span>
                    </div>
                    <div className="feature">
                      <i className="bi bi-clock-history"></i>
                      <span>Same Day Appointments</span>
                    </div>
                    <div className="feature">
                      <i className="bi bi-shield-plus"></i>
                      <span>Advanced Treatment Options</span>
                    </div>
                    <div className="feature">
                      <i className="bi bi-heart-pulse"></i>
                      <span>Patient-Centered Care</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div className="col-lg-6">
                  <div className="treatment-areas">
                    <motion.h4>Conditions We Treat</motion.h4>
                    <div className="condition-tags">
                      <span className="tag">Stroke Recovery</span>
                      <span className="tag">Epilepsy Management</span>
                      <span className="tag">Memory Disorders</span>
                      <span className="tag">Headache Disorders</span>
                      <span className="tag">Movement Disorders</span>
                      <span className="tag">Peripheral Neuropathy</span>
                      <span className="tag">Multiple Sclerosis</span>
                      <span className="tag">Parkinson's Disease</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Action Cards */}
        <motion.div className="row gy-4 mt-5">
          <motion.div className="col-lg-4">
            <motion.div
              className="action-card primary"
              initial={staggerChild.initial}
              whileInView={staggerChild.whileInView}
              viewport={staggerChild.viewport}
              transition={staggerChild.transition}
            >
              <div className="card-header">
                <i className="bi bi-calendar-check"></i>
                <motion.h4>Schedule Consultation</motion.h4>
              </div>
              <motion.p>
                Book your neurological evaluation with our expert team
              </motion.p>
              <div className="card-footer">
                <a href="#!" className="btn-action">
                  Book Now
                </a>
                <span className="availability">Next available: Tomorrow</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="col-lg-4">
            <motion.div
              className="action-card secondary"
              initial={staggerChild.initial}
              whileInView={staggerChild.whileInView}
              viewport={staggerChild.viewport}
              transition={{ ...staggerChild.transition, delay: 0.12 }}
            >
              <div className="card-header">
                <i className="bi bi-telephone"></i>
                <motion.h4>Emergency Consultation</motion.h4>
              </div>
              <motion.p>
                24/7 neurological emergency support and rapid response
              </motion.p>
              <div className="card-footer">
                <a href="tel:+15551234567" className="btn-action">
                  Call Now
                </a>
                <span className="availability">+254 701 694 004</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="col-lg-4">
            <motion.div
              className="action-card tertiary"
              initial={staggerChild.initial}
              whileInView={staggerChild.whileInView}
              viewport={staggerChild.viewport}
              transition={{ ...staggerChild.transition, delay: 0.24 }}
            >
              <div className="card-header">
                <i className="bi bi-file-text"></i>
                <motion.h4>Get Second Opinion</motion.h4>
              </div>
              <motion.p>
                Expert review of existing diagnoses and treatment plans
              </motion.p>
              <div className="card-footer">
                <a href="#!" className="btn-action">
                  Request Review
                </a>
                <span className="availability">Response within 48h</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
