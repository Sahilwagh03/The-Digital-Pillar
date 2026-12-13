import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Digital Pillar - Growth Agency Pune",
    short_name: "The Digital Pillar",
    description:
      "Premier digital marketing, performance ads & video production agency in Pune, Maharashtra.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080d",
    theme_color: "#fdbb11",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
