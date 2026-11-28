import type { Metadata } from "next";
import { ServiceHero } from "@/components/service-template/service-hero";
import { ServiceProofBar } from "@/components/service-template/service-proof-bar";
import { ServiceMarquee } from "@/components/service-template/service-marquee";
import { ServicesList } from "@/components/services/services-list";
import { ServiceFramework } from "@/components/service-template/service-framework";
import { ServiceFaq } from "@/components/service-template/service-faq";
import { ServiceCloseAndForm } from "@/components/service-template/service-close-form";
import {
  DEFAULT_SERVICE_HERO_MEDIA,
  ServiceHeroData,
  ServiceProofBarData,
  ServiceFrameworkData,
  ServiceFaqData,
} from "@/constants/services";

export const metadata: Metadata = {
  title: "Our Services & Capabilities | The Digital Pillar - Growth Agency Pune",
  description:
    "Explore all 11 growth services at The Digital Pillar: Social Media Marketing, Performance Marketing, GMB & Local SEO, UGC & AI UGC, Personal Branding, Website Development, AI Automation, Branding & Design, Content Creation, Video Editing, and Influencer Management.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services & Capabilities | The Digital Pillar - Growth Agency Pune",
    description:
      "Explore our 11 core growth, creative, and AI automation services built to turn attention into enquiries.",
    images: [
      {
        url: "/images/service-template/hero-discs.jpg",
        width: 1200,
        height: 630,
        alt: "The Digital Pillar Services and Capabilities",
      },
    ],
  },
};

const SERVICES_HERO_DATA: ServiceHeroData = {
  tag: "SERVICES // THE TDP GROWTH SYSTEM",
  titleLine1: "Services built to bring",
  titleLine2: "enquiries, not vanity.",
  headlineHighlight: "enquiries,",
  subtitle:
    "Eleven connected services — from daily social, local SEO, and shoots to paid acquisition, custom websites, and AI automation.",
  bannerImage: "/images/service-template/hero-discs.jpg",
  bannerAlt: "The Digital Pillar Services and Capabilities",
  primaryCtaLabel: "Book my free call",
  secondaryCtaLabel: "Explore all 11 services",
  secondaryCtaHref: "#all-services",
  media: DEFAULT_SERVICE_HERO_MEDIA,
};

const SERVICES_PROOF_BAR_DATA: ServiceProofBarData = {
  items: [
    { value: "120+", label: "growing brands served" },
    { value: "250+", label: "projects delivered" },
    { value: "4.8/5", label: "average client rating" },
    { value: "98%", label: "client retention rate" },
  ],
  postureNote:
    "First step: Free 20-minute strategy call & audit. No pitch, no pressure • Built for Indian & global brands.",
};

const SERVICES_FRAMEWORK_DATA: ServiceFrameworkData = {
  tag: "THE TDP GROWTH SYSTEM // HOW WE WORK",
  headline: "How we work",
  description:
    "Every service runs on the same four-step operating spine: diagnose where growth leaks, map a clear plan, build in-house, and report on real business numbers.",
  imageSrc: "/images/service-template/framework-discs.jpg",
  imageAlt: "Four step TDP Growth System",
  ctaText: "Book my free call",
  ctaHref: "#service-booking-form",
  steps: [
    {
      number: "01",
      title: "Audit",
      description:
        "We read your current feed, ad account, website, or local rankings to find what is leaking leads.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "Clear deliverables, hooks, timeline, and scope approved up front before execution begins.",
    },
    {
      number: "03",
      title: "Produce & Build",
      description:
        "In-house shoots, edits, ad builds, web engineering, and automations shipped fast.",
    },
    {
      number: "04",
      title: "Grow & Report",
      description:
        "Reviewed on cost per result, enquiries, and revenue — never vanity metrics.",
    },
  ],
};

const SERVICES_FAQ_DATA: ServiceFaqData = {
  tag: "FAQ",
  headlineLine1: "Questions,",
  headlineLine2: "Answered.",
  description:
    "Plain answers on how our services work together, standalone sprints, timelines, and pricing.",
  ctaText: "Book my free call",
  ctaHref: "#service-booking-form",
  items: [
    {
      id: "faq-s-1",
      number: "01",
      question: "Can we start with one service instead of a full retainer?",
      answer:
        "Yes. Every service can be started on its own — such as a website build, shoot day, video editing plan, AI automation setup, or paid ads audit — and connected later if needed.",
    },
    {
      id: "faq-s-2",
      number: "02",
      question: "How do we know which service to pick first?",
      answer:
        "Book a free 20-minute call below. We look at your business stage and tell you honestly which single lever will move enquiries fastest.",
    },
    {
      id: "faq-s-3",
      number: "03",
      question: "Do you shoot and edit in-house?",
      answer:
        "Yes. Strategy, shooting, editing, ad buying, web engineering, and automation all sit under one roof so nothing gets lost between vendors.",
    },
    {
      id: "faq-s-4",
      number: "04",
      question: "How soon can we launch?",
      answer:
        "Most audits finish within days, and campaigns, automations, or shoot days kick off within 7 to 10 business days.",
    },
    {
      id: "faq-s-5",
      number: "05",
      question: "Do you lock clients into long-term contracts?",
      answer:
        "No. We align on a clear monthly scope or fixed project milestone so you stay because the numbers work.",
    },
  ],
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-transparent">
      <ServiceHero hero={SERVICES_HERO_DATA} />
      <ServiceProofBar proofBar={SERVICES_PROOF_BAR_DATA} />
      <ServiceMarquee marquee={{ text: "OUR SERVICES & CAPABILITIES", repeat: 6 }} />
      <ServicesList />
      <ServiceFramework
        id="methodology"
        framework={SERVICES_FRAMEWORK_DATA}
        ctaText="Book my free call"
        ctaHref="#service-booking-form"
      />
      <ServiceFaq faq={SERVICES_FAQ_DATA} />
      <ServiceCloseAndForm
        serviceName="Growth Strategy Call"
        serviceSlug="services"
        close={{
          eyebrow: "FREE 20-MINUTE CALL",
          headline: "Not sure where to start?",
          subline:
            "Tell us your goal in one line. No pitch, no pressure. We reply within one working day.",
          ctaLabel: "Book my free call",
          whatsappPrefill:
            "Hi The Digital Pillar, I'd like to discuss the right service for my business.",
        }}
      />
    </main>
  );
}
