# HMR Care Australia

A public information and referral website for **HMR Care Australia**. It explains Home Medicines Reviews (HMR) and guides general practitioners, patients, and credentialled pharmacists to the information or enquiry path relevant to them.

<p align="center">
  <a href="https://www.hmrcareaustralia.com.au">
    <img src="public/images/smallLogo.png" alt="HMR Care Australia" width="180" />
  </a>
</p>

**Live website:** [hmrcareaustralia.com.au](https://www.hmrcareaustralia.com.au)

## Project overview

The website is a multi-page marketing and educational experience, not a patient portal. It provides audience-specific pages for GPs, patients, and pharmacists; a blog backed by Contentful; referral and contact forms processed by Formspree; and contact information for the service team.

| Audience | What the site provides |
| --- | --- |
| **GPs** | HMR overview, referral information, and a patient referral form |
| **Patients** | Plain-language information about the review process and how to discuss eligibility with a GP |
| **Pharmacists** | Service information and an expression-of-interest flow |
| **All visitors** | Educational articles, contact details, and partner feedback |

## Key capabilities

- Responsive landing page with clear routes to each audience journey.
- Dedicated GP, patient, and pharmacist pages with contextual calls to action.
- GP referral, pharmacist enquiry, and general contact forms with submission feedback.
- Blog listing and dynamic article pages rendered from Contentful entries.
- Shared site navigation, footer, typography, and reusable section components.
- SEO metadata, page-specific titles and descriptions, and a custom not-found page.

The website communicates information about HMR and Medicare item references. Eligibility, service details, and program rules should be confirmed with the relevant healthcare and Medicare sources before they are relied on; this repository implements the website experience, not clinical or billing decision logic.

## Technology, fonts, and integrations

- **Next.js 14** App Router
- **React 18** and **TypeScript**
- **Tailwind CSS 3** and Lucide icons
- **Plus Jakarta Sans** for display headings and **DM Sans** for body text, loaded with `next/font`
- **Contentful** for blog content
- **Formspree** for referral, contact, and pharmacist enquiry submissions
- **Elfsight** for the embedded partner review widget

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Overview and service introduction |
| `/doctors` | GP information and patient referral |
| `/patients` | Patient-oriented HMR information |
| `/pharmacists` | Pharmacist recruitment and enquiry |
| `/blog` | Contentful article listing |
| `/blog/[slug]` | Individual article |
| `/contact` | Contact information and general enquiry |

## Project structure

```text
app/
├── blog/                 # Blog index and dynamic article route
├── contact/              # General contact page and form
├── doctors/              # GP information, referral form, and page components
├── patients/             # Patient information page
├── pharmacists/          # Pharmacist page, form, and FAQ components
├── fonts/                # Font assets
├── layout.tsx            # Root metadata, fonts, navigation, and footer
└── page.tsx              # Main service landing page
components/
├── layout/               # Shared navbar and footer
├── sections/             # Reusable landing-page sections
└── ui/                   # Shared UI primitives
lib/
├── constants.ts          # Site, contact, navigation, and content constants
├── contentful.ts         # CMS client and blog query helpers
└── utils.ts              # Shared utilities
public/images/             # Brand logos
```

## Content and integrations

Contentful supplies blog entries and cover media to the blog index and article pages. The Contentful client reads `CONTENTFUL_SPACE_ID` and `CONTENTFUL_ACCESS_TOKEN`. Form components submit to their configured Formspree endpoints, while the reviews section loads the Elfsight widget. The website does not provide patient accounts or a custom patient database.
