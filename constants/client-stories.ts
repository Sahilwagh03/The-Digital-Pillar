import videos from "@/config/media/videos";

export interface ClientVideoStory {
  id: string;
  name: string;
  role: string;
  company?: string;
  thumbnail: string;
  videoUrl?: string;
  quote: string;
}

export interface ClientStory {
  id: string;
  brandName: string;
  quote: string;
  author: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
}

export interface ClientStoriesContent {
  tag: string;
  title: string;
  description: string;
  descriptionLines: string[];
  cta: {
    label: string;
    href: string;
  };
  videoStories: ClientVideoStory[];
  stories: ClientStory[];
}

export const CLIENT_STORIES_CONTENT: ClientStoriesContent = {
  tag: "CLIENT STORIES",
  title: "Client Stories",
  description:
    "Good marketing shows up in the work. Watch reels, campaigns, and client stories from brands we partner with.",
  descriptionLines: [
    "Good marketing shows up",
    "in the work. Here is what",
    "we build for clients.",
  ],
  cta: {
    label: "WORK WITH US",
    href: "/contact",
  },
  videoStories: [
    {
      id: "story-1",
      name: "Marbella Grand",
      role: "Resort Film & Direct Bookings",
      company: "Marbella Grand",
      thumbnail: videos.marbella01?.thumbnailUrl || "/images/client-stories/nilanjan.jpg",
      videoUrl: videos.marbella01?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "They rebuilt our content strategy from the ground up, and we saw the difference in direct enquiries within weeks.",
    },
    {
      id: "story-2",
      name: "Founder Authority",
      role: "Executive & Personal Branding",
      company: "Founder Video Series",
      thumbnail: videos.reel7LaunchPlanningFab14?.thumbnailUrl || "/images/client-stories/aaun.jpg",
      videoUrl: videos.reel7LaunchPlanningFab14?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "Clear communication, fast turnarounds, and short-form videos that brought real inbound client enquiries.",
    },
    {
      id: "story-3",
      name: "Tunics Modern",
      role: "Commercial Fashion Campaign",
      company: "Tunics Modern",
      thumbnail: videos.tunics03?.thumbnailUrl || "/images/client-stories/dev.jpg",
      videoUrl: videos.tunics03?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "They focus on pacing and retention from the first frame, so our reels keep viewers watching to the end.",
    },
    {
      id: "story-4",
      name: "Product Motion",
      role: "Beverage & D2C Campaign",
      company: "D2C Commercial Shoot",
      thumbnail: videos.productEnergy?.thumbnailUrl || "/images/client-stories/shreya.jpg",
      videoUrl: videos.productEnergy?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "Clean studio lighting, crisp product shots, and social cuts that performed right from launch week.",
    },
    {
      id: "story-5",
      name: "Food & Hospitality",
      role: "Cafe & Foodstudio Storytelling",
      company: "Benne Bae Foodstudio",
      thumbnail: videos.benneBaeFoodstudio?.thumbnailUrl || "/images/client-stories/marcus.jpg",
      videoUrl: videos.benneBaeFoodstudio?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "Thoughtful creative direction that matched our food and drove steady walk-ins from local Instagram discovery.",
    },
    {
      id: "story-6",
      name: "Paradise Punawale",
      role: "Architectural Walkthrough",
      company: "Paradise Punawale",
      thumbnail: videos.paradisePunawale?.thumbnailUrl || videos.marbella02?.thumbnailUrl || "/images/client-stories/nilanjan.jpg",
      videoUrl: videos.paradisePunawale?.videoUrl || videos.marbella02?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "Clean drone sweeps and property framing that brought serious buyers through the door before launch.",
    },
    {
      id: "story-7",
      name: "Qova AI UGC",
      role: "Performance Ad Creative",
      company: "Qova",
      thumbnail: videos.aQovaAiEditsBatch4?.thumbnailUrl || "/images/client-stories/shreya.jpg",
      videoUrl: videos.aQovaAiEditsBatch4?.videoUrl || "/videos/client-testimonial.mp4",
      quote:
        "Fast turnaround and practical hook testing. Our paid social campaigns had fresh angles ready every week.",
    },
  ],
  stories: [
    {
      id: "review-1",
      brandName: "AFC ACADEMY",
      quote:
        "Efficient, knowledgeable, and smooth experience from start to finish. Highly recommended.",
      author: {
        name: "AFC Academy",
        role: "Sports Academy · Growth & Social Media",
      },
    },
    {
      id: "review-2",
      brandName: "AISHWARYAM",
      quote:
        "Great communication and strong campaign results. We would gladly work with them again.",
      author: {
        name: "Aishwaryam",
        role: "Real Estate · Brand Campaign",
      },
    },
    {
      id: "review-3",
      brandName: "BOOKAVIBE",
      quote:
        "Professional team with strong creative execution. Everything ran smoothly from brief to launch.",
      author: {
        name: "Bookavibe",
        role: "Hospitality & Leisure · Performance Marketing",
      },
    },
  ],
};
