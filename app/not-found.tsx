"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">404</h1>
                <p className="mb-0">
                  The page you're looking for doesn't exist or has been moved. Let us
                  help you find what you need.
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
              <li className="current">404</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="error-404" className="error-404 section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="error-number" data-aos="zoom-in" data-aos-delay="200">
                404
              </div>
              <h1 className="error-title" data-aos="fade-up" data-aos-delay="300">
                Page Not Found
              </h1>
              <p className="error-description" data-aos="fade-up" data-aos-delay="400">
                The page you are looking for might have been removed, had its name
                changed, or is temporarily unavailable.
              </p>
              <div className="error-actions" data-aos="fade-up" data-aos-delay="500">
                <Link href="/" className="btn-primary">
                  <i className="bi bi-house" /> Back to Home
                </Link>
                <Link href="/contact" className="btn-secondary">
                  <i className="bi bi-search" /> Contact Support
                </Link>
              </div>
            </div>
          </div>

          <div className="row justify-content-center mt-5">
            <div className="col-lg-10">
              <div className="helpful-links" data-aos="fade-up" data-aos-delay="600">
                <h3>You might be looking for:</h3>
                <div className="links-grid">
                  <Link href="/about" className="link-item">
                    <i className="bi bi-info-circle" />
                    <span>About Us</span>
                  </Link>
                  <Link href="/contact" className="link-item">
                    <i className="bi bi-telephone" />
                    <span>Contact</span>
                  </Link>
                  <Link href="/services" className="link-item">
                    <i className="bi bi-grid-3x3-gap" />
                    <span>Services</span>
                  </Link>
                  <Link href="/departments" className="link-item">
                    <i className="bi bi-journal-text" />
                    <span>Departments</span>
                  </Link>
                  <Link href="/faq" className="link-item">
                    <i className="bi bi-question-circle" />
                    <span>FAQ</span>
                  </Link>
                  <Link href="/privacy" className="link-item">
                    <i className="bi bi-shield-check" />
                    <span>Privacy Policy</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}