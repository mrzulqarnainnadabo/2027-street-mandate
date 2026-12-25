import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { STATES } from "@/lib/constants";
import { BriefClientContent } from "./BriefClient";

type BriefPageProps = {
  searchParams: Promise<{ state?: string | string[] }>;
};

function selectedStateFromParams(params: { state?: string | string[] }): string | null {
  const rawState = Array.isArray(params.state) ? params.state[0] : params.state;
  const requestedState = typeof rawState === "string" ? rawState.trim() : "";
  return (STATES as readonly string[]).find(
    (candidate) => candidate.toLowerCase() === requestedState.toLowerCase()
  ) ?? null;
}

export async function generateMetadata({ searchParams }: BriefPageProps): Promise<Metadata> {
  const params = await searchParams;
  const state = selectedStateFromParams(params);
  const hasFilter = Boolean(Array.isArray(params.state) ? params.state[0] : params.state);
  return {
    title: state
      ? `${state} State Civic Brief | Civic Mandate Nigeria`
      : "State Civic Briefs | Civic Mandate Nigeria",
    description: state
      ? `Read published community demands recorded for ${state} State. This is a human-reviewed public record, not a poll or ranking.`
      : "Browse published community demands by Nigerian state, duty, office and local government area. Civic briefs are public records, not polls or rankings.",
    alternates: { canonical: "/brief" },
    ...(hasFilter ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function BriefPage({ searchParams }: BriefPageProps) {
  const params = await searchParams;
  const state = selectedStateFromParams(params);
  return (
    <div className="mx-auto min-h-screen max-w-2xl">
      <div className="no-print">
        <Header />
      </div>
      <section className="mx-auto max-w-2xl px-4 pt-6">
        <h1 className="font-display text-2xl font-bold text-forest-900">{state ? `${state} State Civic Brief` : "State Civic Briefs"}</h1>
        <p className="mt-2 text-sm leading-relaxed text-forest-700">
          {state
            ? `Published community demands recorded for ${state} State. This human-reviewed public record is not a poll, ranking or endorsement.`
            : "Browse published community demands by state, duty, public office and local government area. Each brief is a human-reviewed public record, not a poll, ranking or endorsement."}
        </p>
      </section>
      <BriefClientContent />
      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
