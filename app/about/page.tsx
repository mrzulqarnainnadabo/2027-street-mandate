import Link from "next/link";
import { ISEYC_WORDMARK_SRC, ISEYC_WEB, ISEYC_EMAIL, CIVIC_BRAIN_URL, CIVIC_OBSERVATORY_URL } from "@/lib/brand";
import { PUBLISHED_DEMAND_LABEL } from "@/lib/record-classes";

export const metadata = {
  title: "About Civic Mandate Nigeria | ISEYC",
  description:
    "A non-partisan civic learning and community participation platform helping Nigerians understand citizenship, public institutions and community priorities.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <div className="mb-8 flex justify-center">
        <img
          src={ISEYC_WORDMARK_SRC}
          alt="ISEYC — Initiative for Sustainable Evolution for Youth and Community"
          width={240}
          height={64}
          className="h-auto w-full max-w-[240px] object-contain"
        />
      </div>
      <h1 className="text-center font-display text-2xl font-bold text-forest-900">
        About Civic Mandate Nigeria
      </h1>
      <p className="mt-2 text-center text-sm text-forest-600">Civic Mandate Nigeria</p>
      <p className="mt-3 text-center text-xs font-medium text-gold-600">
        Understand your rights. Know your responsibilities. Participate in your community.
      </p>

      <div className="paper-card mt-8 space-y-4 rounded-2xl p-5 text-sm leading-relaxed text-forest-800">
        <p>
          Built by the{" "}
          <strong>Initiative for Sustainable Evolution for Youth and Community (ISEYC)</strong> —
          youth-led, non-partisan, CAC-registered. This instrument is for every state and the FCT.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">What this is</h2>
        <p>
          Civic Mandate Nigeria is a non-partisan civic learning and community participation platform.
          It helps people understand citizenship, rights and responsibilities, how federal, state and
          local institutions work, and how to participate constructively in public life. Citizens can
          also document a concrete community priority, identify a relevant public duty and locate it
          geographically. After human review, accepted demands may become published Civic Mandate records.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">How it connects to ISEYC's national infrastructure</h2>
        <p>
          The Nigeria Development &amp; Evidence Observatory is the shared evidence and geographic
          intelligence infrastructure for all ISEYC departments. Civic Brain helps explain public
          issues using authorized evidence. Civic Mandate owns civic learning, participation and
          human-reviewed published community demands. These products are connected, but they do not
          share the same publication rules or data responsibilities.
        </p>
        <p className="flex flex-wrap gap-3">
          <a className="underline" href={CIVIC_OBSERVATORY_URL} target="_blank" rel="noreferrer">Explore the Observatory</a>
          <a className="underline" href={CIVIC_BRAIN_URL} target="_blank" rel="noreferrer">Ask Civic Brain</a>
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">What this is not</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Not a candidate ranking or “who is leading” poll</li>
          <li>Not an endorsement of any party or aspirant</li>
          <li>Not a prediction of election outcomes</li>
          <li>Not a substitute for INEC or any official institution</li>
          <li>Not a claim to speak for every Nigerian</li>
        </ul>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">Record type</h2>
        <p>
          Published rows are labelled <strong>{PUBLISHED_DEMAND_LABEL}</strong>. That label means
          the demand passed human review for clarity and safety. It does not mean the demand is a
          vote, a ranking, or an endorsement.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">Publication gate</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Only submissions marked Published appear on Civic Pulse, State Civic Briefs, and public detail pages.</li>
          <li>ISEYC may refuse threats, hate, party slogans, candidate promotion, empty noise, or content that risks harm.</li>
          <li>Empty public record is not a ranking and not a system failure.</li>
        </ul>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">Responsibility map</h2>
        <p>
          The responsibility map is an ISEYC pilot classification of which offices often relate to a duty (Primary, Shared, or
          Unclear). It is a navigation aid, not a legal finding and not a ranking of people.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">Use of published demands</h2>
        <p>
          Publication preserves a citizen demand as public civic data. ISEYC may use briefs to request
          attention and document responses, but this platform does not provide emergency assistance,
          government services, jobs, food, healthcare, or security. A published demand is not proof that
          an office has accepted responsibility or delivered a result.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">Safety and corrections</h2>
        <p>
          Do not submit passwords, bank details, phone numbers, exact home addresses, or information
          that could put you or another person at risk. Evidence is optional. Contact ISEYC if a
          published record contains a serious error, exposes personal information, or needs a safety
          correction. We will assess correction and takedown requests rather than silently changing the
          public record.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">
          Why office and geography
        </h2>
        <p>
          Delivery is local as well as national. Tying a demand to an office and a place makes it
          harder to treat citizens as a faceless crowd. If you are unsure which office is
          responsible, you may still submit — the demand still matters.
        </p>

        <h2 className="pt-1 font-display text-base font-bold text-forest-900">Privacy</h2>
        <p>
          Optional age and gender are hidden behind an optional disclosure and are for internal
          understanding only — they are not shown on the public wall. Device information helps limit
          spam and is not published. The mandate sentence becomes public only after publication.
        </p>

        <p className="text-xs text-forest-600">
          Contact:{" "}
          <a className="underline" href={`mailto:${ISEYC_EMAIL}`}>
            {ISEYC_EMAIL}
          </a>
          {" \u00b7 "}
          <a className="underline" href={ISEYC_WEB} target="_blank" rel="noreferrer">
            www.iseyc.com.ng
          </a>
        </p>
      </div>

      <p className="mt-8 flex flex-col items-center gap-2 text-center text-sm">
        <Link href="/map" className="font-semibold text-forest-700 underline underline-offset-2">
          Responsibility map
        </Link>
        <Link href="/" className="text-sm font-semibold text-forest-600 underline underline-offset-2">
          \u2190 Back to Civic Mandate
        </Link>
      </p>
    </div>
  );
}
