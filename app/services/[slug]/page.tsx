import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServiceBySlug, getAllServiceSlugs, SERVICE_SLUG_REDIRECTS } from "@/constants/services";
import { ServicePageView } from "@/components/service-template/service-page-view";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // If this is a redirect slug, return minimal metadata (the redirect handles it)
  if (SERVICE_SLUG_REDIRECTS[slug]) {
    return {};
  }

  const serviceData = getServiceBySlug(slug);

  return {
    title: serviceData.metaTitle,
    description: serviceData.metaDescription,
    alternates: {
      canonical: `/services/${serviceData.slug}`,
    },
    openGraph: {
      title: serviceData.metaTitle,
      description: serviceData.metaDescription,
      images: [
        {
          url: serviceData.hero.bannerImage,
          width: 1200,
          height: 630,
          alt: serviceData.hero.bannerAlt,
        },
      ],
    },
  };
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  // 301 redirect alias slugs to canonical
  const canonical = SERVICE_SLUG_REDIRECTS[slug];
  if (canonical) {
    redirect(`/services/${canonical}`);
  }

  const serviceData = getServiceBySlug(slug);

  return <ServicePageView data={serviceData} />;
}
