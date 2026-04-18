# HMR Care Australia — Project Documentation (PRD)
> Version 2.0 — Final | Marketing & Conversion Website

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Brand Identity](#2-brand-identity)
3. [Architecture & Tech Stack](#3-architecture--tech-stack)
4. [Audience Strategy](#4-audience-strategy)
5. [Pages — Detailed Specs](#5-pages--detailed-specs)
   - 5.1 Homepage `/`
   - 5.2 Doctors Page `/doctors`
   - 5.3 Patients Page `/patients`
   - 5.4 Pharmacists Page `/pharmacists`
   - 5.5 Contact Page `/contact`
6. [Component Inventory](#6-component-inventory)
7. [Forms & Integrations](#7-forms--integrations)
8. [SEO Strategy](#8-seo-strategy)
9. [File & Folder Structure](#9-file--folder-structure)
10. [Performance Guidelines](#10-performance-guidelines)
11. [Content Bank](#11-content-bank)
12. [Assets Strategy](#12-assets-strategy)
13. [Deployment Strategy](#13-deployment-strategy)
14. [Development Roadmap](#14-development-roadmap)
15. [Open Items](#15-open-items)

---

## 1. Project Overview

| Item | Value |
|------|-------|
| **Project Name** | HMR Care Australia — Website Rebuild |
| **Type** | Marketing / Lead Generation / Conversion |
| **Primary Goal** | جمع referrals من الدكاترة + تعريف المرضى + استقطاب الصيادلة |
| **Architecture** | Frontend-only (Static) |
| **Backend** | ❌ لا يوجد (المرحلة الأولى) |
| **Auth / Payments** | ❌ لا يوجد |
| **Deployment** | Vercel (hosting) + Hostinger (domain only) |
| **Coverage Area** | All of Australia |

### الخدمة
HMR (Home Medicines Review) — مراجعة أدوية في المنزل، مغطاة 100% من الحكومة الأسترالية تحت **MBS Item 900** بقيمة **$180.65**. مجانية تماماً للمرضى والدكاترة. يقوم بها صيدلاني معتمد (Credentialled Pharmacist) في منزل المريض بناءً على referral من الدكتور.

---

## 2. Brand Identity

### 2.1 Color Palette

```css
:root {
  /* === Dark Sections (Hero, Stats, CTA banners) === */
  --color-navy:         #0D0B1F;   /* خلفية الـ dark sections */
  --color-purple-card:  #1E1535;   /* Cards على الـ dark bg */
  --color-purple-mid:   #2D1B4E;   /* Hover states / borders على dark */

  /* === Brand Accent === */
  --color-pink:         #E91E8C;   /* Primary accent — CTAs, stats, highlights */
  --color-pink-light:   #F048A8;   /* Hover state للـ pink */
  --color-pink-muted:   #F9E6F3;   /* Light pink bg للـ badges على light sections */

  /* === Light Sections === */
  --color-white:        #FFFFFF;
  --color-off-white:    #F8F7FC;   /* خلفية الـ light sections */
  --color-gray-50:      #F3F2F8;
  --color-gray-200:     #E2E0EC;   /* Borders على light bg */
  --color-gray-400:     #9B97B2;   /* Muted / secondary text */
  --color-gray-800:     #1E1C2E;   /* Body text على light bg */

  /* === Semantic === */
  --color-success:      #22C55E;
  --color-warning:      #F59E0B;
}
```

### 2.2 Typography

```
Display Font  → "Plus Jakarta Sans" (Google Fonts)
               الاستخدام: H1, H2, hero headlines
               الوزن: 700, 800

Body Font     → "DM Sans" (Google Fonts)
               الاستخدام: paragraphs, labels, UI text
               الوزن: 400, 500

Import via next/font/google — zero layout shift
```

**Type Scale:**
```
text-xs   → 12px  — Labels, badges
text-sm   → 14px  — Captions, fine print
text-base → 16px  — Body text
text-lg   → 18px  — Lead text / subheadings
text-xl   → 20px  — Section intros
text-2xl  → 24px  — H3
text-3xl  → 30px  — H2 (mobile)
text-4xl  → 36px  — H2 (desktop)
text-5xl  → 48px  — H1 (mobile)
text-6xl  → 60px  — H1 (desktop)
```

### 2.3 UI Direction
**Light Base + Dark Hero** — الـ hero sections والـ stats sections تبقى dark navy مع pink accents. باقي المحتوى light/white لأفضل readability وtrust. الـ pink يوحّد كل حاجة.

### 2.4 Border Radius & Shadows
```css
--radius-sm:  6px
--radius-md:  12px
--radius-lg:  20px
--radius-xl:  32px

--shadow-card: 0 4px 24px rgba(0,0,0,0.08)
--shadow-hover: 0 8px 40px rgba(233,30,140,0.15)
```

### 2.5 Spacing System
Tailwind default spacing (4px base unit) — consistent padding:
- Section padding: `py-20` desktop / `py-12` mobile
- Container max-width: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`

### 2.6 Tone of Voice

| Segment | Tone | مثال |
|---------|------|------|
| **Patients** | Warm, simple, reassuring | "مراجعة أدويتك في بيتك — مجاناً، بدون تعقيد." |
| **Doctors** | Professional, data-driven, respecting their time | أرقام واضحة، process سريع، فايدة مباشرة |
| **Pharmacists** | Collegial, opportunity-focused | "نحن نجيب الـ referrals — أنت تركّز على المريض." |

---

## 3. Architecture & Tech Stack

### 3.1 Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | **Next.js 14** (App Router) | |
| Styling | **Tailwind CSS v3** | Custom config |
| Fonts | **next/font/google** | Plus Jakarta Sans + DM Sans |
| Icons | **Lucide React** | |
| Animations | **Framer Motion** | Hero + scroll reveals |
| Forms | **Formspree** | |
| Images | **next/image** | Auto WebP + lazy loading |
| Reviews | **Elfsight Widget** | Google Reviews embed |
| Deployment | **Vercel** | |
| Domain | **Hostinger** (DNS only → Vercel) | |
| Analytics | ❌ (لا يوجد في المرحلة الأولى) | |

### 3.2 Rendering Strategy

كل الصفحات → **SSG (Static Site Generation)** — المحتوى ثابت في المرحلة الأولى.

```js
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // لو قررنا static export مستقبلاً
  images: {
    unoptimized: false, // على Vercel بيشتغل تلقائي
  },
}
```

### 3.3 Tailwind Config Additions

```js
// tailwind.config.js — custom extensions
theme: {
  extend: {
    colors: {
      navy:    '#0D0B1F',
      pink:    '#E91E8C',
      'pink-light': '#F048A8',
      'purple-card': '#1E1535',
    },
    fontFamily: {
      display: ['Plus Jakarta Sans', 'sans-serif'],
      body:    ['DM Sans', 'sans-serif'],
    },
  }
}
```

---

## 4. Audience Strategy

### 4.1 الـ 3 Segments وأولوياتهم

| Priority | Segment | الـ Action المطلوب | الصفحة |
|----------|---------|-------------------|--------|
| 🔴 Primary | **Doctors / GPs** | يبعت referral | `/doctors` |
| 🟡 Secondary | **Pharmacists** | يتواصل للانضمام | `/pharmacists` |
| 🟢 Awareness | **Patients** | يعرف الخدمة + يطلب من دكتوره | `/patients` |

### 4.2 Homepage Strategy

الـ Homepage → **Patient-first في اللغة، multi-audience في الهيكل**

- الـ Hero: موجه للمريض، لغة بسيطة ودافية
- بعد الـ Hero مباشرة: Stats section قوية (الأرقام)
- في منتصف الصفحة: **"Are you a GP?"** section بـ CTA قوية
- في أسفل الصفحة: **"Are you a Pharmacist?"** section بـ CTA للانضمام
- الـ Navbar: يحتوي links لكل segment

---

## 5. Pages — Detailed Specs

---

### 5.1 `/` — Homepage

**الهدف:** Entry point لكل الـ audiences — المريض يفهم الخدمة، الدكتور يتوجه لصفحته، الصيدلاني كذلك.

---

#### [NAV] Navbar — Sticky
```
Layout: Logo (يسار) | Links (وسط) | CTA Button (يمين)

Links:
  - Home
  - For GPs
  - For Patients
  - For Pharmacists
  - Contact

CTA Button: "Refer a Patient" → /doctors
  Style: pink bg, white text, rounded-full

Mobile: hamburger → slide-down menu
Dark bg على الـ navbar لما الصفحة dark hero
```

---

#### [S1] Hero Section — Dark Navy bg
```
Content:
  Badge:    "MBS Item 900 · Fully Bulk-Billed · 100% Free"
            Style: pink border, pink text, pill shape

  H1:       "Safer Medicines."
            "Better Outcomes."
            Style: white, display font, 60px desktop

  Subtext:  "We help GPs improve patient care and reduce hospital 
             admissions through free, pharmacist-led Home Medicines 
             Reviews — fully covered under Medicare."
            Style: gray-400, 18px, max-w-lg

  CTAs:
    Primary:   "Refer a Patient →"  (pink, large)  → /doctors
    Secondary: "Learn More"         (ghost/outline) → #how-it-works

  Trust bar:  ✅ 100% Bulk-Billed  ·  ✅ No cost to GPs  ·  ✅ Report in 2 weeks
              Style: small icons + white text, مسافة بين كل واحدة

Visual:
  Right side: صورة صيدلاني في منزل مريض (stock photo)
  أو: صورة medical professional مبتسم
```

---

#### [S2] Stats Section — Dark (Navy أو Gradient)
```
Header:  "Why HMR Matters"
         "The medication safety crisis in Australia"

4 Stat Cards (2×2 grid أو row على desktop):

  Card 1:  "250,000"
           "hospital admissions per year due to medication-related problems"

  Card 2:  "Up to 50%"
           "of medication-related hospital admissions are preventable"

  Card 3:  "70%"
           "of medication-related admissions linked to polypharmacy"

  Card 4:  "1.2 Million"
           "Australians experienced an adverse medication event in the last 6 months"

إحصائية إضافية (full width):
  "400,000 emergency visits per year due to medicines"

Style:
  - الأرقام: pink, display font, 48-60px
  - الوصف: white/gray-400, 14px
  - كل card: purple-card bg, rounded-xl, border pink/20

Source note: "Source: Pharmaceutical Society of Australia, 2019"
```

---

#### [S3] Audience Cards Section — Light bg
```
Header:  "How can we help you?"

3 Cards (horizontal row على desktop، stacked على mobile):

  Card 1 — I'm a Patient
    Icon:     🏥 (أو Lucide: UserRound)
    Headline: "Get Your Medicines Reviewed at Home"
    Body:     "Free, Medicare-covered review by an accredited pharmacist."
    CTA:      "Learn More →" → /patients
    Style:    Light card, pink accent on hover

  Card 2 — I'm a GP (مميّزة — أكبر أو مختلفة شوية)
    Icon:     🩺 (أو Lucide: Stethoscope)
    Headline: "Refer Patients. Improve Outcomes."
    Body:     "Fully bulk-billed. Comprehensive report in 2 weeks. Zero admin."
    CTA:      "Start Referring →" → /doctors
    Style:    Dark card (navy) مع pink border — تبرز عن البقية

  Card 3 — I'm a Pharmacist
    Icon:     💊 (أو Lucide: Pill)
    Headline: "Join Our Network"
    Body:     "Receive consistent HMR referrals and grow your practice."
    CTA:      "Find Out More →" → /pharmacists
    Style:    Light card, pink accent on hover
```

---

#### [S4] How It Works — Light bg
```
Header:  "How an HMR Works"
Subtext: "Simple, fast, and completely managed for you."

3 Steps (horizontal + connecting line على desktop):

  Step 1:   Icon: FileText
            Title: "GP Refers Patient"
            Body:  "Your GP identifies a suitable patient and sends a referral
                   via email or fax."

  Step 2:   Icon: Home
            Title: "Pharmacist Home Visit"
            Body:  "An accredited pharmacist contacts the patient within 48 hours
                   and conducts the review at home."

  Step 3:   Icon: ClipboardList
            Title: "GP Receives Full Report"
            Body:  "A comprehensive medication report with recommendations is
                   delivered to the GP within 2 weeks."

Style:
  - Steps: numbered circles (pink bg)
  - Connecting line/arrow بين الـ steps
```

---

#### [S5] "Are you a GP?" Section — Gradient (Dark)
```
Layout: Left text | Right CTA card (أو full-width centered)

Left:
  Badge:    "For GPs & Medical Practices"
  H2:       "Refer Patients in Minutes."
  Benefits (list):
    ✓ 100% Bulk-Billed — MBS Item 900 ($180.65)
    ✓ No cost to your practice
    ✓ Comprehensive report within 2 weeks
    ✓ Reduces patient readmission risk
    ✓ Detects an average of 4 medication-related problems per patient
  CTA:      "Start Referring →"  (pink, large button)

Right (optional card):
  Quick stats أو "How to Refer in 3 steps" visual
```

---

#### [S6] "Are you a Pharmacist?" Section — Light bg
```
Layout: Simple centered

  H2:    "Join Our Growing Network"
  Body:  "We connect credentialled HMR pharmacists with a consistent stream
          of GP referrals across Australia — so you can focus on what
          matters most: patient care."
  CTA:   "Express Your Interest →" → /pharmacists
```

---

#### [S7] Google Reviews — Light bg
```
Header: "What Our Partners Say"

Elfsight Google Reviews Widget
  - Embed script في الـ component
  - Fallback: static testimonials لو الـ widget مش محمّل

ملاحظة: يستلزم Google Business Profile link من العميل
```

---

#### [S8] "Fully Covered" Banner — Pink bg
```
Content (centered):
  "100% FREE · Fully Covered Under MBS Item 900"
  "No cost to patients. No cost to GPs."
  CTA: "Learn More About Eligibility →" → /patients
```

---

#### [FOOTER] Footer — Dark Navy
```
Logo + tagline: "Safer Medicines. Better Outcomes."

3 Column Links:
  Col 1 - Services:
    For GPs
    For Patients
    For Pharmacists

  Col 2 - Company:
    About (مستقبلاً)
    Contact Us

  Col 3 - Contact:
    📞 08 6337 4000
    📱 0432 330 291
    ✉️ referrals@hmrcareaustralia.com.au
    🌐 www.hmrcareaustralia.com.au

Bottom bar:
  © 2025 HMR Care Australia. All rights reserved.
  Privacy Policy (placeholder)
```

---

### 5.2 `/doctors` — Doctor Referral Page 🔴

**الهدف:** الدكتور يبعت referral — هذه الصفحة الأهم في الموقع.

---

#### [S1] Hero — Dark Navy
```
Badge:    "GP Referral Program · MBS Item 900"
H1:       "Improve Patient Outcomes."
          "Zero Cost to Your Practice."
Subtext:  "HMR Care Australia conducts accredited, pharmacist-led home
           medication reviews for your patients — fully bulk-billed under
           MBS Item 900, with a comprehensive report delivered within 2 weeks."

CTAs:
  Primary:   "Refer a Patient Now →"   (pink, large) → #referral-form
  Secondary: "Download Referral Template" (ghost)

Trust bar:
  ✅ $180.65 per patient — covered by Medicare
  ✅ No cost to your practice
  ✅ No extra admin
  ✅ Report within 2 weeks
```

---

#### [S2] Why Refer? — Light
```
Header:  "Benefits for Your Patients"

5 Benefit Cards (icon + title + body):

  1. Medication Safety
     "On average, 4 medication-related problems are detected per HMR —
      the majority can be resolved."

  2. Reduced Hospitalisation
     "HMRs are associated with reduced hospitalisation rates for patients
      with heart failure and those on high-risk medications like warfarin."

  3. Adherence & Education
     "Patients receive clear guidance on correct use, storage, and
      understanding of their medicines."

  4. Reduced Medication Costs
     "Identifying unnecessary or duplicate medications can reduce
      overall medication costs."

  5. Improved Quality of Life
     "A comprehensive medication review helps patients feel more
      confident and in control of their health."
```

---

#### [S3] Who to Refer? — Light / Alt bg
```
Header:  "Which Patients Are Eligible?"
Subtext: "Any current Medicare cardholder may be eligible — particularly
          those at risk of medication misadventure."

Important note (highlighted box):
  "⚠️ Patients do NOT need to be on 5 or more medications to be eligible."

Risk Factors Grid (2 columns):
  ✓ Significant changes to medication regimen
  ✓ Recent hospital discharge or frequent readmissions
  ✓ High-risk medications (opioids, anticoagulants, insulin, psychotropics, NSAIDs)
  ✓ Medications requiring monitoring (warfarin, digoxin, lithium, antiepileptics)
  ✓ Complex medication regimen or polypharmacy
  ✓ Suspected adverse drug reaction or interaction
  ✓ Suspected non-adherence or difficulty managing medications
  ✓ Functional issues: frailty, frequent falls, swallowing difficulty, renal/hepatic impairment
  ✓ Cognitive difficulties, dementia, language/literacy barriers
  ✓ Attending multiple doctors or specialists
  ✓ Abnormal pathology results
  ✓ Prescribing cascade (one medicine treating side effects of another)

Bottom note:
  "Patients are eligible for an HMR every 12 months, or earlier if there
   is a significant change in their medical condition or medication regimen."
```

---

#### [S4] How to Refer — Light / Steps
```
Header:  "Simple 4-Step Process"
Subtext: "We handle the rest — you just send the referral."

Steps:

  Step 1: Identify Eligible Patient
          "Assess patient's eligibility and obtain consent."

  Step 2: Send Referral
          "Send via email or fax with relevant clinical information
           (reason for review, recent pathology if applicable)."
          Email: referrals@hmrcareaustralia.com.au
          Fax:   [TBC]

  Step 3: We Contact the Patient
          "We reach out to the patient within 48 hours to schedule
           the home visit."

  Step 4: You Receive the Report
          "A comprehensive HMR report with recommendations is
           delivered to you within 2 weeks. You then develop the
           Medication Management Plan (MMP) with the patient and
           submit the MBS Item 900 claim."

CDM Integration note (info box):
  "💡 HMRs can be integrated into your Chronic Disease Management
   (CDM) cycle. Refer at Visit 1 (Item 703) and claim at Visit 2
   (Item 721/723)."
```

---

#### [S5] Referral Form — Light / Card — id="referral-form"
```
Header:  "Refer a Patient"
Subtext: "Fill in the form below and we'll take it from there."

Fields:
  Doctor Name *             [text input]
  Practice Name *           [text input]
  Phone Number *            [tel input]
  Email Address *           [email input]
  Patient Name              [text input — optional]
  Reason / Notes            [textarea — optional]
  [ Submit Referral ]       [pink button — full width]

After form:
  "Prefer another method?"
  📧 referrals@hmrcareaustralia.com.au
  📞 08 6337 4000  |  📱 0432 330 291
  📠 Fax: [TBC]

States: Idle → Loading → Success ("Thank you! We'll be in touch within 48 hours.") → Error
```

---

#### [S6] FAQ — Light / Accordion
```
Q: Is there any cost to my practice?
A: No. The HMR service is 100% bulk-billed under MBS Item 900. There is
   no cost to GPs or patients.

Q: How many patients can I refer?
A: There is no limit on the number of patients you can refer.
   Each eligible patient may receive an HMR once every 12 months,
   or earlier if there is a significant change in their condition.

Q: What information do I need to include in the referral?
A: Include the reason for the review and any relevant clinical information
   such as recent pathology results. We'll provide a referral template
   if needed.

Q: How long does the process take?
A: We contact the patient within 48 hours of receiving the referral.
   The pharmacist conducts the home visit and you receive the full
   report within 2 weeks.

Q: What format is the HMR report?
A: You receive a comprehensive written report with findings and
   medication management recommendations, which you can use to
   develop the Medication Management Plan (MMP) with your patient.

Q: Can I refer patients as part of a Chronic Disease Management plan?
A: Yes. HMRs can be integrated with CDM Medicare items. Refer at
   Visit 1 and claim Item 900 after completing the MMP at Visit 2.

Q: Do patients need to be on 5 or more medications?
A: No. Number of medications alone is not a valid indicator for
   eligibility. Any patient at risk of medication-related harm may
   be referred.
```

---

### 5.3 `/patients` — Patient Page

**الهدف:** يفهم الخدمة بلغة بسيطة → يطلب من دكتوره referral.

---

#### [S1] Hero — Dark Navy
```
H1:      "Your Medicines Reviewed."
         "At Home. For Free."
Subtext: "An accredited pharmacist visits your home and reviews all your
          medications — referred by your GP, fully covered by Medicare."
CTA:     "Ask Your GP Today →"  (pink)
Trust:   ✅ 100% Free  ·  ✅ At your home  ·  ✅ Medicare-covered
```

---

#### [S2] What is an HMR? — Light
```
Header:  "What Happens During an HMR?"

4 Feature Cards:
  💊 Reviews all your medicines
     "Prescription, over-the-counter, vitamins, and supplements."

  🔍 Identifies problems
     "Checks for interactions, side effects, or incorrect use."

  📋 Sends a report to your GP
     "Your GP receives a full report with recommendations."

  📚 Educates you
     "You'll understand your medicines better and feel more in control."
```

---

#### [S3] Is It Right for You? — Light Alt bg
```
Header:  "You May Benefit If You..."

Checklist (ticks):
  ✓ Take multiple medications
  ✓ Have a chronic condition (diabetes, heart disease, COPD, etc.)
  ✓ Recently left hospital
  ✓ Have questions about side effects or interactions
  ✓ Have difficulty managing your medications
  ✓ See multiple doctors or specialists
  ✓ Have had recent changes to your medications
```

---

#### [S4] 100% Free Banner — Pink bg
```
"No Cost. No Paperwork. Just Better Health."
"HMR is fully covered under Medicare — you pay nothing."
```

---

#### [S5] How to Get an HMR — Light / Steps
```
4 Steps:
  1. Talk to Your GP
     "Ask your GP if an HMR is right for you."

  2. GP Sends Referral
     "Your GP refers you to HMR Care Australia."

  3. We Contact You
     "We'll call you within 48 hours to schedule a visit."

  4. Pharmacist Visits Your Home
     "An accredited pharmacist conducts the review at your home.
      Your GP receives a full report."
```

---

#### [S6] Questions? — Light
```
"Have questions about the HMR service?"
📞 08 6337 4000
📱 0432 330 291
✉️ referrals@hmrcareaustralia.com.au
```

---

### 5.4 `/pharmacists` — Pharmacist Page

**الهدف:** صيدلاني معتمد يتواصل للانضمام للشبكة.

---

#### [S1] Hero — Dark Navy
```
Badge:   "Join Our Network · Australia-Wide"
H1:      "Do More HMRs."
         "With Less Hassle."
Subtext: "HMR Care Australia connects credentialled pharmacists with a
          consistent stream of GP referrals — so you can focus on
          patient care, not chasing doctors."
CTA:     "Express Your Interest →"  (pink)  → #pharmacist-form
```

---

#### [S2] We Understand Your Challenges — Light
```
Header:  "Sound Familiar?"
Subtext: "Most accredited pharmacists want to do more HMRs — but the
          process gets in the way."

Pain Points Grid (2 columns, icon + text):
  😤 Chasing GP clinics for referrals
  📞 Calling patients who don't pick up
  🗓️ Scheduling conflicts and cancellations
  📝 Time-consuming report writing
  📉 Inconsistent monthly referral volume
  🔄 Repeating the whole process for follow-ups

"It doesn't have to be this way."
```

---

#### [S3] What We Offer — Light Alt bg / Dark
```
Header:  "What HMR Care Australia Provides"

3 Benefit Cards:

  📬 Consistent Referral Stream
     "We maintain relationships with GP clinics across Australia and
      feed you a regular supply of referrals — no more cold-calling."

  🗓️ Flexible Scheduling
     "Choose when and where you work. Accept only the referrals
      that fit your schedule."

  💰 Additional Revenue
     "Up to 30 HMRs per calendar month (PPA limit). Build your
      income on your terms."
```

---

#### [S4] How It Works — Light / Steps
```
4 Steps:

  Step 1: Express Your Interest
          "Fill out the form below with your details and credentials."

  Step 2: We Onboard You
          "We verify your accreditation and add you to our network."

  Step 3: Receive Referral Alerts
          "When a GP in your area posts a referral, you're notified
           via SMS or email."

  Step 4: Conduct & Claim
          "Conduct the HMR, upload your report, and claim via the
           PPA Portal. We take a small coordination fee per referral."
```

---

#### [S5] Requirements — Light
```
Header:  "Who Can Join?"

Requirements:
  ✅ Credentialled Pharmacist (HMR accreditation required)
  ✅ Valid AHPRA registration
  ✅ Ability to conduct home visits in your area
  ✅ Access to reliable transport

Note:
  "Not yet accredited? Visit the Pharmaceutical Society of Australia (PSA)
   website to learn about the HMR credentialling process."
  Link: psa.org.au (external, opens new tab)
```

---

#### [S6] Expression of Interest Form — Light / Card — id="pharmacist-form"
```
Header:  "Express Your Interest"
Subtext: "Fill in the form and we'll be in touch within 2 business days."

Fields:
  Full Name *                           [text]
  Email Address *                       [email]
  Phone Number *                        [tel]
  AHPRA Registration Number *           [text]
  Suburbs / Regions You Can Cover *     [textarea]
  Average HMR Referrals Per Month       [select: 0-5 | 5-10 | 10-15 | 15-20 | 20-25 | 25-30]
  ☐ I confirm I am a Credentialled Pharmacist *   [checkbox]
  Additional Notes                      [textarea — optional]
  [ Submit Expression of Interest ]     [pink button]

After form:
  "Or contact us directly:"
  📧 referrals@hmrcareaustralia.com.au
  📞 08 6337 4000

States: Idle → Loading → Success → Error
```

---

#### [S7] FAQ — Accordion
```
Q: Do I need to be HMR-accredited to join?
A: Yes. You must be a Credentialled Pharmacist to conduct HMRs.
   We require proof of accreditation upon registration.

Q: How many HMRs can I do per month?
A: The Pharmacy Programs Administrator (PPA) limits HMR services
   to 30 per Credentialled Pharmacist per calendar month.

Q: How do I get paid?
A: HMR services are claimed via the PPA Portal. Claims must be
   submitted by the end of the month following the interview
   (e.g., March interviews claimed by 30 April).
   A small coordination fee is payable to HMR Care Australia per
   accepted referral.

Q: What areas do you cover?
A: We operate across Australia. Coverage in your specific area
   depends on GP partner activity in your region.

Q: What if I'm not yet accredited?
A: We recommend completing the HMR credentialling process through
   the Pharmaceutical Society of Australia (PSA). Once accredited,
   come back and join us.
```

---

### 5.5 `/contact` — Contact Page

**الهدف:** general inquiry + quick access لكل contact methods.

---

#### [S1] Hero — Dark (Short)
```
H1:     "Get in Touch"
Subtext: "We're here to help — whether you're a GP, patient, or pharmacist."
```

---

#### [S2] Contact Info Cards — Light
```
4 Cards:

  📞 Phone
     08 6337 4000

  📱 Mobile
     0432 330 291

  📧 Email
     referrals@hmrcareaustralia.com.au

  📠 Fax
     [TBC]
```

---

#### [S3] Contact Form — Light
```
Header:  "Send Us a Message"

Fields:
  Full Name *             [text]
  Email Address *         [email]
  Phone                   [tel — optional]
  I am a: *               [select: GP / Patient / Pharmacist / Other]
  Message *               [textarea]
  [ Send Message ]        [pink button]

States: Idle → Loading → Success → Error
```

---

#### [S4] Quick Links — Light
```
"Looking for something specific?"
→ Refer a Patient          → /doctors
→ Patient Information      → /patients
→ Join as a Pharmacist     → /pharmacists
```

---

## 6. Component Inventory

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                  ← Homepage
│   ├── doctors/page.tsx
│   ├── patients/page.tsx
│   ├── pharmacists/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx
│   └── globals.css
│
├── components/
│   │
│   ├── layout/
│   │   ├── Navbar.tsx            ← Sticky, dark/light aware
│   │   ├── Footer.tsx
│   │   └── PageWrapper.tsx       ← Consistent padding + max-width
│   │
│   ├── ui/
│   │   ├── Button.tsx            ← variants: primary | secondary | ghost
│   │   ├── Badge.tsx             ← pill badges (pink, white)
│   │   ├── Card.tsx              ← dark + light variants
│   │   ├── StatCard.tsx          ← big number + description
│   │   ├── StepCard.tsx          ← numbered step
│   │   ├── BenefitItem.tsx       ← icon + title + body
│   │   ├── AccordionItem.tsx     ← FAQ accordion
│   │   ├── ChecklistItem.tsx     ← ✓ + text
│   │   └── SectionHeader.tsx     ← H2 + optional subtext, centered/left
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx       ← reusable hero (dark bg)
│   │   ├── StatsSection.tsx      ← 4 stat cards (homepage)
│   │   ├── AudienceCards.tsx     ← 3 segment cards (homepage)
│   │   ├── HowItWorksSection.tsx ← steps (reused across pages)
│   │   ├── BenefitsSection.tsx   ← benefits list/grid
│   │   ├── EligibilitySection.tsx
│   │   ├── CTABannerSection.tsx  ← "Are you a GP?" + "Pharmacist?"
│   │   ├── FAQSection.tsx        ← accordion wrapper
│   │   ├── FullyCoveredBanner.tsx← pink banner
│   │   └── ReviewsSection.tsx    ← Elfsight embed + fallback
│   │
│   └── forms/
│       ├── ReferralForm.tsx      ← /doctors
│       ├── PharmacistForm.tsx    ← /pharmacists
│       └── ContactForm.tsx       ← /contact
│
└── lib/
    ├── constants.ts              ← contact info, stats, site config
    ├── formspree.ts              ← form submission helper
    └── metadata.ts               ← SEO metadata per page
```

---

## 7. Forms & Integrations

### 7.1 Formspree Setup

```
3 forms على Formspree:
  1. "Doctor Referral"        → referrals@hmrcareaustralia.com.au
  2. "Pharmacist Interest"    → referrals@hmrcareaustralia.com.au (أو email تاني)
  3. "General Contact"        → contact@hmrpharmacist.com.au

Endpoints في .env.local:
  NEXT_PUBLIC_FORMSPREE_REFERRAL=https://formspree.io/f/XXXXXXXX
  NEXT_PUBLIC_FORMSPREE_PHARMACIST=https://formspree.io/f/YYYYYYYY
  NEXT_PUBLIC_FORMSPREE_CONTACT=https://formspree.io/f/ZZZZZZZZ
```

### 7.2 Form States — كل form لازم يدعم

| State | الوصف | الـ UI |
|-------|-------|--------|
| **Idle** | الحالة الافتراضية | Form عادي |
| **Loading** | بعد الضغط Submit | Button disabled + spinner |
| **Success** | بعد الإرسال بنجاح | رسالة شكر خضراء |
| **Error** | لو فيه خطأ | رسالة خطأ حمراء + يحاول تاني |

### 7.3 Validation Rules

| Field | Rule |
|-------|------|
| Name | Required, min 2 chars |
| Email | Required, valid format |
| Phone | Required |
| AHPRA | Required (pharmacist form فقط) |
| Checkbox | Must be checked (pharmacist form) |
| Message | Required (contact form فقط) |

### 7.4 Elfsight Google Reviews

```html
<!-- في ReviewsSection.tsx -->
<script src="https://static.elfsight.com/platform/platform.js" defer></script>
<div class="elfsight-app-XXXXXXXX"></div>

<!-- Fallback: static testimonials لو الـ widget مش محمّل -->
```

**متطلب:** Google Business Profile link من العميل لإنشاء الـ widget.

---

## 8. SEO Strategy

### 8.1 Meta Tags — Per Page

| Page | Title Tag | Meta Description |
|------|-----------|-----------------|
| `/` | HMR Care Australia — Home Medicines Reviews | Free pharmacist-led home medication reviews across Australia, fully bulk-billed under MBS Item 900. No cost to patients or GPs. |
| `/doctors` | Refer Patients for HMR — HMR Care Australia | Refer eligible patients for a free home medicines review. Comprehensive pharmacist report within 2 weeks. Fully bulk-billed under MBS Item 900. |
| `/patients` | Free Home Medication Review — HMR Care Australia | Get your medications reviewed at home by an accredited pharmacist. 100% free under Medicare. Ask your GP for an HMR referral today. |
| `/pharmacists` | Join Our HMR Network — HMR Care Australia | Credentialled pharmacists wanted across Australia. Receive consistent HMR referrals and grow your practice with HMR Care Australia. |
| `/contact` | Contact Us — HMR Care Australia | Get in touch with HMR Care Australia. Phone, email, and referral enquiries. |

### 8.2 Structured Data (JSON-LD) — Homepage

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "name": "HMR Care Australia",
  "url": "https://hmrcareaustralia.com.au",
  "telephone": "+61863374000",
  "email": "referrals@hmrcareaustralia.com.au",
  "areaServed": "AU",
  "description": "GP-referred, pharmacist-led home medicines reviews across Australia, fully bulk-billed under MBS Item 900."
}
```

### 8.3 Sitemap & Robots
- `sitemap.xml` — Next.js 14 يولدها تلقائياً (`app/sitemap.ts`)
- `robots.txt` — allow all

### 8.4 Open Graph (Social Sharing)
- OG Image: 1200×630px — `public/og-image.png`
- OG Title + Description لكل صفحة
- Twitter Card: `summary_large_image`

---

## 9. File & Folder Structure

```
hmr-care-australia/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── doctors/
│   │   └── page.tsx
│   ├── patients/
│   │   └── page.tsx
│   ├── pharmacists/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── not-found.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   ├── ui/
│   ├── sections/
│   └── forms/
│
├── lib/
│   ├── constants.ts
│   ├── formspree.ts
│   └── metadata.ts
│
├── public/
│   ├── images/
│   │   ├── hero-pharmacist-home.jpg
│   │   ├── doctor-smiling.jpg
│   │   ├── patient-home.jpg
│   │   └── medicines.jpg
│   ├── logo.svg              ← من العميل
│   ├── logo-white.svg        ← للـ dark backgrounds
│   ├── favicon.ico
│   └── og-image.png
│
├── .env.local                ← Formspree endpoints (لا يُرفع على Git)
├── .env.example              ← template بدون values
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 10. Performance Guidelines

### 10.1 Images
- كل صورة عبر `next/image` (auto WebP, lazy loading, correct sizing)
- Hero images: أقصى 1400×900px، compressed
- Alt text لكل صورة (accessibility + SEO)
- Priority loading للـ hero image (above the fold)

### 10.2 Fonts
- `next/font/google` — preload, no layout shift
- Subset: `latin` فقط

### 10.3 Animations (Framer Motion)
- Scroll-triggered reveals: staggered من الـ hero لأسفل
- No animation على reduced-motion users (`@media prefers-reduced-motion`)
- لا نحط animation على كل حاجة — فقط hero + section entrances

### 10.4 Target Lighthouse Scores
| Metric | Target |
|--------|--------|
| Performance | ≥ 90 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | 100 |

### 10.5 Core Web Vitals Targets
| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |

---

## 11. Content Bank

### 11.1 Stats — مؤكدة (من PSA + الفلاير)
```
250,000   hospital admissions/year due to medication-related problems
50%       of those admissions are preventable
70%       of those linked to polypharmacy (multiple medications)
400,000   emergency visits/year due to medicines
1.2M      Australians had an adverse medication event in the last 6 months
~4        medication-related problems detected per HMR on average
$180.65   MBS Item 900 value (GP claim)
30        max HMR services per Credentialled Pharmacist per calendar month
12 months interval between HMRs (unless significant change)
48 hrs    patient contact after referral
2 weeks   GP report delivery
```

### 11.2 Contact Details
```
Phone:   08 6337 4000
Mobile:  0432 330 291
Fax:     [TBC — placeholder: 08 XXXX XXXX]
Email:   referrals@hmrcareaustralia.com.au
Web:     www.hmrcareaustralia.com.au
```

### 11.3 Referral Methods
```
✅ Email:  referrals@hmrcareaustralia.com.au
✅ Fax:    [TBC]
✅ Phone:  08 6337 4000
❌ HealthLink — مُستبعد
```

### 11.4 Key Messages per Segment

**للمريض:**
> "Your medicines reviewed at home — free, safe, and by an expert."

**للدكتور:**
> "Refer in minutes. We handle the rest. Report in 2 weeks."

**للصيدلاني:**
> "Consistent referrals. Flexible schedule. More impact."

---

## 12. Assets Strategy

### 12.1 Images — Royalty-Free Sources
```
Pexels:     pexels.com (free, no attribution required)
Unsplash:   unsplash.com (free)
Pixabay:    pixabay.com (free)
```

### 12.2 صور مطلوبة
```
1. Pharmacist visiting elderly patient at home         ← hero homepage
2. GP/doctor smiling, consulting                       ← doctors page hero
3. Elderly person at home with medications             ← patients page hero
4. Professional pharmacist portrait                    ← pharmacists page
5. Pills/medicines (overhead/clean shot)               ← stats section bg أو decoration
6. Doctor + patient consultation                       ← how it works
```

**معايير الاختيار:**
- لا وجوه عليها copyright
- تعبّر عن: Australian-looking, professional, warm
- ملف JPG أو WebP، 1400px+ عرض

### 12.3 Logo
- ✅ متاح من العميل
- المطلوب: SVG نظيف، نسختين (ملون + أبيض)

### 12.4 Icons
- Lucide React — consistent, outline style
- لا نستخدم إلا من نفس المكتبة

---

## 13. Deployment Strategy

### 13.1 Vercel + Hostinger Domain

```
Step 1: Deploy project على Vercel (free tier)
Step 2: في Vercel Dashboard → Add Custom Domain → hmrcareaustralia.com.au
Step 3: Vercel يعطيك DNS records
Step 4: في Hostinger → DNS Settings → أضف الـ records:
  Type: A      → 76.76.21.21
  Type: CNAME  → cname.vercel-dns.com (للـ www)
Step 5: SSL تلقائي من Vercel (Let's Encrypt)
Step 6: Propagation: 24-48 ساعة
```

### 13.2 Environment Variables على Vercel
```
في Vercel Dashboard → Settings → Environment Variables:
  NEXT_PUBLIC_FORMSPREE_REFERRAL    = [value]
  NEXT_PUBLIC_FORMSPREE_PHARMACIST  = [value]
  NEXT_PUBLIC_FORMSPREE_CONTACT     = [value]
```

### 13.3 CI/CD
- Vercel يـ deploy تلقائياً عند كل push على `main` branch
- Preview deployments على كل PR

---

## 14. Development Roadmap

```
✅ PHASE 0 — Documentation (الآن)
   ✅ PRD v1.0
   ✅ PRD v2.0 — Final

⬜ PHASE 1 — Project Setup
   ⬜ npx create-next-app@latest
   ⬜ Tailwind config + design tokens
   ⬜ next/font setup (Plus Jakarta Sans + DM Sans)
   ⬜ Folder structure
   ⬜ constants.ts (contact info, stats)
   ⬜ .env.local + .env.example

⬜ PHASE 2 — UI Components
   ⬜ Button (primary, secondary, ghost)
   ⬜ Badge
   ⬜ Card (dark + light)
   ⬜ StatCard
   ⬜ StepCard
   ⬜ BenefitItem
   ⬜ AccordionItem
   ⬜ SectionHeader

⬜ PHASE 3 — Layout
   ⬜ Navbar (sticky, mobile hamburger)
   ⬜ Footer
   ⬜ PageWrapper

⬜ PHASE 4 — Section Components
   ⬜ HeroSection
   ⬜ StatsSection
   ⬜ AudienceCards
   ⬜ HowItWorksSection
   ⬜ BenefitsSection
   ⬜ EligibilitySection
   ⬜ CTABannerSection
   ⬜ FAQSection
   ⬜ FullyCoveredBanner
   ⬜ ReviewsSection (Elfsight)

⬜ PHASE 5 — Forms
   ⬜ Formspree setup (3 forms)
   ⬜ ReferralForm
   ⬜ PharmacistForm
   ⬜ ContactForm

⬜ PHASE 6 — Pages
   ⬜ Homepage (/)
   ⬜ Doctors (/doctors) — أولوية
   ⬜ Patients (/patients)
   ⬜ Pharmacists (/pharmacists)
   ⬜ Contact (/contact)
   ⬜ 404 Page

⬜ PHASE 7 — SEO & Performance
   ⬜ metadata.ts لكل صفحة
   ⬜ JSON-LD schema
   ⬜ sitemap.ts + robots.ts
   ⬜ OG Image
   ⬜ Image optimization audit
   ⬜ Lighthouse audit

⬜ PHASE 8 — Polish
   ⬜ Framer Motion: hero reveal + scroll animations
   ⬜ Mobile QA (iOS + Android)
   ⬜ Cross-browser QA
   ⬜ Accessibility audit

⬜ PHASE 9 — Deploy
   ⬜ Vercel deploy
   ⬜ Formspree endpoints → Vercel env vars
   ⬜ Hostinger DNS → Vercel
   ⬜ SSL verify
   ⬜ Final QA on live domain
```

---

## 15. Open Items

| # | الموضوع | الحالة |
|---|---------|--------|
| 1 | Logo SVG (ملون + أبيض) | ✅ متاح من العميل — يُرسل |
| 2 | Google Business Profile link | ⏳ ينتظر من العميل (للـ Elfsight) |
| 3 | Pharmacist remuneration details | ⏳ (تم تجاوزه بـ "small coordination fee") |
| 4 | Fax number | ⏳ placeholder حالياً |
| 5 | Email للـ pharmacist applications | ⏳ (نفس الـ referrals email؟) |
| 6 | Stock photos selection | ⬜ يُختار أثناء التطوير |

---

*Document: HMR Care Australia PRD v2.0 — Final*
*جاهز للبدء في الكود بعد مراجعة العميل*
