"use client";

import Link from "next/link";

export default function ContactPage() {
  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">Contact</h1>
                <p className="mb-0">
                  Have questions or need assistance? Our team is here to help. Reach out to us through any of the
                  channels below.
                </p>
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
              <li className="current">Contact</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="contact" className="contact section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-5">
            <div className="col-lg-5">
              <div className="contact-info-wrapper">
                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="100">
                  <div className="info-icon">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div className="info-content">
                    <h3>Our Address</h3>
                    <p>123 Medical Center Drive, Nairobi, Kenya</p>
                  </div>
                </div>

                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="200">
                  <div className="info-icon">
                    <i className="bi bi-envelope"></i>
                  </div>
                  <div className="info-content">
                    <h3>Email Address</h3>
                    <p>info@amanicare.co.ke</p>
                    <p>appointments@amanicare.co.ke</p>
                  </div>
                </div>

                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="300">
                  <div className="info-icon">
                    <i className="bi bi-headset"></i>
                  </div>
                  <div className="info-content">
                    <h3>Hours of Operation</h3>
                    <p>Monday-Friday: 8 AM - 6 PM</p>
                    <p>Saturday: 9 AM - 4 PM</p>
                    <p>Sunday: Emergency Only</p>
                  </div>
                </div>

                <div className="contact-info-item" data-aos="fade-up" data-aos-delay="400">
                  <div className="info-icon">
                    <i className="bi bi-telephone"></i>
                  </div>
                  <div className="info-content">
                    <h3>Phone Numbers</h3>
                    <p>+254 701 694 004 (Main)</p>
                    <p>+254 701 694 005 (Emergency)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="contact-form-card" data-aos="fade-up" data-aos-delay="200">
                <h2>Send us a Message</h2>
                <p className="mb-4">Have questions or want to learn more? Reach out to us and our team will get back to you shortly.</p>

                <form action="#" method="post" className="php-email-form">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <input type="text" className="form-control" name="name" id="name" placeholder="Your Name" required />
                    </div>

                    <div className="col-md-6">
                      <input type="email" className="form-control" name="email" id="email" placeholder="Your Email" required />
                    </div>

                    <div className="col-12">
                      <input type="text" className="form-control" name="subject" id="subject" placeholder="Subject" required />
                    </div>

                    <div className="col-12">
                      <textarea className="form-control" name="message" id="message" placeholder="Your Message" rows={6} required></textarea>
                    </div>

                    <div className="col-12">
                      <div className="loading">Loading</div>
                      <div className="error-message"></div>
                      <div className="sent-message">Your message has been sent. Thank you!</div>
                    </div>

                    <div className="col-12">
                      <button type="submit" className="btn btn-submit">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="container-fluid map-container" data-aos="fade-up" data-aos-delay="200">
          <div className="map-overlay"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.841228398776!2d36.817223!3d-1.292066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f173456789abc%3A0xfedcba987654321!2sAmani%20Care%20Medical%20Center!5e0!3m2!1sen!2ske!4v1676961268712!5m2!1sen!2ske"
            width="100%"
            height={500}
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </>
  );
}