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

const values = [
  {
    icon: "bi bi-heart-pulse",
    title: "Compassion",
    text: "Providing care with empathy and understanding for every patient's unique needs and circumstances.",
    delay: 0.1,
  },
  {
    icon: "bi bi-shield-check",
    title: "Excellence",
    text: "Maintaining the highest standards of medical care through continuous learning and innovation.",
    delay: 0.2,
  },
  {
    icon: "bi bi-people",
    title: "Integrity",
    text: "Building trust through honest communication and ethical practices in all our interactions.",
    delay: 0.3,
  },
  {
    icon: "bi bi-lightbulb",
    title: "Innovation",
    text: "Embracing cutting-edge technology and treatments to improve patient outcomes.",
    delay: 0.4,
  },
];

export default function ValuesSection() {
  return (
    <div className="values-section">
      <div className="row">
        <div className="col-lg-12 text-center">
          <motion.h3
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={fadeUp.transition}
          >
            Our Core Values
          </motion.h3>
          <motion.p
            className="section-description"
            initial={fadeUp.initial}
            whileInView={fadeUp.whileInView}
            viewport={fadeUp.viewport}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            These principles guide everything we do in our commitment to exceptional healthcare
          </motion.p>
        </div>
      </div>

      <motion.div
        className="row"
        whileInView={staggerParent.whileInView}
        viewport={staggerParent.viewport}
        transition={staggerParent.transition}
      >
        {values.map((value) => (
          <div
            key={value.title}
            className="col-lg-3 col-md-6"
          >
            <motion.div
              className="value-item"
              initial={staggerChild.initial}
              whileInView={staggerChild.whileInView}
              viewport={staggerChild.viewport}
              transition={{ ...staggerChild.transition, delay: value.delay }}
            >
              <div className="value-icon">
                <i className={value.icon}></i>
              </div>
              <motion.h4>{value.title}</motion.h4>
              <motion.p>{value.text}</motion.p>
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
