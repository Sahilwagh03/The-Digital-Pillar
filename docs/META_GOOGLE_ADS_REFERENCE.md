# Meta & Google Ads Service Page — Reference Architecture & Layout Doc

This document captures the section-by-section layout, conversion mechanics, interactive patterns, and content structure from **Admiral Media's Facebook/Meta Ads Agency page**, and defines how it is adapted into **The Digital Pillar**'s **Meta & Google Ads** service page (`/services/meta-google-ads`) while preserving our dark (`#07080d`) + gold (`#fdbb11`) visual system, typography, and brand voice.

---

## 1. Reference Benchmark: Admiral Media
**URL:** `https://admiral.media/facebook-ads-agency/`

### Why It Works
Admiral Media avoids generic agency fluff and structures the page like a **high-converting senior growth brief**. It pairs immediate visual proof (an interactive/annotated Meta ad mockup + hard numbers in the hero) with a structured **Key Facts** summary, a **3-pillar problem diagnosis**, an **interactive 5-point self-check**, **visual Before/After result bars**, a **3-way comparison table**, a **4-stage onboarding timeline**, and a **two-column consultative enquiry form**.

---

## 2. Section-by-Section Layout Breakdown (Reference)

1. **Hero Section (2-Column Split)**
   - **Left Column:**
     - Breadcrumb (`Home / Meta ads`)
     - Eyebrow pill (`Meta ads · Senior growth team`)
     - `H1` headline focused on target verticals & outcomes
     - Concise 2-line subheadline (platforms + what success is judged on)
     - Dual CTAs: Primary (`Talk to Our Team →`) + Secondary (`See client results`)
     - 3-item Trust Proof Row (Rating, Ad Spend Managed, Brands Grown)
   - **Right Column:**
     - Sponsored Ad Mockup Card (`Your brand · Sponsored · Offer · CTA`)
     - Floating Partner Badge (`Official Meta Partner`)
     - Floating Outcome Pill (`-79% CAC`)

2. **Partner & Client Logo Bar**
   - `"Official partner of"` + `"Brands we work with"` marquee/strip of client logos.

3. **The Short Answer + Key Facts Card (2-Column Split)**
   - **Left Column:** Eyebrow (`The short answer`), `H2` (`What a Facebook ads agency does`), clear definition of scope (buying, creative testing, pixel/CAPI/attribution), and update/proof note.
   - **Right Column:** Structured `Key facts` definition card (`<dl>` with 6 rows: Partner status, Placements, Campaign types, Measurement, Who it is for, Fees).

4. **The Problem + Interactive Self-Check (`Where growth usually stalls`)**
   - **3-Column Problem Cards:**
     1. `Creative fatigue`
     2. `Signal loss`
     3. `Wrong goal`
   - **Interactive 5-Point Account Readiness Diagnostic (`Is your Meta account ready to scale?`):**
     - 5 interactive checkboxes (CAPI + match quality, Advantage+/value optimization, weekly new ad concepts, clean conversion/event mapping, consolidated budgets).
     - Live score counter (`0 / 5` → `5 / 5`) with dynamic readiness feedback and CTA.

5. **What We Run (6-Card Capability Grid)**
   - Eyebrow (`What we run`), `H2` (`One team for media, creative and measurement`), subtitle, and a **3×2 grid** of 6 service pillars.

6. **Published Client Results (Before/After Bar Cards)**
   - Eyebrow (`Published client results`), `H2` (`Results we can show you`), 5 visual case cards with Before/After comparison bars and key metrics, followed by a second-opinion CTA banner.

7. **Comparison Table (`How the options compare`)**
   - 3-column comparison table: **Admiral Media** vs **In-house team** vs **Generalist agency** across 5 rows (`Creative volume`, `Signal and tracking`, `Partner access`, `Cross-channel view`, `Cost structure`).

8. **Clients & Recognition (Stats + Testimonials + Founder Quote)**
   - 4-column KPI stat row
   - 3 client testimonial quote cards
   - Founder/leadership quote bar with CTA

