# HMR Care Australia

Technical documentation for the **HMR Care Australia** marketing website — a Next.js application that promotes and explains **Home Medicines Reviews (HMR)** under Medicare **MBS Item 900**. The site targets three audiences (GPs, patients, and pharmacists), provides educational content, and collects referrals and enquiries via third-party form services.

**Production URL:** [https://www.hmrcareaustralia.com.au](https://www.hmrcareaustralia.com.au)

---

## Project Overview

| Item | Detail |
|------|--------|
| **Name** | `hmr-care-australia` |
| **Purpose** | Marketing and information site for HMR Care Australia's Home Medicines Review coordination service |
| **What it is** | A static/marketing site with CMS-driven blog posts. It explains the HMR process, eligibility, and benefits; routes GPs to referral flows; recruits pharmacists; and provides contact details. It does **not** implement user accounts, a patient portal, or backend business logic beyond form submissions and Contentful fetches. |
| **Framework** | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS |

---

## Folder and File Structure

```
hmr-care-australia/
├── app/                          # Next.js App Router — routes, layouts, global styles
│   ├── layout.tsx                # Root layout (fonts, Navbar, Footer, metadata)
│   ├── page.tsx                  # Home page (/)
│   ├── globals.css               # Tailwind directives + CSS custom properties
│   ├── not-found.tsx             # Custom 404 page
│   ├── blog/                     # Blog listing and dynamic post routes
│   ├── contact/                  # Contact page
│   ├── doctors/                  # GP / referral page (+ page-local components)
│   ├── patients/                 # Patient information page
│   └── pharmacists/              # Pharmacist recruitment page (+ page-local components)
├── components/                   # Shared, reusable UI and layout components
│   ├── layout/                   # Navbar, Footer
│   ├── sections/                 # Page sections used across routes
│   └── ui/                       # Generic UI primitives (BentoGrid)
├── lib/                          # Shared utilities, constants, and CMS client
│   ├── constants.ts              # Site name, URLs, nav links, contact info, stats
│   ├── contentful.ts             # Contentful API client and blog helpers
│   └── utils.ts                  # Tailwind class-name helper (`cn`)
├── public/                       # Static assets served at the site root
│   └── images/                   # Logos and favicon images
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind theme and content paths
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.mjs            # PostCSS (Tailwind plugin)
├── .eslintrc.json                # ESLint config (Next.js presets)
└── package.json                  # Dependencies and npm scripts
```

---

### Third-party services

| Service | Usage |
|---------|--------|
| **Contentful** | Headless CMS for blog posts (`blogPost` content type) |
| **Formspree** | Form submission handling (contact, GP referral, pharmacist interest) |
| **Elfsight** | Embedded reviews/testimonials widget on the home page |
| **Unsplash** | Remote hero/background images (allowed in `next.config.mjs`) |
| **Google Fonts** (via `next/font`) | Plus Jakarta Sans (display), DM Sans (body) |
