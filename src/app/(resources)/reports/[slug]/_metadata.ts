import type { Metadata } from "next";
import type { ImpactReport } from "@/data/reports/types";

export function reportMetadata(report: ImpactReport, name = report.title): Metadata {
  const title = `${report.year} ${name} | 8thGear Hub`;
  return {
    // Social networks need absolute image URLs.
    metadataBase: new URL("https://www.8thgearpartners.com"),
    title,
    description: report.description,
    openGraph: { title, description: report.description, type: "article", images: [report.ogImage] },
    twitter: { card: "summary_large_image", title, description: report.description, images: [report.ogImage] },
  };
}
