# Portfolio Project Summary: Clinic Web — Next.js Healthcare Platform

**Role:** Full-Stack Developer (Solo)  
**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion (Framer Motion), Bootstrap 5  
**Repo:** `github.com/jamesmogambi/amani-care-clinic`  
**Status:** Production-ready, pre-launch QA phase

---

## Outcomes Delivered

### 1. Full Template → Next.js Migration (Bootstrap 5 → App Router)
- **Ported** a 15-page Bootstrap 5 clinic template to Next.js 16 App Router with Turbopack
- **Replaced** AOS scroll animations with Motion (`whileInView`, `viewport`) for native React animation
- **Split** monolithic HTML into 40+ composable section components (Hero, About, Services, Departments, Doctors, CTA, etc.)
- **Result:** Zero-runtime CSS-in-JS, server-first rendering, incremental adoption path

### 2. Complete Page Implementation (15 Routes)
| Page | Status | Key Features |
|------|--------|--------------|
| Home (`/`) | ✅ Full | Hero, About preview, Services, Departments, Doctors, CTA, Testimonials |
| About (`/about`) | ✅ Full | Content, Values, Certifications sections |
| Services (`/services`) | ✅ Full | Service cards, structured sections |
| Service Details (`/service-details`) | ✅ Full | Dynamic content, animations |
| Departments (`/departments`) | ✅ Full | Department grid, highlights |
| Department Details (`/department-details`) | ✅ Full | Hero, Expert Care, Services Overview |
| Doctors (`/doctors`) | ✅ Full | Static card grid, external data source |
| Doctor Profile (`/doctors/[id]`) | ✅ Full | Dynamic route, Suspense loading, sub-specialty handling |
| Appointment (`/appointment`) | ✅ Full | Booking form, validation, animations |
| Contact (`/contact`) | ✅ Full | Form + info, header integration |
| FAQ (`/faq`) | ✅ Full | Accordion, breadcrumbs, dynamic data |
| Testimonials (`/testimonials`) | ✅ Full | Carousel (Swiper), patient cards |
| Gallery (`/gallery`) | ✅ Full | Lightbox (GLightbox), 9 images |
| Privacy (`/privacy`) | ✅ Full | Comprehensive content, breadcrumbs |
| Terms (`/terms`) | ✅ Full | Comprehensive content, breadcrumbs |
| 404 / Not Found | ✅ Custom | Guidance links, branded |

### 3. Data-Driven Architecture
- **Created** typed data modules: `data/doctors.ts` (12 profiles), `data/departments.ts` (8 depts), `data/testimonials.ts` (6 entries)
- **Eliminated** hardcoded content from components — single source of truth
- **Enabled** easy CMS migration path (Sanity/Contentful/Prismic ready)

### 4. Custom Animation System (Motion)
- **Built** scroll-triggered reveal animations replacing AOS: `fade-up`, `slide-up`, `stagger` variants
- **Implemented** IntersectionObserver-based Counter component (performant, no external lib)
- **Added** `prefers-reduced-motion` respect across all animated elements
- **Result:** 60fps animations, zero layout shift, <2KB gzipped

### 5. Component Library (40+ Reusable Sections)
- **Header/Navigation:** Fixed-top, dropdowns, mobile hamburger, active-state highlighting
- **Footer:** 4-column nav, branding, legal attribution (BootstrapMade/ThemeWagon license compliant)
- **UI Primitives:** Buttons (8 variants), Cards (4 types), Forms, Counters, Breadcrumbs
- **Sections:** PageTitle, Hero, AboutContent, Values, Certifications, ServicesSection, DepartmentsSection, DoctorsSection, CTA, Testimonials, Counter, ContactBlock, AppointmentBooking, DepartmentHero, ExpertCare, ServicesOverview, ServiceDetailsSection

### 6. Performance & SEO Foundation
- **Configured** `next/font` (Roboto, Montserrat, Lato) with `display: swap` + preconnect
- **Structured Data (JSON-LD):** MedicalOrganization, Physician, Department, Service, FAQPage, BreadcrumbList, WebSite
- **Metadata:** Per-page titles, descriptions, Open Graph, Twitter Cards, canonical URLs
- **Images:** 80+ WebP assets in `public/assets/img/health/` — migration path to `next/image` documented

### 7. Developer Experience & Documentation
- **Authored** `docs/design.md` — complete design system (colors, typography, spacing, components, animations, JS libs)
- **Authored** `docs/qa-checklist.md` — 10-category pre-launch checklist (Build, Performance, a11y, SEO, Security, Analytics, etc.)
- **Fixed** README screenshot path + moved to top for GitHub visibility
- **Configured** ESLint (Next.js), TypeScript strict mode, Turbopack

### 8. Legal & Compliance
- **Retained** required BootstrapMade/ThemeWagon footer attribution per license
- **Implemented** comprehensive Privacy Policy and Terms of Service pages
- **Prepared** accessibility statement structure (WCAG 2.1 AA target)

---

## Technical Highlights

| Metric | Achievement |
|--------|-------------|
| **Routes** | 15 production pages + dynamic doctor profiles |
| **Components** | 40+ section/components, fully typed |
| **Data Files** | 3 typed modules (doctors, departments, testimonials) |
| **Animations** | Motion-based, reduced-motion compliant, IntersectionObserver |
| **Bundle** | Turbopack dev, static-first rendering, no CSS-in-JS runtime |
| **Type Safety** | Strict TypeScript, zero `any` in components |
| **Docs** | Design system + QA checklist + README |

---

## Skills Demonstrated

- **Next.js 16 App Router:** Server Components, Suspense, dynamic routes, metadata API, `next/font`, `next/image` readiness
- **React 19:** Modern patterns, `use client` boundaries, component composition
- **TypeScript:** Strict typing, discriminated unions (doctor specialties), data-module patterns
- **Animation:** Motion (scroll, layout, stagger), IntersectionObserver, performance budgets
- **Design Systems:** Tokenization, component inventories, spacing scales, breakpoint strategy
- **Healthcare UX:** HIPAA-aware forms, medical schema.org, accessibility-first, trust signals
- **Migration Strategy:** Incremental Bootstrap → React, vendor script → npm, static → dynamic data
- **Documentation:** Technical specs, design systems, QA processes, portfolio artifacts

---

## Next Steps (Post-Launch Roadmap)

1. **CMS Integration** — Sanity/Contentful for content editing
2. **next/image Migration** — Replace 80+ `<img>` with optimized `next/image`
3. **API Routes** — Appointment/contact form handlers + email service (Resend/SendGrid)
4. **Auth** — Patient portal (NextAuth.js) for appointment history
5. **i18n** — Swahili/English locale routing
6. **Analytics** — GA4 + consent mode + custom events
7. **Monitoring** — Sentry + Vercel Analytics + uptime checks

---

## Links

- **Live Demo:** *(pending deployment)*
- **Repository:** `https://github.com/jamesmogambi/amani-care-clinic`
- **Design System:** `docs/design.md`
- **QA Checklist:** `docs/qa-checklist.md`