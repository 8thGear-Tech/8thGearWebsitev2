import { impactReport2026 } from "./2026-impact-report";
import type { ImpactReport } from "./types";

// Newest first. Adding a report here publishes it at /reports/<slug> and lists it on /reports.
export const reports: ImpactReport[] = [impactReport2026];

export function findReport(slug: string) {
  return reports.find((report) => report.slug === slug);
}
