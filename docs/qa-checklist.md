# QA Pre-Publication Checklist

Comprehensive quality assurance checklist for the Clinic Next.js healthcare website before public release.

---

## 1. Build & Deployment

### Build Process
- [ ] `npm run build` completes without errors or warnings
- [ ] `npm run start` serves production build correctly
- [ ] Production bundle size is acceptable (check `.next/` output)
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] ESLint passes (`npm run lint`)

### Deployment Configuration
- [ ] Vercel/Netlify/other platform config matches `next.config.ts`
- [ ] Environment variables set in production (if any)
- [ ] `output: 'standalone'` or `output: 'export'` configured correctly for target platform
- [ ] Custom domain DNS configured and verified
- [ ] SSL certificate active and valid

---

## 2. Performance

### Core Web Vitals (Target: Good)
- [ ] **LCP** < 2.5s (Largest Contentful Paint)
- [ ] **INP** < 200ms (Interaction to Next Paint)
- [ ] **CLS** < 0.1 (Cumulative Layout Shift)
- [ ] **FCP** < 1.8s (First Contentful Paint)
- [ ] **TTFB** < 600ms (Time to First Byte)

### Optimization Checks
- [ ] Images use `next/image` with proper `width`/`height` and `priority` for above-fold
- [ ] WebP/AVIF formats served via `next/image` optimization
- [ ] Fonts: `next/font` with `display: swap`, preconnect to Google Fonts
- [ ] Scripts: Third-party scripts use `strategy="lazyOnload"` or `afterInteractive` appropriately
- [ ] Bundle analyzer run: no unexpected large dependencies
- [ ] Gzip/Brotli compression enabled on server
- [ ] Static assets have long-term caching headers (`Cache-Control: public, max-age=31536000, immutable`)
- [ ] HTML has appropriate cache headers (`Cache-Control: no-cache, must-revalidate`)

---

## 3. Accessibility (WCAG 2.1 AA)

### Semantic HTML
- [ ] Proper heading hierarchy (`h1` → `h2` → `h3`…)
- [ ] Landmarks: `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<aside>`
- [ ] Lists use `<ul>`/`<ol>`/`<li>`
- [ ] Tables have `<thead>`, `<tbody>`, `<th scope="col">`

### Keyboard Navigation
- [ ] All interactive elements reachable via `Tab`
- [ ] Focus visible (`:focus-visible` styles present)
- [ ] Focus order matches visual order
- [ ] Skip to main content link present and functional
- [ ] No keyboard traps (modals, dropdowns, carousels)

### Screen Readers
- [ ] All images have meaningful `alt` text (decorative: `alt=""`)
- [ ] Form inputs have associated `<label>` or `aria-label`
- [ ] Error messages announced via `aria-live="polite"` or `role="alert"`
- [ ] ARIA landmarks and roles used correctly (no redundant roles)
- [ ] Dynamic content updates announced appropriately

### Color & Contrast
- [ ] Text contrast ≥ 4.5:1 (normal), ≥ 3:1 (large text)
- [ ] UI component contrast ≥ 3:1
- [ ] Color not sole conveyor of information (status, errors, links)
- [ ] Focus indicators meet 3:1 contrast against adjacent colors

### Responsive & Zoom
- [ ] Content reflows at 200% browser zoom (no horizontal scroll)
- [ ] Touch targets ≥ 44×44px (mobile)
- [ ] Viewport meta tag: `width=device-width, initial-scale=1`

---

## 4. SEO & Metadata

### Page-Level Metadata (Every Route)
- [ ] Unique, descriptive `<title>` (≤ 60 chars)
- [ ] Unique `<meta name="description">` (≤ 160 chars)
- [ ] Open Graph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- [ ] Twitter Card: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
- [ ] Canonical URL set correctly
- [ ] `robots` meta: `index, follow` (or appropriate directive)
- [ ] Language: `<html lang="en">` (or correct locale)

### Structured Data (JSON-LD)
- [ ] `MedicalOrganization` or `Physician` schema on homepage
- [ ] `Department`/`MedicalClinic` schema on departments page
- [ ] `Physician` schema on doctor profiles
- [ ] `Service` schema on services pages
- [ ] `FAQPage` schema on FAQ page
- [ ] `BreadcrumbList` schema on all deep pages
- [ ] `WebSite` schema with `SearchAction` (if search implemented)

### Technical SEO
- [ ] `sitemap.xml` generated (`next-sitemap` or manual)
- [ ] `robots.txt` allows crawling, references sitemap
- [ ] No `noindex` on public pages
- [ ] Clean URLs (no query params for content)
- [ ] 301 redirects for any legacy URLs
- [ ] 404 page returns 404 status, helpful links

---

## 5. Cross-Browser & Device Testing

### Desktop Browsers (Latest 2 Versions)
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile Browsers
- [ ] iOS Safari (iPhone 14/15, iPad)
- [ ] Chrome Android (Pixel, Galaxy)
- [ ] Samsung Internet

### Viewport Breakpoints
- [ ] 320px (small mobile)
- [ ] 375px (standard mobile)
- [ ] 768px (tablet portrait)
- [ ] 1024px (tablet landscape / small desktop)
- [ ] 1440px (desktop)
- [ ] 1920px (large desktop)

