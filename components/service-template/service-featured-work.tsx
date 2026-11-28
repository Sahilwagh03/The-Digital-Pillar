"use client";

import { ServiceFeaturedWorkData } from "@/constants/services";
import { FeaturedWorkBento } from "./featured-work-bento";
import { FeaturedWorkPhoneScroll } from "./featured-work-phone-scroll";
import { FeaturedWorkCardsInline } from "./featured-work-cards-inline";
import { FeaturedWorkLaptopScroll } from "./featured-work-laptop-scroll";

interface ServiceFeaturedWorkProps {
  featuredWork: ServiceFeaturedWorkData;
}

export function ServiceFeaturedWork({
  featuredWork,
}: ServiceFeaturedWorkProps) {
  const layout = featuredWork.layout || "bento";

  const content =
    layout === "laptop-scroll" ? (
      <FeaturedWorkLaptopScroll featuredWork={featuredWork} />
    ) : layout === "phone-scroll" ? (
      <FeaturedWorkPhoneScroll featuredWork={featuredWork} />
    ) : layout === "cards-inline" ? (
      <FeaturedWorkCardsInline featuredWork={featuredWork} />
    ) : (
      <FeaturedWorkBento featuredWork={featuredWork} />
    );

  return (
    <div id="featured-work" className="w-full">
      {content}
    </div>
  );
}

export {
  FeaturedWorkBento,
  FeaturedWorkPhoneScroll,
  FeaturedWorkCardsInline,
  FeaturedWorkLaptopScroll,
};
