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

export default function ContactBlockSection() {
  return (
    <motion.section
      id="contact-block"
      className="contact-block section"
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
        <motion.div className="row">
          <motion.div
            className="col-lg-8"
            initial={fadeLeft.initial}
            whileInView={fadeLeft.whileInView}
            viewport={fadeLeft.viewport}
            transition={{ ...fadeLeft.transition, delay: 0.2 }}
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
            transition={{ ...fadeRight.transition, delay: 0.3 }}
          >
            <motion.div className="contact-actions">
              <a href="tel:5551234567" className="emergency-call">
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
    </motion.section>
  );
}
