export interface WhyChooseUsContent {
  tag: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  stats: {
    revenue: {
      value: string;
      number: number;
      suffix: string;
      label: string;
      years: string[];
    };
    speed: {
      value: string;
      number: number;
      suffix: string;
      label: string;
    };
    projects: {
      value: string;
      number: number;
      suffix: string;
      label: string;
    };
    ratingCard: {
      rating: string;
      ratingNumber: number;
      ratingSuffix: string;
      value: string;
      number: number;
      suffix: string;
      label: string;
    };
  };
}

export const WHY_CHOOSE_US_CONTENT: WhyChooseUsContent = {
  tag: "WHY CHOOSE US",
  headlineLine1: "We don't chase trends.",
  headlineLine2: "We build momentum.",
  description:
    "Visibility alone does not grow a business. We connect marketing strategy, creative production, and paid acquisition so you reach the right buyers, convert more enquiries, and scale steadily.",
  stats: {
    revenue: {
      value: "98%",
      number: 98,
      suffix: "%",
      label: "Client retention rate across our core services",
      years: ["2016", "2018", "2022", "2024", "2026"],
    },
    speed: {
      value: "12x",
      number: 12,
      suffix: "x",
      label: "Average reach multiplier across campaigns",
    },
    projects: {
      value: "250+",
      number: 250,
      suffix: "+",
      label: "Projects delivered for brands in India and abroad",
    },
    ratingCard: {
      rating: "4.8/5",
      ratingNumber: 4.8,
      ratingSuffix: "/5",
      value: "250+",
      number: 250,
      suffix: "+",
      label: "Projects delivered with measurable results",
    },
  },
};
