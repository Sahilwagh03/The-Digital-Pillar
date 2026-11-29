# Video Editing Service Page — Reference Architecture & Layout Doc

This document captures the section-by-section structure, conversion mechanics, copy hooks, proof devices, and layout patterns from two global benchmark agencies (**beCreatives** and **Content Beta**), and defines how they are synthesized into **The Digital Pillar**'s Video Editing service page (`/services/video-editing`) using our `#07080d` + `#fdbb11` dark & gold design system, niched to **F&B, hospitality, and founder brands**.

---

## 1. Benchmark 1 (Best): beCreatives — Global

### Why It Wins
beCreatives turns a vague creative service into a **clear, low-risk product**: unlimited editing, flat monthly pricing, 24h turnaround, and cancel anytime. It is the easiest "yes" in the category because it removes scope ambiguity, hourly billing anxiety, and long-term lock-in.

### Key Conversion Elements
- **Hero Hook:** `"Unlimited Video Editing Service."`
- **Urgency / Scarcity Bar:** `"5 dedicated editor spots open this week."`
- **Hard Proof & Stats:**
  - `4.7` rating from `75` reviews
  - `100+` monthly clients
  - `50k` videos edited
  - Outcome-led case cards: `"$60K from a single video"`, `"100K subscribers"`
- **CTA & Pricing Posture:**
  - Flat-monthly productized subscription (cancel anytime)
  - Free strategy call offer
  - Repeated `"Get Started"` CTAs throughout the page
- **Closer Comparison:** `"DIY vs AI vs In-House vs Us"` comparison table showing why a dedicated productized editing partner beats every alternative on speed, cost, and consistency.

---

## 2. Benchmark 2 (Runner-Up): Content Beta — India + US
**URL:** `https://www.contentbeta.com/services/video-production/`

### Why It Wins
Content Beta wins on **specificity and pricing transparency**: it niches hard (B2B SaaS and AI) and publishes a **per-asset starting price for every format** alongside a `"0% pricing surprises"` promise and an `"88% repeat work"` retention stat.

### Section-by-Section Layout (`contentbeta.com/services/video-production/`)
1. **Hero Section (`svh-section`):**
   - **Layout:** Two-column split — left copy stack + dual CTAs (`"GET STARTED"` primary + `"See Pricing →"` secondary) + 3-bullet SLA/value checklist (`Senior creatives + Creative Director + QC`, `Unlimited revisions — at every stage`, `Transparent SLA — Pricing and timelines`); right video showreel.
   - **H1:** `"B2B Video Production for SaaS & AI Product Teams"`
2. **Logo Trust Bar (`tb-section`):**
   - **Layout:** Centered eyebrow/heading (`"Trusted by 200+ SaaS & AI Product Companies"`) over a clean horizontal logo strip.
3. **Retention & Transparency Stats Bar (`service-stats`):**
   - **Layout:** Heading (`"No annual lock-ins. Yet clients keep coming back."`) + 3-column stat cards:
     - `4.8/5` — Average video project approval rating
     - `88%` — Repeat work after the 1st project
     - `0%` — Pricing Surprises with Clear SLAs
4. **Format & Per-Asset Pricing Showcase (`svb-section`):**
   - **Layout:** Section header (`"Video Production Services for Every Stage. From Acquisition to Renewal."`) followed by 6 alternating 2-column feature blocks (media preview + copy + starting price + `"Schedule a Call →"` CTA):
     - Explainer Video (`Starts $2,900 for a 1-minute video`)
     - Product Demo (`"Demo Buyers Watch Before Talking to Sales."`)
     - Customer Story / Testimonial (`Starts $6,500 per video`)
     - Paid Social Ads (`Starts $650 for a 1-minute/cutdown ad`)
     - Onboarding & Tutorials (`Starts $1,450`)
     - Social & Podcast Content (`Starts $1,450 for a 30-second video`)
     - Subscriptions also available from `$3,000/month`.
5. **Latest Video Projects (`lvp-section`):**
   - **Layout:** 3x2 / 6-card video portfolio grid (`Sendbird`, `Guardz`, `Panorays`, `Assured`, `Recurly`, `Monjur`) with play overlays + `"see video examples"` CTA.
6. **Executive Testimonial Grid (`st-bg-image`):**
   - **Layout:** `"Trusted by Modern B2B SaaS & AI Marketing Teams"` — 8 named-executive quote cards (VP Marketing, Product Marketing Manager, Creative Director, Senior Marketing Director) with role & company.
7. **3-Step Production Process (`svc-checklist-section`):**
   - **Layout:** `"Our Video Production Process"` — 3 numbered cards (`1. Creative Brief, Script & Brand Guidelines`, `2. Frame-by-Frame Visual Storyboard`, `3. Video Production & Delivery`) + centralized project tracking note + `"Schedule a Call"` CTA.
8. **Featured Quote Spotlight (`tc-testimonials-section`):**
   - **Layout:** Full-width editorial quote callout from a Director of Product Marketing highlighting dedicated team bandwidth.
