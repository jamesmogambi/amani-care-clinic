import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer" className="footer-16 footer position-relative">
      <div className="container">
        <div className="footer-main">
          <div className="row align-items-start">
            <div className="col-lg-5">
              <div className="brand-section">
                <Link href="/" className="logo d-flex align-items-center mb-4">
                  <img
                    src="/assets/img/logos/logo.svg"
                    alt="Clinic"
                    className="logo-img"
                    width="237"
                    height="88"
                  />
                </Link>
                <p className="brand-description">
                  Amani Care is a leading healthcare provider committed to
                  delivering exceptional medical services with compassion and
                  excellence. Your health is our priority.
                </p>
                <div className="contact-info mt-5">
                  <div className="contact-item">
                    <i className="bi bi-geo-alt"></i>
                    <span>123 Medical Center Drive, Nairobi, Kenya</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-telephone"></i>
                    <span>+254 701 694 004</span>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-envelope"></i>
                    <span>info@amanicare.co.ke</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="footer-nav-wrapper">
                <div className="row">
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>About Us</h6>
                      <nav className="footer-nav">
                        <Link href="/about">Our Story</Link>
                        <Link href="/about">Mission & Values</Link>
                        <Link href="/about">Leadership Team</Link>
                        <Link href="/about">Accreditations</Link>
                        <Link href="/about">Careers</Link>
                      </nav>
                    </div>
                  </div>
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Our Services</h6>
                      <nav className="footer-nav">
                        <Link href="/departments">Departments</Link>
                        <Link href="/services">Medical Services</Link>
                        <Link href="/doctors">Find a Doctor</Link>
                        <Link href="/appointment">Book Appointment</Link>
                        <Link href="/services">Emergency Care</Link>
                      </nav>
                    </div>
                  </div>
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Patient Resources</h6>
                      <nav className="footer-nav">
                        <Link href="/contact">Contact Us</Link>
                        <Link href="/faq">FAQs</Link>
                        <Link href="/services">Insurance Partners</Link>
                        <Link href="/services">Patient Portal</Link>
                        <Link href="/terms">Patient Rights</Link>
                      </nav>
                    </div>
                  </div>
                  <div className="col-6 col-lg-3">
                    <div className="nav-column">
                      <h6>Quick Links</h6>
                      <nav className="footer-nav">
                        <Link href="/">Home</Link>
                        <Link href="/departments">Departments</Link>
                        <Link href="/doctors">Doctors</Link>
                        <Link href="/appointment">Appointments</Link>
                        <Link href="/contact">Contact</Link>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <div className="bottom-content">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="copyright">
                    <p>
                      © <span className="sitename">Amani Care</span>. All rights
                      reserved.
                    </p>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="legal-links">
                    <Link href="/privacy">Privacy Policy</Link>
                    <Link href="/terms">Terms of Service</Link>
                    <Link href="/terms">Cookie Policy</Link>
                    <div className="credits">
                      Designed by{" "}
                      <a href="https://bootstrapmade.com/">BootstrapMade</a>.
                      {/* Distributed by{" "} */}
                      {/* <a href="https://themewagon.com" target="_blank" rel="noopener noreferrer">
                        ThemeWagon
                      </a> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
