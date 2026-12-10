"use client";

import { featuredTestimonials, testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">Testimonials</h1>
                <p className="mb-0">
                  Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo
                  odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum
                  debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat
                  ipsum dolorem.
                </p>
              </div>
            </div>
          </div>
        </div>
        <nav className="breadcrumbs">
          <div className="container">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li className="current">Testimonials</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="featured-testimonials" className="featured-testimonials section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="testimonials-14 swiper init-swiper">
            <script
              type="application/json"
              className="swiper-config"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  loop: true,
                  speed: 600,
                  autoplay: {
                    delay: 5000,
                  },
                  slidesPerView: 3,
                  spaceBetween: 24,
                  pagination: {
                    el: ".swiper-pagination",
                    type: "bullets",
                    clickable: true,
                  },
                  breakpoints: {
                    320: {
                      slidesPerView: 1,
                      spaceBetween: 16,
                    },
                    768: {
                      slidesPerView: 2,
                      spaceBetween: 24,
                    },
                    1200: {
                      slidesPerView: 3,
                      spaceBetween: 24,
                    },
                  },
                }),
              }}
            />
            <div className="swiper-wrapper">
              {featuredTestimonials.map((item) => (
                <div key={item.id} className="swiper-slide">
                  <div className="testimonial-item">
                    <div className="stars">
                      {Array.from({ length: item.stars }).map((_, i) => (
                        <i key={i} className="bi bi-star-fill" />
                      ))}
                    </div>
                    <p>{item.text}</p>
                    <div className="profile">
                      <img
                        src={item.image}
                        className="testimonial-img"
                        alt=""
                        loading="lazy"
                      />
                      <div className="info">
                        <h4>
                          {item.name}{" "}
                          <i className="bi bi-patch-check-fill" />
                        </h4>
                        <span>{item.handle}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" />
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-4">
            {testimonials.map((item, index) => (
              <div
                key={item.id}
                className="col-lg-6"
                data-aos="fade-up"
                data-aos-delay={(index + 1) * 100}
              >
                <div className="testimonial-item">
                  <div className="stars">
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <i key={i} className="bi bi-star-fill" />
                    ))}
                  </div>
                  <p>{item.text}</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-author">
                      <img
                        src={item.image}
                        alt="Author"
                        className="img-fluid rounded-circle"
                        loading="lazy"
                      />
                      <div>
                        <h5>{item.name}</h5>
                        <span>{item.role}</span>
                      </div>
                    </div>
                    <div className="quote-icon">
                      <i className="bi bi-quote" />
                    </div>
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