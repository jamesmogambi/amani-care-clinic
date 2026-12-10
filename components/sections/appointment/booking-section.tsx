"use client";

import { motion } from "motion/react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

export default function BookingSection() {
  return (
    <section id="appointmnet" className="appointmnet section">
      <div className="container">
        <motion.div
          className="row"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={fadeUp.viewport}
          transition={fadeUp.transition}
        >
          <div className="col-lg-8 mx-auto">
            <div className="booking-wrapper">
              <motion.div
                className="booking-header text-center"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.2 }}
              >
                <motion.h2>Schedule Your Appointment</motion.h2>
                <motion.p>
                  Book your medical appointment in just a few simple steps. Our experienced healthcare professionals
                  are ready to provide you with the best care possible.
                </motion.p>
              </motion.div>

              <motion.div
                className="booking-steps"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.3 }}
              >
                <div className="step">
                  <div className="step-icon">
                    <i className="bi bi-calendar-check"></i>
                  </div>
                  <div className="step-content">
                    <motion.h4>Select Service</motion.h4>
                    <motion.p>Choose the medical service you need</motion.p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-icon">
                    <i className="bi bi-clock"></i>
                  </div>
                  <div className="step-content">
                    <motion.h4>Pick Date &amp; Time</motion.h4>
                    <motion.p>Select your preferred appointment slot</motion.p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-icon">
                    <i className="bi bi-person-check"></i>
                  </div>
                  <div className="step-content">
                    <motion.h4>Confirm Details</motion.h4>
                    <motion.p>Provide your information and confirm</motion.p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="appointment-form"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.4 }}
              >
                <form action="/api/book-appointment" method="post" className="php-email-form">
                  <div className="row gy-4">
                    <div className="col-md-6">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Full Name"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email Address"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="Phone Number"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <select name="department" className="form-select" required>
                        <option value="">Select Department</option>
                        <option value="general">General Consultation</option>
                        <option value="cardiology">Cardiology</option>
                        <option value="neurology">Neurology</option>
                        <option value="orthopedics">Orthopedics</option>
                        <option value="pediatrics">Pediatrics</option>
                        <option value="dermatology">Dermatology</option>
                        <option value="oncology">Oncology</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <input type="date" name="date" className="form-control" required />
                    </div>
                    <div className="col-md-6">
                      <select name="doctor" className="form-select" required>
                        <option value="">Select Doctor</option>
                        <option value="dr-sarah-johnson">Dr. Sarah Johnson</option>
                        <option value="dr-michael-chen">Dr. Michael Chen</option>
                        <option value="dr-emily-davis">Dr. Emily Davis</option>
                        <option value="dr-robert-smith">Dr. Robert Smith</option>
                        <option value="dr-lisa-brown">Dr. Lisa Brown</option>
                        <option value="dr-david-wilson">Dr. David Wilson</option>
                        <option value="dr-maria-rodriguez">Dr. Maria Rodriguez</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <textarea
                        name="message"
                        className="form-control"
                        rows={4}
                        placeholder="Additional notes or symptoms (optional)"
                      />
                    </div>
                    <div className="col-12">
                      <div className="loading">Loading</div>
                      <div className="error-message"></div>
                      <div className="sent-message">
                        Your appointment has been scheduled. Thank you!
                      </div>
                      <button type="submit" className="btn-book">
                        Book Appointment Now
                      </button>
                    </div>
                  </div>
                </form>
              </motion.div>

              <motion.div
                className="emergency-info"
                initial={fadeUp.initial}
                whileInView={fadeUp.whileInView}
                viewport={fadeUp.viewport}
                transition={{ ...fadeUp.transition, delay: 0.5 }}
              >
                <motion.p>
                  <i className="bi bi-exclamation-triangle"></i> For medical emergencies, please call{" "}
                  <strong>911</strong> or go to the nearest emergency room.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
