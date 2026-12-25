import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tracked Mandates | Civic Mandate Nigeria",
  description: "View civic records saved locally on this device. Personal tracking is not a vote, ranking or endorsement.",
  robots: { index: false, follow: true },
};

export default function TrackedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
