# Clinic — Design System

## Overview

This design system documents the visual language and component standards used by the Clinic Next.js application. The app is a port of the **Clinic Bootstrap Template** (BootstrapMade, v1.0.0, updated Jul 23 2025 with Bootstrap v5.3.7).

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Styling**: Bootstrap 5.3.7 + custom `assets/css/main.css`
- **Icons**: Bootstrap Icons, FontAwesome Free
- **Fonts**: Roboto, Montserrat, Lato (via Google Fonts)
- **Animations**: AOS (Animate On Scroll)
- **Carousel**: Swiper
- **Lightbox**: GLightbox
- **Counter**: PureCounter

## Color Palette

Colors are defined in `assets/css/main.css` and applied via Bootstrap utility classes and custom component classes.

| Role | Value | Usage |
|------|-------|-------|
| Primary | Bootstrap `primary` theme | Buttons, links, active states, CTA |
| Secondary | Bootstrap `secondary` theme | Outline buttons, secondary actions |
| Dark background | `#000` / `dark-background` | Topbar, header variants |
| Light background | Bootstrap `light` | Section backgrounds (e.g. CTA section) |
| Text | `#171717` (foreground) | Body copy, headings |
| Muted text | Bootstrap `text-muted` | Captions, meta data |
| Success | Bootstrap `success` | Check-circle features |
| Warning | Bootstrap `warning` | Alerts, highlights |

No CSS custom properties are currently exposed; colors are consumed through Bootstrap classes and the compiled `main.css`.

## Typography

| Element | Font Family | Weight | Usage |
|---------|-------------|--------|-------|
| Headings (`h1`–`h6`) | Montserrat | 400–800 | Page titles, section headings, card titles |
| Body | Roboto | 400 / 500 | Paragraphs, descriptions, labels |
| Display / Accent | Lato | 300–900 | Hero headings, emphasis text |
| UI / Mono | System fallbacks | — | Code, technical labels |

Font imports live in `app/layout.tsx` via Google Fonts `<link>` tags with `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com`.

### Heading Scale

- `h1`: Hero / page main title (largest)
- `h2`: Section titles, major card headings
- `h3`: Sub-section titles, feature headings
- `h4`: Doctor names, department highlights
- `h5`: Specialty cards, minor labels
- `h6`: Floating card labels, small metadata

## Spacing

Spacing follows Bootstrap 5's `spacer` scale (0.25rem increments) via utility classes (`m-*, p-*, gap-*, mb-*, mt-*, px-*, py-*`).

Common patterns:
- Container sections: `container` with `py-20`-equivalent vertical padding
- Grid gutters: Bootstrap `g-5`, `g-0`, `row`
- Section gaps: `mb-5`, `mb-4`, `mt-5`, `gap-4`, `gap-6`

## Layout & Grid

- **Container**: Bootstrap `.container` (responsive max-width)
- **Grid**: Bootstrap 5 flexbox grid (`row`, `col-lg-*`, `col-md-*`, `col-*`)
- **Header**: Fixed-top `header#header` with topbar + branding + navmenu
- **Footer**: `footer#footer` with brand section, nav columns, bottom credits
- **Main wrapper**: `<main className="main">` wraps all page sections

Breakpoints (Bootstrap 5):
- `xs`: <576px
- `sm`: ≥576px
- `md`: ≥768px
- `lg`: ≥992px
- `xl`: ≥1200px
- `xxl`: ≥1400px

## Components

### Header / Navigation
- `components/header.tsx`
- Fixed-top header with topbar (contact info, social links)
- Branding area: logo link + navmenu (desktop) + mobile-nav-toggle (hamburger)
- Dropdowns for "More Pages" and "Dropdown" with nested sub-menus
- Active state on current page link (`className="active"`)

### Footer
- `components/footer.tsx`
- Brand section with logo, description, contact info
- 4-column nav grid: Studio, Services, Resources, Connect
- Bottom bar: copyright + legal links + credits (BootstrapMade / ThemeWagon attribution retained per license)

### Buttons
- `.btn.btn-primary` — solid primary CTA (e.g. "Book Appointment")
- `.btn.btn-outline` — outlined variant (e.g. "Watch Our Story")
- Custom modifiers: `.primary-cta`, `.secondary-cta`, `.btn-secondary`, `.btn-view-all`, `.search-btn`, `.emergency-btn`, `.highlight-cta`, `.specialty-link`, `.service-link`, `.main-cta`

