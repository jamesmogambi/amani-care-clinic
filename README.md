# Clinic Web

A modern healthcare clinic website built with [Next.js](https://nextjs.org) (App Router), React, Tailwind CSS, and [Motion](https://motion.dev) (formerly Framer Motion) for animations.

## Overview

Clinic Web is a responsive, production-ready template for healthcare providers. It ships with a full set of marketing and informational pages including services, departments, doctors, testimonials, FAQ, gallery, contact, and legal pages.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, Tailwind CSS 4
- **Animations:** Motion (formerly Framer Motion)
- **Language:** TypeScript
- **Linting:** ESLint (Next.js config)

## Getting Started

### Prerequisites

- Node.js 20+
- npm, yarn, pnpm, or bun

### Installation

```bash
cd amani-care
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app auto-updates as you edit files.

### Production Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
amani-care/
├── app/                 # Next.js App Router pages and layout
│   ├── page.tsx         # Home
│   ├── about/
│   ├── appointment/
│   ├── contact/
│   ├── department-details/
│   ├── departments/
│   ├── doctors/
│   ├── faq/
│   ├── gallery/
│   ├── privacy/
│   ├── service-details/
│   ├── services/
│   ├── terms/
│   └── testimonials/
├── components/          # Reusable UI components and sections
├── public/              # Static assets (images, vendor CSS/JS)
└── ...
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home |
| `/about` | About the clinic |
| `/services` | Services listing |
| `/service-details` | Service detail |
| `/departments` | Departments listing |
| `/department-details` | Department detail |
| `/doctors` | Doctors listing |
| `/doctors/[id]` | Doctor profile |
| `/appointment` | Appointment booking |
| `/testimonials` | Patient testimonials |
| `/faq` | Frequently asked questions |
| `/gallery` | Photo gallery |
| `/contact` | Contact page |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Screenshots

### Services Page

![Services page screenshot](/img/screenshots/services-page-screenshot.png)

## Deployment

The easiest way to deploy is via the [Vercel Platform](https://vercel.com/new). See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

Private project. All rights reserved.
