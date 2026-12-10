"use client";

import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

export default function ServicesPageTitle() {
  return (
    <div className="page-title">
      <div className="heading">
        <div className="container">
          <div className="row d-flex justify-content-center text-center">
            <div className="col-lg-8">
              <motion.h1
                className="heading-title"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={fadeUp.transition}
              >
                Our Medical Services
              </motion.h1>
              <motion.p
                className="mb-0"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.1 }}
              >
                Comprehensive healthcare services delivered by board-certified specialists using
                state-of-the-art technology. From preventive care to advanced treatments, we support
                your health at every stage of life.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
      <nav className="breadcrumbs">
        <div className="container">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li className="current">Services</li>
          </ol>
        </div>
      </nav>
    </div>
  );
}
