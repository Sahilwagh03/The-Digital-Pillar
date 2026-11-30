# Website Development Service Page — Reference Architecture & Layout Doc

This document captures the section-by-section structure, conversion mechanics, copy hooks, and layout patterns from our global benchmark (**Huemor**), and defines how they are synthesized into **The Digital Pillar**'s Website Development service page (`/services/website-development`) while preserving our dark (`#07080d` / `#0c0e17`) + gold (`#fdbb11`) visual system and existing high-performing components.

---

## 1. Benchmark (Best): Huemor — Global
**URL:** `https://huemor.rocks/services/website-design-agency/`

### Why It Wins
Huemor sells **business outcomes over aesthetics** and removes price friction with a **self-serve estimate tool** (`Instant Website Estimate`), while stating a clear **price band** (`$50,000–$100,000` for Huemor; adapted to The Digital Pillar's transparent custom build bands) so only fit leads book. It pairs a sharp outcome-led hero with named proof, a **"Traditional Web Design vs. The Huemor Difference"** contrast block, a **"Freelancer vs. Traditional Agency vs. Huemor"** 3-column comparison, and an interactive 5-pillar team workflow.

### Key Conversion Elements
- **Hero Hook:** `"Websites Built for Growth, Not Just Launch"` paired with `"Your website should do more than look good. We combine strategy, design, and development to create websites that strengthen your brand, engage your audience, and drive measurable growth."`
- **Dual CTAs:**
  - Primary CTA: `"Book A Strategy Session"` (scrolls/links to booking)
  - Secondary Self-Serve CTA: `"Instant Website Estimate"` (removes price friction before a call)
- **Proof & Credibility:**
  - `14+` years helping brands build websites that perform
  - Named client logos (`Boston Dynamics`, `Cloudinary`, `HITT Construction`, `United Steelworkers`, `Instron`, `Matroid`, `Seegrid`, etc.)
  - Case study links (`HITT Contracting`, `Lindquist Machine Company`, `Autovitals`)
- **Comparison & Justification Blocks:**
  - **2-Column Strategy Contrast:** `"Traditional Web Design"` (looks good, lacks strategy, built to launch not grow) vs. `"The Huemor Difference"` (strategy guides every decision, design + dev + SEO + GEO working together).
  - **3-Column Provider Comparison:** `"Freelancer"` vs. `"Traditional Agency"` vs. `"Huemor"` — justifies strategy-led pricing by contrasting single-person bottlenecks and siloed agencies against an integrated growth team.
- **Pricing Transparency (In FAQ + Estimate Tool):**
  - Openly states `"most of our custom website engagements range from $50,000–$100,000"` depending on scope, functionality, and complexity, paired with a self-serve estimator so unqualified leads self-filter and fit leads book with confidence.

### Section-by-Section Layout (11 Rows)
1. **Hero (`Row 1`, 2-col split):** Eyebrow (`"Web Design Agency"`), H1 (`"Websites Built for Growth, Not Just Launch"`), outcome-led subhead, dual CTAs (`"Book A Strategy Session"` + `"Instant Website Estimate"`), and visual showcase on the right.
2. **Trusted By Logo Strip (`Row 2–3`):** `"Trusted By"` heading + horizontal logo strip of named clients.
3. **Problem & Outcome Diagnosis (`Row 4`, 2-col split):** `"A Better Website Starts With a Better Strategy"` — 4 outcome bullets (`Build trust from the very first visit`, `Turn more visitors into qualified leads`, `Clearly communicate what sets your business apart`, `Improve engagement across every stage of the buyer journey`) + `"Because better websites create better business outcomes."`
4. **Traditional vs. Our Way (`Row 5`, 2-col contrast):** `"Good Designs Get Attention. Great Strategies Get Results."` — side-by-side `"Traditional Web Design"` vs. `"The Huemor Difference"`.
5. **3-Pillar Capabilities (`Row 6`, 3-col grid):** `"Everything You Need to Build a High-Performing Website"` — `Website Strategy`, `Custom Web Design`, `Built to Perform`.
6. **Case Studies / Client Wins (`Row 7`, 3-col cards):** `"When our clients win, we win"` — linked case studies with project imagery and outcomes.
7. **3-Column Provider Comparison (`Row 8`, 3-col grid):** `"You Need a Team of Experts, Not an Agency That 'Only Builds Websites'"` — `Freelancer` vs. `Traditional Agency` vs. `Huemor`.
8. **Interactive 5-Pillar Team Workflow (`Row 9`, tabbed slider):** `"One Team. One Strategy. Better Results."` — 5 interactive tabs:
   - `Business Strategy` (`"A Smarter Foundation for Every Website"`)
   - `Brand Messaging` (`"Make Your Value Impossible to Miss"`)
   - `UX & Design` (`"Design Every Interaction With Purpose"`)
   - `Development` (`"Built to Perform Today and Tomorrow"`)
   - `Continuous Growth` (`"Launch Is Just the Beginning"`)
   - Each tab includes a `"Book A Strategy Session"` CTA.
9. **FAQ with Price Band (`Row 10`, 2-col accordion):** `"Web Design FAQ"` / `"You're probably wondering..."` — 4 expandable questions including transparent custom engagement pricing.
10. **Final Close (`Row 11`, centered banner):** `"Let's Build Something Better"` / `"Ready for a Website That Works Harder?"` + dual CTAs (`"Book A Strategy Session"` + `"Instant Website Estimate"`).

---

## 2. Synthesis Blueprint for The Digital Pillar (`/services/website-development`)

We map Huemor's exact 10-section conversion architecture into a dedicated `WebsiteDevelopmentView` (`components/service-template/website-development-view.tsx`) using **The Digital Pillar**'s `#07080d` + `#fdbb11` gold aesthetic, our real client proof (`Royal Tasta`, `Bad House`, `Prodigy Media`), and an interactive **Instant Website Estimate** calculator right on the page:

| # | Section | Component / Layout | Reference Source |
|---|---------|-------------------|------------------|
| 1 | **Hero (2-Col Split)** | Eyebrow `WEBSITE DEVELOPMENT`, H1 `"Websites Built for Growth, Not Just Launch."`, subhead `"Your website should do more than look good..."`, dual CTAs (`"Book A Strategy Session"` -> `#service-booking-form` & `"Instant Website Estimate"` -> `#website-estimator`), right-side interactive preview card with live flagship screenshots & `99/100` / `+240%` proof metrics | Huemor Row 1 |
| 2 | **Trusted By Logo Strip** | `BrandsWeMoved` marquee | Huemor Row 2–3 |
| 3 | **Better Strategy Diagnosis** | 2-col split: `"A Better Website Starts With a Better Strategy"` + 4 outcome bullets + right-side strategy diagnostic card | Huemor Row 4 |
| 4 | **Traditional vs. Our Way** | `"Good Designs Get Attention. Great Strategies Get Results."` — 2-col contrast card (`Traditional Web Design` vs. `The Digital Pillar Difference`) | Huemor Row 5 |
| 5 | **3-Pillar Capabilities** | `"Everything You Need to Build a High-Performing Website"` — 3-col cards (`Website Strategy`, `Custom Web Design`, `Built to Perform`) | Huemor Row 6 |
| 6 | **Client Case Studies** | `"When our clients win, we win"` — 3 flagship cards (`Royal Tasta`, `Bad House`, `Prodigy Media`) with live site links, metrics (`99/100`, `+240%`, `60 FPS`), and deliverables | Huemor Row 7 |
| 7 | **Freelancer vs. Agency vs. Us** | `"You Need a Team of Experts, Not an Agency That 'Only Builds Websites'"` — 3-col comparison (`Freelancer` vs. `Traditional Agency` vs. `The Digital Pillar`) | Huemor Row 8 |
| 8 | **Interactive 5-Stage Team Workflow** | `"One Team. One Strategy. Better Results."` — 5 clickable tabs (`Business Strategy`, `Brand Messaging`, `UX & Design`, `Development`, `Continuous Growth`) with stage detail & `"Book A Strategy Session"` CTA | Huemor Row 9 |
| 9 | **Instant Website Estimate (Self-Serve Calculator)** | Interactive scope configurator (Site Type, Page Count, Integrations/CMS, Timeline) that outputs an instant transparent investment band + `"Lock This Estimate in a Strategy Session"` CTA | Huemor `"Instant Website Estimate"` |
| 10 | **FAQ (with Price Band)** | `ServiceFaq` answering timelines, self-editing, copywriting, SEO/GEO, post-launch care, and transparent custom investment bands | Huemor Row 10 |
| 11 | **Final Close & Booking Form** | `ServiceCloseAndForm` (`"Ready for a Website That Works Harder?"` + WhatsApp + booking form) | Huemor Row 11 |