### Sections
Each page section follows the pattern:
```html
<section id="<id>" className="<name> section [modifier]">
  <div className="container section-title" data-aos="fade-up">
    <h2>Section Title</h2>
    <p>Section subtitle</p>
  </div>
  <div className="container">…content…</div>
</section>
```

Modifier classes: `light-background`, `dark-background`

### Cards
- `.specialty-card` — image + content card for departments/services
- `.department-highlight` — icon + title + list + CTA
- `.doctor-profile` — avatar, status indicator, name, specialty, experience, rating, action buttons
- `.feature-block` — icon + heading + paragraph (3-col grid in CTA section)

### Forms
- `.search-form` — doctor search with input, select, submit button
- `.form-control`, `.form-select` — Bootstrap form styling

### Preloader
- `#preloader` div removed by `components/preloader.tsx` (`"use client"`) on mount / window load

### Scroll Top
- `#scroll-top` — arrow-up button, toggles `.active` on scroll > 100px

## Animation System (AOS)

All animatable elements carry `data-aos` and `data-aos-delay` attributes.

| Attribute | Values |
|-----------|--------|
| `data-aos` | `fade-up`, `fade-right`, `fade-left`, `fade-down`, `zoom-in`, `zoom-out`, `flip-left`, `flip-right` |
| `data-aos-delay` | `100`–`700` (increments of 100ms) |
| `data-aos-duration` | `50`–`3000`ms |

Initialized in `assets/js/main.js` via `AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false })`.

The `<html>` element carries `className="no-js"` so AOS-hidden elements (`opacity: 0`) are visible on first paint before JS initializes.

## Images

- Source dir: `public/assets/img/health/` (WebP format)
- Used for: hero visual, doctor avatars, department/service imagery, floating cards
- All images use `className="img-fluid"` for responsive width
- Hero and about visuals use `next/image`-equivalent `` tags (plain `` for template parity; migrate to `next/image` for optimization)

## JavaScript Libraries

Loaded in `app/layout.tsx` via Next `<Script strategy="afterInteractive">`:

1. `bootstrap.bundle.min.js` — dropdowns, modals, scrollspy
2. `validate.js` (php-email-form) — form validation
3. `aos.js` — scroll animations
4. `glightbox.min.js` — image/video lightbox
5. `purecounter_vanilla.js` — animated counters
6. `swiper-bundle.min.js` — carousels
7. `main.js` — template custom logic (mobile nav, preloader, scroll-top, AOS init, glightbox, PureCounter, Swiper, FAQ toggle)

## Page Structure

Routes (all under `clinic-web/app/`):

| Route | File | Status |
|-------|------|--------|
| `/` | `app/page.tsx` | Full port from `index.html` |
| `/about` | `app/about/page.tsx` | Stub |
| `/departments` | `app/departments/page.tsx` | Stub |
| `/services` | `app/services/page.tsx` | Stub |
| `/doctors` | `app/doctors/page.tsx` | Stub |
| `/contact` | `app/contact/page.tsx` | Stub |
| `/department-details` | `app/department-details/page.tsx` | Stub |
| `/service-details` | `app/service-details/page.tsx` | Stub |
| `/appointment` | `app/appointment/page.tsx` | Stub |
| `/testimonials` | `app/testimonials/page.tsx` | Stub |
| `/faq` | `app/faq/page.tsx` | Stub |
| `/gallery` | `app/gallery/page.tsx` | Stub |
| `/terms` | `app/terms/page.tsx` | Stub |
| `/privacy` | `app/privacy/page.tsx` | Stub |
| `/404` | `app/404/page.tsx` | Stub |

Shared components: `components/header.tsx`, `components/footer.tsx`, `components/preloader.tsx`, `components/page-stub.tsx`

## Licensing / Attribution

Retain the BootstrapMade / ThemeWagon credits in the footer as required by the template license:
- Designed by BootstrapMade
- Distributed by ThemeWagon
- License: https://bootstrapmade.com/license/

## Future Migration Notes

- Migrate plain `` tags to `next/image` for automatic optimization
- Replace vendor script `<script>` tags with npm-installed packages where possible
- Convert stub pages to full designs following the section pattern above
- Wire contact/appointment forms to Next.js API routes (currently PHP-backed in the template)
