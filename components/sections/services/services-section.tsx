"use client";

import Link from "next/link";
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

const services = [
  {
    image: "/assets/img/health/cardiology-1.jpg",
    overlayIcon: "bi bi-heart-pulse",
    title: "Cardiology",
    description:
      "Comprehensive heart care including diagnostics, preventive screenings, and advanced treatment for cardiovascular conditions.",
    features: [
      "EKG & Stress Testing",
      "Echocardiography",
      "Heart Failure Management",
      "Hypertension Care",
    ],
    link: "/service-details",
  },
  {
    image: "/assets/img/health/neurology-4.jpg",
    overlayIcon: "bi bi-brain",
    title: "Neurology",
    description:
      "Expert diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system, from migraines to stroke.",
    features: [
      "Epilepsy Treatment",
      "Stroke Prevention",
      "Movement Disorders",
      "Sleep Disorders",
    ],
    link: "/department-details",
  },
  {
    image: "/assets/img/health/orthopedics-1.webp",
    overlayIcon: "bi bi-bone",
    title: "Orthopedics",
    description:
      "Specialized care for bones, joints, and muscles including sports injuries, arthritis, and joint replacement surgery.",
    features: [
      "Joint Replacement",
      "Sports Medicine",
      "Arthritis Care",
      "Fracture Treatment",
    ],
    link: "/service-details",
  },
  {
    image: "/assets/img/health/peditrican.jpg",
    overlayIcon: "bi bi-child",
    title: "Pediatrics",
    description:
      "Gentle, comprehensive care for infants, children, and adolescents including wellness exams, immunizations, and developmental support.",
    features: [
      "Well-Child Exams",
      "Vaccinations",
      "Developmental Screening",
      "Acute Illness Care",
    ],
    link: "/service-details",
  },
  {
    image: "/assets/img/health/dermatology.jpg",
    overlayIcon: "bi bi-bandaid",
    title: "Dermatology",
    description:
      "Advanced skin, hair, and nail care including acne treatment, skin cancer screening, and cosmetic dermatology services.",
    features: [
      "Acne Treatment",
      "Skin Cancer Screening",
      "Eczema Care",
      "Cosmetic Procedures",
    ],
    link: "/service-details",
  },
  {
    image: "/assets/img/health/oncologist.jpg",
    overlayIcon: "bi bi-shield-check",
    title: "Oncology",
    description:
      "Compassionate cancer care including diagnosis, chemotherapy, radiation therapy, and supportive survivorship programs.",
    features: [
      "Chemotherapy",
      "Radiation Therapy",
      "Cancer Screening",
      "Palliative Care",
    ],
    link: "/service-details",
  },
];

export default function ServicesSection() {
  return (
    <motion.section
      className="services section"
      initial={fadeUp.initial}
      whileInView={fadeUp.whileInView}
      viewport={fadeUp.viewport}
      transition={fadeUp.transition}
    >
      <div className="container">
        <motion.div className="row gy-4">
          {services.map((service) => (
            <motion.div
              key={service.title}
              className="col-lg-4 col-md-6"
              initial={staggerChild.initial}
              whileInView={staggerChild.whileInView}
              viewport={staggerChild.viewport}
              transition={{
                ...staggerChild.transition,
                delay: services.indexOf(service) * 0.1,
              }}
            >
              <motion.div
                className="service-item"
                whileInView={staggerParent.whileInView}
                viewport={staggerParent.viewport}
                transition={staggerParent.transition}
              >
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="img-fluid"
                    loading="lazy"
                  />
                  <div className="service-overlay">
                    <i className={service.overlayIcon}></i>
                  </div>
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-features">
                    {service.features.map((feature) => (
                      <div key={feature} className="feature-item">
                        <i className="bi bi-check2"></i>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link href={service.link} className="service-btn">
                    Learn More <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