9. **Comparison Table (`compare-outsourcing`):**
   - **Layout:** `"Choosing the Right Creative Partner — When to DIY with AI. When to Call Us."` — 3-column comparison (`ContentBeta` vs `Freelancers / Legacy Agencies` vs `In-house + AI`) across 7 dimensions (Product expertise, Creative Direction & QC, Complete storytelling, AI collaboration, Multi-format production, Continuity, Pricing).
10. **Strategic Value Pillars (`sve-section`):**
    - **Layout:** `"Video Production built for Product Marketing"` — 3-pillar breakdown (Sales Enablement, Product Adoption, Brand Presence).
11. **Team Alignment Banner (`wcb-section`) & Beyond-Video Slider (`vs-video-slider-section`):**
    - **Layout:** Cross-functional team alignment statement + horizontal card slider of adjacent creative capabilities.
12. **Customer Love & Social Proof (`sp-section`):**
    - **Layout:** 3-card structured review highlights (`Fast & Organized`, `Transparency`, `Reliability`).
13. **Bottom CTA Band (`is-section`):**
    - **Layout:** High-contrast closing banner (`"Full-Stack, Video-First Creative Services..."` + `"Book a demo"`).
14. **FAQ Accordion (`pricing-faq-section`):**
    - **Layout:** `"Video Production FAQs"` — 12 expandable Q&A items covering turnaround, pricing ranges, subscriptions, revisions, and formats.

---

## 3. The Digital Pillar Synthesis (`/services/video-editing`)

We combine **beCreatives' low-risk productized offer** with **Content Beta's layout & pricing transparency**, niched specifically to **F&B, hospitality, and founder brands**, styled in TDP's `#07080d` obsidian + `#fdbb11` gold visual language:

### Section Order & Layout Blueprint
1. **Top Scarcity Strip + Hero (`#07080d` + `#fdbb11`):**
   - Live urgency pill: `"5 dedicated editor spots open this week"`
   - H1: `"Productized Video Editing for F&B, Hospitality & Founder Brands."`
   - Subhead: Unlimited editing queue, flat-monthly plan, `24–48h` turnaround, cancel anytime — or transparent per-asset packs with `0% pricing surprises`.
   - Dual CTAs: `"Send a Clip for a Free Sample"` (primary `#fdbb11`) + `"See Pricing & Plans"` (secondary outline).
   - Right column: Interactive 3-reel showcase / video player with live retention & outcome badges.
2. **Proof & Retention Stats Bar (`ServiceProofBar`):**
   - `10M+` views across edited reels | `24–48h` turnaround | `88%` repeat work rate | `0%` pricing surprises
3. **Brand Marquee (`BrandsWeMoved`):**
   - Logos of hospitality, F&B, D2C, and founder brands we edit for.
4. **3-Step How It Works (`01 Request → 02 Review → 03 Download`):**
   - Clean 3-column process cards modeled on beCreatives/Content Beta's frictionless workflow.
5. **Format & Per-Asset Starting Price Showcase (Content Beta `svb-section` adaptation):**
   - Alternating / grid cards for the 4 core formats with transparent starting prices:
     - **F&B & Hospitality Reels** — Starts `₹2,000 / cut` (dish pours, ambience, chef stories, table-booking hooks)
     - **Founder & Podcast Cuts** — Starts `₹3,500 / cut` (talking-head retention edits, B-roll, kinetic captions)
     - **Performance Ad Edits** — Starts `₹4,500 / pack` (3-second hook variants for Meta & Reels ROAS)
     - **YouTube & Long-Form** — Starts `₹8,500 / video` (narrative pacing, chapters, multi-clip repurposing)
6. **Outcome-Led Case Cards (beCreatives + Content Beta `lvp-section`):**
   - Video portfolio cards that lead with **business outcomes** (revenue, subscribers, ROAS, bookings, shares) — never just "nice edit":
     - *Manish Pinjani*: `0 → 100K followers` in 6 months (`+150%` watch time)
     - *Qova Performance*: `7.2X ROAS` (`₹48L+` attributed ad revenue from hook-swapped cuts)
     - *Apex Supermoto*: `+410% shares` (high-FPS sound-designed reels)
     - *Hospitality & F&B Campaigns*: `3.8X` weekend table & event inquiries
7. **Productized Flat-Monthly Plans + Per-Asset Transparency:**
   - **Flat-Monthly Unlimited Queue** (24–48h turnaround, dedicated editor, cancel anytime, unlimited revisions) alongside **Per-Asset Packs** for one-off campaigns.
8. **4-Way Comparison Closer (`DIY` vs `AI Tools` vs `In-House` vs `The Digital Pillar`):**
   - Adapted from beCreatives' closer & Content Beta's `compare-outsourcing` table across turnaround, hook strategy, brand consistency, revisions, and cost predictability.
9. **Named Client Testimonials + FAQ Accordion + Booking Form (`ServiceCloseAndForm`).**
