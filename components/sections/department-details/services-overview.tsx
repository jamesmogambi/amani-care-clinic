"use client";

import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

const services = [
  {
    icon: "bi bi-lightning-charge",
    title: "Epilepsy Treatment",
    text: "Comprehensive epilepsy care including seizure diagnosis, medication management, and advanced treatment options for adults and children.",
    delay: 0.5,
  },
  {
    icon: "bi bi-search",
    title: "Diagnostic Imaging",
    text: "State-of-the-art MRI, CT scans, and EEG testing to accurately diagnose neurological conditions and guide treatment planning.",
    delay: 0.55,
  },
  {
    icon: "bi bi-heart-pulse",
    title: "Stroke Prevention",
    text: "Expert stroke risk assessment, preventive care, and rapid intervention to protect brain health and improve long-term outcomes.",
    delay: 0.6,
  },
  {
    icon: "bi bi-person-gear",
    title: "Movement Disorders",
    text: "Specialized treatment for Parkinson's disease, tremors, dystonia, and other movement disorders with personalized care plans.",
    delay: 0.65,
  },
  {
    icon: "bi bi-moon",
    title: "Sleep Disorders",
    text: "Comprehensive sleep medicine services including sleep studies and treatment for insomnia, sleep apnea, and other sleep-related conditions.",
    delay: 0.7,
  },
  {
    icon: "bi bi-shield-check",
    title: "Memory Care",
    text: "Expert evaluation and management of memory disorders including Alzheimer's disease, dementia, and cognitive impairment.",
    delay: 0.75,
  },
];

export default function ServicesOverview() {
  return (
    <motion.div
      className="services-overview"
      initial={fadeUp.initial}
      whileInView={fadeUp.whileInView}
      viewport={fadeUp.viewport}
      transition={{ ...fadeUp.transition, delay: 0.4 }}
    >
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <motion.div className="overview-header">
            <motion.h3>Our Neurological Services</motion.h3>
            <motion.p>
              Comprehensive neurological care covering diagnosis, treatment, and ongoing management of all major neurological conditions.
            </motion.p>
          </motion.div>
        </div>
      </div>

      <motion.div className="row gy-4 services-grid">
        {services.map((service) => (
          <motion.div
            key={service.title}
            className="col-lg-4 col-md-6"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: service.delay }}
          >
            <motion.div className="service-item">
              <motion.div className="service-icon">
                <i className={service.icon}></i>
              </motion.div>
              <motion.h4>{service.title}</motion.h4>
              <motion.p>{service.text}</motion.p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
