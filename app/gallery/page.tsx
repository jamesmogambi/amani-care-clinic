"use client";

import Link from "next/link";

const galleryItems = [
  {
    id: 1,
    image: "/assets/img/gallery/gallery-1.jpg",
    title: "Modern Reception Area",
    category: "Facilities",
  },
  {
    id: 2,
    image: "/assets/img/gallery/gallery-2.jpg",
    title: "State-of-the-Art Operating Room",
    category: "Facilities",
  },
  {
    id: 3,
    image: "/assets/img/gallery/gallery-3.jpg",
    title: "Comfortable Patient Rooms",
    category: "Patient Care",
  },
  {
    id: 4,
    image: "/assets/img/gallery/gallery-9.jpg",
    title: "Advanced Diagnostic Imaging",
    category: "Technology",
  },
  {
    id: 5,
    image: "/assets/img/gallery/cardiology-2.jpg",
    title: "Pediatric Play Area",
    category: "Patient Care",
  },
  {
    id: 6,
    image: "/assets/img/gallery/gallery-6.jpg",
    title: "Emergency Department",
    category: "Facilities",
  },
  {
    id: 7,
    image: "/assets/img/gallery/gallery-7.jpg",
    title: "Rehabilitation Center",
    category: "Patient Care",
  },
  {
    id: 8,
    image: "/assets/img/gallery/gallery-8.jpg",
    title: "Pharmacy & Lab Services",
    category: "Services",
  },
];

export default function GalleryPage() {
  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">Gallery</h1>
                <p className="mb-0">
                  Explore our modern medical facilities, advanced technology,
                  and patient-centered spaces designed for exceptional care.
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
              <li className="current">Gallery</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="gallery" className="gallery section">
        <div
          className="container-fluid"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="row gy-4 justify-content-center">
            {galleryItems.map((item) => (
              <div key={item.id} className="col-xl-3 col-lg-4 col-md-6">
                <div className="gallery-item h-100">
                  <img
                    src={item.image}
                    className="img-fluid"
                    alt={item.title}
                  />
                  <div className="gallery-links d-flex align-items-center justify-content-center">
                    <a
                      href={item.image}
                      title={item.title}
                      className="glightbox preview-link"
                    >
                      <i className="bi bi-arrows-angle-expand"></i>
                    </a>
                    <a href="#!" className="details-link">
                      <i className="bi bi-link-45deg"></i>
                    </a>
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