9. **How We Work (4-Step Timeline)**
   - 4-step progression: `Week 1` (Account & tracking review) → `Week 2` (Test plan) → `Weeks 3 to 4` (Launch) → `Ongoing` (Scale or cut).

10. **FAQ Accordion (`About Meta advertising`)**
    - 8 expandable FAQ items addressing cost, minimum budget, timeline to results, in-house vs agency, creative production, iOS tracking/CAPI, Advantage+, and ecommerce/lead-gen nuances.

11. **Enquiry / Close Section (2-Column Split)**
    - **Left Column:** Heading (`Tell us where your ad spend gets stuck`), 3 retainer guarantees, and `What happens next` 3-step summary.
    - **Right Column:** Interactive enquiry form (Name, Email, Company, Monthly ad budget, Goal/bottleneck, Submit).

---

## 3. Adaptation Blueprint for The Digital Pillar (`/services/meta-google-ads`)

We adapt Admiral Media's exact section rhythm and conversion mechanics to cover **both Meta Ads (Facebook & Instagram) and Google Ads (Search, Shopping, Performance Max, YouTube)**, styled in **The Digital Pillar's `#07080d` dark + `#fdbb11` gold theme**:

| # | Section | Layout Pattern | TDP Adaptation (Meta & Google Ads) |
|---|---------|---------------|------------------------------------|
| 1 | **Hero** | 2-Column Split (`MetaGoogleAdsHero`) | Breadcrumb, gold eyebrow pill, H1 (`Meta & Google Ads That Scale Revenue, Not Vanity Clicks`), dual CTAs (`Talk to Our Team →`, `See Client Results`), 3 trust metrics + right-side interactive/visual **Sponsored Ad & ROAS Preview Card** with floating Meta & Google Partner + ROAS badges. |
| 2 | **Brand Marquee** | `BrandsWeMoved` (existing) | Seamless integration of TDP's client logo strip. |
| 3 | **The Short Answer + Key Facts** | 2-Column Split | Left: Definition of full-funnel Meta + Google Ads management. Right: `Key Facts` 6-row table (Platforms, Campaign Types, Tracking & CAPI, Creative Cadence, Who It's For, Fee Model). |
| 4 | **Where Growth Stalls + 5-Point Self-Check** | 3-Card Grid + Interactive Checklist | 3 stall cards (`Creative Fatigue`, `Signal & Attribution Loss`, `Wrong Optimization Goal`) + interactive `0 / 5` **Ad Account Readiness Check** with live score & tailored recommendation. |
| 5 | **What We Run** | 3×2 Grid (6 Cards) | 1. Meta Campaign Management, 2. Google Search, Shopping & PMax, 3. Performance Creative & AI UGC, 4. CAPI, GA4 & Server-Side Tracking, 5. YouTube & Demand Gen, 6. Landing Page & Funnel CRO. |
| 6 | **Results We Can Show You** | Visual Before/After Bar Cards | 5 performance case cards with animated/visual Before → After bars (ROAS, CAC, CPL, Revenue, Lead Volume) + senior second-opinion CTA strip. |
| 7 | **How the Options Compare** | 3-Column Comparison Table | **The Digital Pillar** vs **In-House Team** vs **Generalist Agency** across 5 operational dimensions. |
| 8 | **Trusted by Growth Teams** | 4 KPIs + 3 Testimonials + Leadership Note | Hard agency stats, 3 client quote cards, and TDP leadership note. |
| 9 | **From First Call to Scale** | 4-Step Timeline | `Week 1: Audit & Tracking` → `Week 2: Media & Creative Plan` → `Weeks 3–4: Controlled Launch` → `Ongoing: Scale & Creative Sprints`. |
| 10 | **FAQ** | Expandable Accordion | 8 targeted Meta & Google Ads FAQs (retainer vs % spend, budgets, timelines, creative production, CAPI/GA4 tracking, PMax/Advantage+). |
| 11 | **Close & Enquiry Form** | 2-Column Split (`ServiceCloseAndForm` / custom close) | Left: Guarantees & `What happens next` 3-step flow; Right: Interactive proposal/enquiry form + WhatsApp instant option. |
