import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Civic Intelligence | Civic Mandate Nigeria",
  description: "Explore published civic records, public duties and geographic coverage. Figures reflect the current reviewed public record, not a national survey.",
};

export default function IntelligenceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
