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
  title: "Digital Marketing Services in Pune",
  description:
    "Explore 11 digital marketing services at The Digital Pillar: social media marketing, paid ads, local SEO, AI UGC, personal branding, web development, branding, and video editing.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Digital Marketing Services in Pune | The Digital Pillar",
    description:
      "Explore 11 connected digital marketing, creative production, web development, and AI automation services built to turn attention into qualified enquiries.",
    images: [
      {
        url: "/images/service-template/hero-discs.jpg",
        width: 1200,
        height: 630,
        alt: "Digital marketing and creative services at The Digital Pillar",
      },
    ],
  },
};

const SERVICES_HERO_DATA: ServiceHeroData = {
  tag: "DIGITAL MARKETING SERVICES",
  titleLine1: "Services focused on",
  titleLine2: "qualified leads and steady growth.",
  headlineHighlight: "qualified leads",
  subtitle:
    "Eleven specialized services covering social media, local search, content shoots, paid advertising, website design, and workflow automation.",
  bannerImage: "/images/service-template/hero-discs.jpg",
  bannerAlt: "Digital marketing and creative services at The Digital Pillar",
  primaryCtaLabel: "Book a Strategy Call",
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
    "Start with a 20-minute call and account review so you see a clear scope before committing.",
};

const SERVICES_FRAMEWORK_DATA: ServiceFrameworkData = {
  tag: "HOW WE WORK",
  headline: "How projects move forward",
  description:
    "Every engagement follows a straightforward four-stage workflow so your team knows what is being reviewed, built, and measured.",
  imageSrc: "/images/service-template/framework-discs.jpg",
  imageAlt: "Four-step digital marketing workflow",
  ctaText: "Book a Strategy Call",
  ctaHref: "#service-booking-form",
  steps: [
    {
      number: "01",
      title: "Understand Your Business",
      description:
        "We review your current channels, competitors, and sales goals to see where customer enquiries are getting stuck.",
    },
    {
      number: "02",
      title: "Agree on the Plan",
      description:
        "Before production or ad spend begins, we confirm the exact deliverables, creative direction, timeline, and budget.",
    },
    {
      number: "03",
      title: "Produce and Launch",
      description:
        "Our in-house team handles photography, video editing, ad setup, web development, and automations under one schedule.",
    },
    {
      number: "04",
      title: "Review and Improve",
      description:
        "Each month we examine lead quality, acquisition cost, and revenue impact to refine the next set of priorities.",
    },
  ],
};

const SERVICES_FAQ_DATA: ServiceFaqData = {
  tag: "FAQ",
  headlineLine1: "Questions,",
  headlineLine2: "Answered.",
  description:
    "Direct answers on starting with a single service, timelines, production ownership, and monthly terms.",
  ctaText: "Book a Strategy Call",
  ctaHref: "#service-booking-form",
  items: [
    {
      id: "faq-s-1",
      number: "01",
      question: "Can we start with one service on its own?",
      answer:
        "A client often begins with a single project such as a website rebuild, a planned content shoot, video editing, workflow automation, or a paid ads audit, then adds other channels later if helpful.",
    },
    {
      id: "faq-s-2",
      number: "02",
      question: "How do we know which service to prioritize first?",
      answer:
        "During an initial 20-minute conversation, we look at how customers currently find you and where enquiries stall, then recommend the single channel likely to produce results earliest.",
    },
    {
      id: "faq-s-3",
      number: "03",
      question: "Do you handle shoots and editing in-house?",
      answer:
        "Our team manages planning, filming, editing, media buying, web development, and workflow setup directly, keeping communication and creative quality consistent.",
    },
    {
      id: "faq-s-4",
      number: "04",
      question: "How soon can work get started?",
      answer:
        "Initial account reviews usually finish within a few days, and campaigns, automations, or production shoots begin within 7 to 10 business days.",
    },
    {
      id: "faq-s-5",
      number: "05",
      question: "Are there long-term annual lock-in contracts?",
      answer:
        "Retainers are structured around clear monthly deliverables or fixed project milestones without multi-year lock-ins.",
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
        ctaText="Book a Strategy Call"
        ctaHref="#service-booking-form"
      />
      <ServiceFaq faq={SERVICES_FAQ_DATA} />
      <ServiceCloseAndForm
        serviceName="Growth Strategy Call"
        serviceSlug="services"
        close={{
          eyebrow: "SCHEDULE A CONSULTATION",
          headline: "Want help choosing the right channel?",
          subline:
            "Share a brief note about your business goals. A senior strategist will reply within one working day.",
          ctaLabel: "Book a Strategy Call",
          whatsappPrefill:
            "Hi The Digital Pillar, I'd like to discuss the right service for my business.",
        }}
      />
    </main>
  );
}
