"use client";

import { useState } from "react";
import Link from "next/link";
import { departments, departmentCards } from "@/data/departments";

export default function DepartmentsPage() {
  const [activeTab, setActiveTab] = useState("neurology");

  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">Departments</h1>
                <p className="mb-0">
                  Explore our specialized medical departments, each staffed by expert physicians and equipped with
                  advanced technology to provide comprehensive healthcare services.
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
              <li className="current">Departments</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="departments-tabs" className="departments-tabs section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="medical-specialties">
            <div className="row">
              <div className="col-12">
                <div className="specialty-navigation">
                  <div
                    className="nav nav-pills d-flex"
                    id="specialty-tabs"
                    role="tablist"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    {departments.map((dept, idx) => (
                      <a
                        key={dept.id}
                        className={`nav-link department-tab ${activeTab === dept.id ? "active" : ""}`}
                        id={`${dept.id}-tab`}
                        role="tab"
                        aria-controls={`departments-tabs-${dept.id}`}
                        aria-selected={activeTab === dept.id}
                        onClick={() => setActiveTab(dept.id)}
                        data-aos="fade-up"
                        data-aos-delay={100 + idx * 50}
                      >
                        {dept.shortName}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div
                  className="tab-content department-content"
                  id="specialty-content"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  {departments.map((dept) => (
                    <div
                      key={dept.id}
                      className={`tab-pane fade ${activeTab === dept.id ? "show active" : ""}`}
                      id={`departments-tabs-${dept.id}`}
                      role="tabpanel"
                      aria-labelledby={`${dept.id}-tab`}
                    >
                      <div className="row department-layout">
                        <div className="col-lg-4 order-lg-2">
                          <div className="department-image">
                            <img src={dept.image} alt={`${dept.shortName} Department`} className="img-fluid" />
                          </div>
                        </div>
                        <div className="col-lg-8 order-lg-1">
                          <div className="department-info">
                            <h2 className="department-title">{dept.name}</h2>
                            <p className="department-description">{dept.description}</p>

                            <div className="row mt-4">
                              {dept.services.map((service, idx) => (
                                <div key={service.title} className="col-md-6">
                                  <div className="service-item">
                                    <div className="service-icon">
                                      <i className={service.icon}></i>
                                    </div>
                                    <div className="service-content">
                                      <h4>{service.title}</h4>
                                      <p>{service.description}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="departments" className="departments section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-5">
            {departmentCards.map((dept, idx) => (
              <div
                key={dept.id}
                className="col-lg-4 col-md-6"
                data-aos="fade-up"
                data-aos-delay={100 + (idx % 3) * 100}
              >
                <div className="department-card">
                  <div className="department-icon">
                    <i className={dept.icon}></i>
                  </div>
                  <div className="department-image">
                    <img src={dept.image} alt={`${dept.name} Department`} className="img-fluid" />
                  </div>
                  <div className="department-content">
                    <h3>{dept.name}</h3>
                    <p>{dept.description}</p>
                    <Link href={`/department-details`} className="learn-more">
                      <span>Learn More</span>
                      <i className="bi bi-arrow-right"></i>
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