### Responsive Behavior
- [ ] Navigation collapses to hamburger < 992px
- [ ] Tables/cards stack appropriately
- [ ] Images scale without distortion
- [ ] Text remains readable (no tiny text on mobile)
- [ ] Forms usable on mobile (input types: `tel`, `email`, `date`)

---

## 6. Functionality Testing

### Navigation & Routing
- [ ] All header/footer links work (no 404s)
- [ ] Active page highlighted in nav
- [ ] Breadcrumbs correct on all pages
- [ ] Browser back/forward works (no forced reloads)
- [ ] Deep links work (refresh on any route)

### Forms (Contact, Appointment, Search)
- [ ] Client-side validation (required, email, phone, date)
- [ ] Server-side validation (API routes)
- [ ] Success/error states displayed
- [ ] reCAPTCHA/hCaptcha if implemented
- [ ] Form submits to correct endpoint
- [ ] Confirmation email/test notification sent
- [ ] CSRF protection (if applicable)

### Interactive Components
- [ ] Dropdown menus (hover + click + keyboard)
- [ ] Mobile nav toggle (open/close, trap focus)
- [ ] Carousels (Swiper): autoplay, navigation, pagination, keyboard
- [ ] Lightbox (GLightbox): open, close, next/prev, keyboard
- [ ] Accordions (FAQ): expand/collapse, keyboard
- [ ] Counters (PureCounter): animate on scroll
- [ ] Scroll animations (AOS): trigger once, respect `prefers-reduced-motion`
- [ ] Scroll-to-top button: appears > 100px, smooth scroll

### Images & Media
- [ ] All images load (no broken images)
- [ ] `next/image` placeholders/blur work
- [ ] Hero images have `priority`
- [ ] Gallery lightbox groups work
- [ ] Videos (if any): poster, controls, muted autoplay

---

## 7. Content Quality

### Copy & Messaging
- [ ] No placeholder/lorem ipsum text
- [ ] Consistent tone and terminology
- [ ] Medical disclaimers where appropriate
- [ ] Contact info accurate (phone, email, address)
- [ ] Business hours correct
- [ ] Doctor names, specialties, bios accurate
- [ ] Department/service descriptions complete

### Legal & Compliance
- [ ] Privacy Policy accessible and current
- [ ] Terms of Service accessible and current
- [ ] Cookie policy / consent banner (if cookies used)
- [ ] HIPAA/GDPR considerations documented (if patient data)
- [ ] Accessibility statement linked in footer
- [ ] BootstrapMade/ThemeWagon attribution retained in footer

---

## 8. Security

### Headers (via `next.config.ts` or middleware)
- [ ] `Content-Security-Policy` (restrict scripts, styles, fonts, images)
- [ ] `X-Frame-Options: DENY` or `SAMEORIGIN`
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] `Permissions-Policy` (camera, microphone, geolocation as needed)
- [ ] `Strict-Transport-Security` (HSTS) in production

### Application Security
- [ ] No secrets in client bundle (check `.next/static/chunks/`)
- [ ] API routes validate and sanitize input
- [ ] Rate limiting on form endpoints
- [ ] Dependencies scanned (`npm audit`, `snyk`, `dependabot`)
- [ ] No `dangerouslySetInnerHTML` with user content

---

## 9. Analytics & Monitoring

### Analytics
- [ ] GA4 / Matomo / Plausible configured
- [ ] Consent mode respected (if required)
- [ ] Events tracked: form_submit, appointment_click, phone_click, email_click, cta_click
- [ ] Enhanced ecommerce not accidentally enabled

### Error Monitoring
- [ ] Sentry / LogRocket / equivalent configured
- [ ] Source maps uploaded for production builds
- [ ] Alerting on error rate spikes

### Uptime Monitoring
- [ ] Uptime check (Pingdom, UptimeRobot, Vercel Analytics)
- [ ] Alert on downtime > 1 min

---

## 10. Pre-Launch Final Checks

### Smoke Test (Production URL)
- [ ] Homepage loads < 3s
- [ ] All 15+ routes accessible
- [ ] Contact form submits successfully
- [ ] Appointment form submits successfully
- [ ] Search works (if implemented)
- [ ] No console errors in production
- [ ] No mixed content warnings (HTTPS only)

### Stakeholder Sign-off
- [ ] Design approved
- [ ] Content approved
- [ ] Legal/Compliance approved
- [ ] Performance budget met
- [ ] Accessibility audit passed

### Rollback Plan
- [ ] Previous deployment tagged
- [ ] Rollback procedure documented
- [ ] Team knows how to rollback

---

## Sign-off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Developer | | | |
| QA Lead | | | |
| Designer | | | |
| Product Owner | | | |
| Legal/Compliance | | | |

---

## Notes

- Run this checklist **before every production deployment**
- Automate where possible (CI/CD gates for build, lint, typecheck, a11y, bundle size)
- Update checklist when new features/pages added
- Keep evidence (screenshots, Lighthouse reports, audit logs) for compliance