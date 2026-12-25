import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "State Civic Briefs | Civic Mandate Nigeria",
  description:
    "Read published community demands by Nigerian state, duty, office and local government area. Civic briefs are public records, not polls or rankings.",
};

export default function BriefLayout({ children }: { children: React.ReactNode }) {
  return children;
}
