export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface FaqContent {
  tag: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  items: FaqItem[];
}

export const FAQ_CONTENT: FaqContent = {
  tag: "FAQ",
  headlineLine1: "Questions,",
  headlineLine2: "Answered.",
  description: "Direct answers about our services, timelines, pricing, and how we work.",
  ctaText: "DISCUSS YOUR PROJECT",
  ctaHref: "/contact",
  items: [
    {
      id: "faq-1",
      number: "01",
      question: "What digital marketing services do you handle in-house?",
      answer:
        "We handle social media marketing, Meta and Google Ads, Google Business Profile and local SEO, personal branding, content strategy and shoots, video editing, AI UGC, influencer management, branding, website development, and AI workflow automation under one team in Pune.",
    },
    {
      id: "faq-2",
      number: "02",
      question: "How long does a typical campaign or website project take?",
      answer:
        "Website and brand identity builds usually launch within a few weeks depending on page count and scope. Paid ad accounts and social media retainers go live within 7 to 10 business days, then improve week by week as we gather conversion data.",
    },
    {
      id: "faq-3",
      number: "03",
      question: "How do you work with new clients once we sign on?",
      answer:
        "We start by auditing your existing website, ad accounts, or social presence to spot where leads are leaking. From there we agree on a clear plan, produce the creative assets in-house, launch, and review results against enquiries and cost per lead.",
    },
    {
      id: "faq-4",
      number: "04",
      question: "Can we start with one specific service before expanding?",
      answer:
        "Yes. Many clients start with a single focus, such as a website build, Meta and Google Ads management, local SEO, or a video editing plan, and add other channels once they see results.",
    },
    {
      id: "faq-5",
      number: "05",
      question: "How is pricing structured across retainers and projects?",
      answer:
        "Project builds like websites and brand systems are scoped at a fixed price upfront. Ongoing marketing retainers are billed monthly based on channel scope and production volume, and ad spend goes directly to Meta or Google from your own account.",
    },
  ],
};
