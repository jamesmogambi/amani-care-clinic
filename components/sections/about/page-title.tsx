"use client";

import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

export default function AboutPageTitle() {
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
                About
              </motion.h1>
              <motion.p
                className="mb-0"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.1 }}
              >
                Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint
                voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus
                dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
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
            <li className="current">About</li>
          </ol>
        </div>
      </nav>
    </div>
  );
}
