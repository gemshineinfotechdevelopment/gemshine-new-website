import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { serviceDetails, serviceSlugs } from "@/lib/service-details";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const detail = serviceDetails[slug];
  if (!detail) return {};
  return {
    title: detail.title,
    description: detail.metaDescription,
    alternates: { canonical: "./" },
    openGraph: {
      type: "website",
      url: "./",
      siteName: site.name,
      title: `${detail.title} | ${site.name}`,
      description: detail.metaDescription,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!serviceDetails[slug]) notFound();
  return <ServiceDetail slug={slug} />;
}
