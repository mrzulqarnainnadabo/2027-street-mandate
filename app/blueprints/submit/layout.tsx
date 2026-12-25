import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit a Public Blueprint | Civic Mandate Nigeria",
  description: "Submit a sourced public proposal for independent human review. Submissions remain unpublished until the review process is complete.",
  robots: { index: false, follow: true },
};

export default function BlueprintSubmitLayout({ children }: { children: React.ReactNode }) {
  return children;
}
