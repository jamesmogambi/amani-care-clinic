"use client";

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

const certifications = [
  { src: "/assets/img/clients/clients-1.webp", alt: "Healthcare certification", delay: 0.1 },
  { src: "/assets/img/clients/clients-2.webp", alt: "Medical accreditation", delay: 0.2 },
  { src: "/assets/img/clients/clients-3.webp", alt: "Healthcare certification", delay: 0.3 },
  { src: "/assets/img/clients/clients-4.webp", alt: "Medical certification", delay: 0.4 },
  { src: "/assets/img/clients/clients-5.webp", alt: "Healthcare accreditation", delay: 0.5 },
];

export default function CertificationsSection() {
  return (
    <div className="certifications-section">
      <div className="row">
        <div className="col-lg-12 text-center">
          <motion.h3
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={fadeUp.transition}
          >
            Accreditations &amp; Certifications
          </motion.h3>
          <motion.p
            className="section-description"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            Recognized by leading healthcare organizations for our commitment to quality care
          </motion.p>
        </div>
      </div>

      <div className="row justify-content-center">
        {certifications.map((cert) => (
          <div
            key={cert.alt}
            className="col-lg-2 col-md-3 col-sm-4 col-6"
          >
            <motion.div
              className="certification-item"
              initial={zoomIn.initial}
              whileInView={zoomIn.whileInView}
              viewport={zoomIn.viewport}
              transition={{ ...zoomIn.transition, delay: cert.delay }}
            >
              <img src={cert.src} className="img-fluid" alt={cert.alt} />
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
