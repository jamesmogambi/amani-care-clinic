"use client";

import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

export default function AppointmentPageTitle() {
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
                Appointment
              </motion.h1>
                <motion.p
                  className="mb-0"
                  initial={fadeUp.initial}
                  whileInView={fadeUp.whileInView}
                  viewport={fadeUp.viewport}
                  transition={{ ...fadeUp.transition, delay: 0.1 }}
                >
                  Compassionate, expert care using cutting-edge medical technology.
                  <br />
                  Personalized treatment plans from board-certified specialists tailored to your unique needs.
                  <br />
                  The highest standards of healthcare for you and your family.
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
            <li className="current">Appointment</li>
          </ol>
        </div>
      </nav>
    </div>
  );
}
