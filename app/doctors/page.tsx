"use client";

import Link from "next/link";
import { doctors } from "@/data/doctors";

export default function DoctorsPage() {
  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">Doctors</h1>
                <p className="mb-0">
                  Meet our team of board-certified medical professionals dedicated to providing expert care across all specialties.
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
              <li className="current">Doctors</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="doctors" className="doctors section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {doctors.map((doctor, idx) => (
              <div
                key={doctor.id}
                className="col-lg-3 col-md-6"
                data-aos="fade-up"
                data-aos-delay={100 + idx * 100}
              >
                <div className="doctor-card">
                  <div className="doctor-image">
                    <Link href={`/doctors/${doctor.id}`}>
                      <img src={doctor.image} alt={doctor.name} className="img-fluid" />
                    </Link>
                    <div className="doctor-overlay">
                      <div className="social-links">
                        <a href={`https://linkedin.com`} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                          <i className="bi bi-linkedin"></i>
                        </a>
                        <a href={`mailto:${doctor.email}`} aria-label="Email">
                          <i className="bi bi-envelope"></i>
                        </a>
                        <a href={`tel:${doctor.phone}`} aria-label="Phone">
                          <i className="bi bi-phone"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="doctor-content">
                    <Link href={`/doctors/${doctor.id}`} className="doctor-name-link">
                      <h4>{doctor.name}</h4>
                    </Link>
                    <span className="specialty">{doctor.specialty}</span>
                    <p>{doctor.subSpecialty ? `Specialized in ${doctor.subSpecialty}` : `Expert in ${doctor.specialty}`}</p>
                    <div className="doctor-meta">
                      <div className="experience">
                        <i className="bi bi-award"></i>
                        <span>{doctor.experience}+ Years Experience</span>
                      </div>
                      <div className="department">
                        <i className="bi bi-building"></i>
                        <span>{doctor.hospital}</span>
                      </div>
                    </div>
                    <Link href="/appointment" className="btn-appointment">
                      {doctor.status === "available" ? "Book Appointment" : "Schedule Appointment"}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}