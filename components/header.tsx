import Link from "next/link";

export default function Header() {
  return (
    <header id="header" className="header fixed-top">
      <div className="topbar d-flex align-items-center dark-background">
        <div className="container d-flex justify-content-center justify-content-md-between">
          <div className="contact-info d-flex align-items-center">
            <i className="bi bi-envelope d-flex align-items-center">
              <a href="mailto:contact@example.com">contact@amanicare.com</a>
            </i>
            <i className="bi bi-phone d-flex align-items-center ms-4">
              <span>+254 701 694 004</span>
            </i>
          </div>
          <div className="social-links d-none d-md-flex align-items-center">
            <a href="#!" className="twitter">
              <i className="bi bi-twitter-x"></i>
            </a>
            <a href="#!" className="facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#!" className="instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#!" className="linkedin">
              <i className="bi bi-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="branding d-flex align-items-center">
        <div className="container position-relative d-flex align-items-center justify-content-between">
          <Link href="/" className="logo d-flex align-items-center">
            <img
              src="/assets/img/logos/logo.svg"
              alt="Clinic"
              className="logo-img"
              width="237"
              height="88"
            />
          </Link>

          <nav id="navmenu" className="navmenu">
            <ul>
              <li>
                <Link href="/" className="active">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/departments">Departments</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/doctors">Doctors</Link>
              </li>
              <li className="dropdown">
                <a href="#">
                  <span>Others</span>{" "}
                  <i className="bi bi-chevron-down toggle-dropdown"></i>
                </a>
                <ul>
                  {/* <li>
                    <Link href="/department-details">Department Details</Link>
                  </li>
                  <li>
                    <Link href="/service-details">Service Details</Link>
                  </li>
                  <li>
                    <Link href="/appointment">Appointment</Link>
                  </li> */}
                  <li>
                    <Link href="/appointment">Appointment</Link>
                  </li>
                  <li>
                    <Link href="/testimonials">Testimonials</Link>
                  </li>
                  <li>
                    <Link href="/faq">Frequently Asked Questions</Link>
                  </li>
                  <li>
                    <Link href="/gallery">Gallery</Link>
                  </li>
                  <li>
                    <Link href="/terms">Terms</Link>
                  </li>
                  <li>
                    <Link href="/privacy">Privacy</Link>
                  </li>
                  {/* <li>
                    <Link href="/404">404</Link>
                  </li> */}
                </ul>
              </li>
              {/* <li className="dropdown">
                <a href="#">
                  <span>Dropdown</span>{" "}
                  <i className="bi bi-chevron-down toggle-dropdown"></i>
                </a>
                <ul>
                  <li>
                    <Link href="#">Dropdown 1</Link>
                  </li>
                  <li className="dropdown">
                    <a href="#">
                      <span>Deep Dropdown</span>{" "}
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </a>
                    <ul>
                      <li>
                        <Link href="#">Deep Dropdown 1</Link>
                      </li>
                      <li>
                        <Link href="#">Deep Dropdown 2</Link>
                      </li>
                      <li>
                        <Link href="#">Deep Dropdown 3</Link>
                      </li>
                      <li>
                        <Link href="#">Deep Dropdown 4</Link>
                      </li>
                      <li>
                        <Link href="#">Deep Dropdown 5</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="#">Dropdown 2</Link>
                  </li>
                  <li>
                    <Link href="#">Dropdown 3</Link>
                  </li>
                  <li>
                    <Link href="#">Dropdown 4</Link>
                  </li>
                </ul>
              </li> */}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
            <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
          </nav>
        </div>
      </div>
    </header>
  );
}
