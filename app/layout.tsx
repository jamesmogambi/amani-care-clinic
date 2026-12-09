import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";

export const metadata: Metadata = {
  title: "Clinic - Healthcare Bootstrap Template",
  description: "Excellence in Healthcare With Compassionate Care",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />

        <link rel="icon" href="/assets/img/logos/favicon.ico" sizes="any" />
        <link rel="icon" href="/assets/img/logos/favicon-32.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/assets/img/logos/favicon-16.png" sizes="16x16" type="image/png" />
        <link rel="apple-touch-icon" href="/assets/img/logos/apple-touch-icon.png" />

        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&family=Montserrat:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap"
          rel="stylesheet"
        />

        <link href="/assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet" />
        <link href="/assets/vendor/glightbox/css/glightbox.min.css" rel="stylesheet" />
        <link href="/assets/vendor/fontawesome-free/css/all.min.css" rel="stylesheet" />
        <link href="/assets/vendor/swiper/swiper-bundle.min.css" rel="stylesheet" />

        <link href="/assets/css/main.css" rel="stylesheet" />

        <style>{`
          .header .logo img {
            max-height: 40px;
            width: auto;
          }
          .footer-16 .brand-section .logo img {
            max-width: 180px;
            height: auto;
          }
          @media (min-width: 992px) {
            .header .logo img {
              max-height: 56px;
            }
            .footer-16 .brand-section .logo img {
              max-width: 220px;
            }
          }
        `}</style>
      </head>
      <body className="index-page">
        <Header />
        {children}
        <Footer />

        <a href="#!" id="scroll-top" className="scroll-top d-flex align-items-center justify-content-center">
          <i className="bi bi-arrow-up-short"></i>
        </a>

        <div id="preloader"></div>

        <Script src="/assets/vendor/bootstrap/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/vendor/php-email-form/validate.js" strategy="afterInteractive" />
        <Script src="/assets/vendor/glightbox/js/glightbox.min.js" strategy="afterInteractive" />
        <Script src="/assets/vendor/purecounter/purecounter_vanilla.js" strategy="afterInteractive" />
        <Script src="/assets/vendor/swiper/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/main.js" strategy="afterInteractive" />

        <Preloader />
      </body>
    </html>
  );
}
