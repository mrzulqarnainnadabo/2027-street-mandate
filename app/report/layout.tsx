import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Report a Community Observation | Civic Mandate Nigeria",
  description: "Submit a community observation privately for human review. Reports are not public until a redacted version is approved.",
  robots: { index: false, follow: true },
};

export default function ReportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
