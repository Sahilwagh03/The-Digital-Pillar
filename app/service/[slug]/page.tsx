import { redirect } from "next/navigation";
import { getAllServiceSlugs } from "@/constants/services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Pre-render all known slugs so they can redirect statically
export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export default async function LegacySingularServicePage({ params }: PageProps) {
  const { slug } = await params;
  // Permanent redirect from /service/:slug → /services/:slug
  redirect(`/services/${slug}`);
}
