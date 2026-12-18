import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Building the digital home of an artist",
  description: "A product and commerce exploration for Art&Co.",
};

const OPPS = [
  ["Connect storytelling with acquisition", "Commerce emerges from the archive, the series and the studio, rather than living in a separate shop."],
  ["Build direct collector relationships", "Accounts, registrations and a studio letter turn anonymous buyers into known collectors over decades."],
  ["Protect scarcity and authenticity", "Numbered editions, per-collector limits, reservations and registered certificates."],
  ["Reduce operational complexity", "One release workflow, one order ledger, a launch checklist and a live monitor a small team can run."],
  ["Learn from every release", "A GA4-ready event layer that separates enquiries from purchases and informs the next edition."],
  ["Reusable infrastructure", "A data model (artwork, edition, offer) and commerce adapter that can serve future artists."],
];

const ROADMAP: [string, string, string[]][] = [
  ["Phase 1", "First 90 days", ["Confirm the commercial model", "Audit existing digital assets", "Understand technology decisions already made", "Launch the first transactional release", "Implement reliable tracking", "Establish operational processes", "Capture collector feedback"]],
  ["Phase 2", "Months 3 to 6", ["Collector accounts", "CRM integration", "International optimisation", "Additional purchase mechanisms", "Improved release management", "Conversion optimisation"]],
  ["Phase 3", "Months 6 to 12", ["Collector community", "Personalised experiences", "Expanded catalogue", "Potential multi-artist infrastructure", "Advanced analytics", "Provenance and lifecycle services"]],
];

const CRITERIA = ["Time to market", "Cost", "Creative flexibility", "Operational complexity", "Maintenance", "International scalability", "Multi-artist potential", "Custom release mechanics"];
const OPTIONS: { name: string; desc: string; scores: [number, string][] }[] = [
  {
    name: "Webflow + Shopify",
    desc: "Keep the existing Webflow site; add Shopify (Buy Button or checkout links) for transactions.",
    scores: [[3, "Weeks"], [3, "Lowest"], [2, "Editorial yes, commerce limited"], [2, "Two systems to keep in sync"], [3, "Light"], [2, "Shopify Markets, split UX"], [1, "One site per artist"], [1, "Drops, queues and reservations are hard"]],
  },
  {
    name: "Custom Shopify theme",
    desc: "Rebuild the site as a bespoke Liquid theme on Shopify, with apps for editions and pre-orders.",
    scores: [[2, "1–3 months"], [2, "Moderate"], [2, "Good within theme limits"], [3, "One admin"], [2, "App dependencies"], [3, "Markets, native"], [2, "Store per artist, shared theme"], [2, "Possible with apps and Functions"]],
  },
  {
    name: "Headless Shopify + Next.js",
    desc: "Custom Next.js front end (like this prototype) on the Storefront API, Shopify as commerce engine.",
    scores: [[1, "3–5 months"], [1, "Highest build cost"], [3, "Unconstrained"], [1, "Requires engineering ownership"], [1, "Ongoing dev team"], [3, "Markets via API"], [3, "One platform, many artists"], [3, "Full control, server-side inventory"]],
  },
];

const QUESTIONS = [
  "What is the first product being released?",
  "Who is the primary collector?",
  "Is the existing website part of the future platform?",
  "Which rights and distribution agreements already exist?",
  "What level of scarcity is appropriate?",
  "Which countries will be supported?",
  "What defines a successful first launch?",
  "Will multiple artists share the same infrastructure?",
];

function Dots({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} of 3`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={`h-1.5 w-1.5 rounded-full ${i < n ? "bg-charcoal" : "bg-line"}`} />
      ))}
    </span>
  );
}

export default function Page() {
  return (
    <div className="bg-paper">
      <header className="border-b border-line">
        <div className="wrap flex h-16 items-center justify-between text-[13px]">
          <Link href="/" className="display text-[1.25rem]">
            Guillermo Forchino <span className="text-muted">· prototype</span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/" className="link-reveal">
              Storefront
            </Link>
            <Link href="/studio" className="link-reveal">
              Studio
            </Link>
          </nav>
        </div>
      </header>

      <section className="wrap pb-20 pt-20 md:pt-28">
        <p className="eyebrow">For Art&amp;Co leadership · private presentation</p>
        <h1 className="display mt-6 max-w-5xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
          Building the digital home <span className="display-italic">of an artist.</span>
        </h1>
        <p className="lede mt-8 max-w-2xl text-charcoal/80">A product and commerce exploration for Art&amp;Co.</p>
        <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-charcoal/80">
          This prototype explores how an artist’s editorial website with enquiry-based sales could become a complete direct-to-collector platform: an archive that stays valuable when nothing is for sale, three distinct ways to acquire, a release mechanism that protects scarcity, a private collector account, and the operating tools a small founding team needs on launch day. It uses Guillermo Forchino as a case study. It is independent and not commissioned or endorsed by the artist, his studio, Art&amp;Co or THMG.
        </p>
      </section>

      <section className="wrap border-t border-line py-20" aria-labelledby="opp">
        <h2 id="opp" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
          Opportunities
        </h2>
        <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {OPPS.map(([t, d], i) => (
            <li key={t} className="bg-paper p-6">
              <p className="text-[12px] tabular-nums text-muted">0{i + 1}</p>
              <p className="display mt-2 text-[1.6rem] leading-tight">{t}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-charcoal/75">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap border-t border-line py-20" aria-labelledby="how">
        <h2 id="how" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
          What the prototype demonstrates
        </h2>
        <div className="mt-10 grid gap-10 text-[14px] leading-relaxed md:grid-cols-3">
          <div>
            <p className="font-medium">Artwork · Edition · Offer</p>
            <p className="mt-2 text-charcoal/75">An artwork lives permanently in the archive. An edition is a physical interpretation. An offer sets price, channel, territories and timing. This separation lets one work be archived, enquired about and released as an edition without duplicated content.</p>
          </div>
          <div>
            <p className="font-medium">Three acquisition journeys</p>
            <p className="mt-2 text-charcoal/75">Fine art by enquiry (contextual forms, private viewings, advisors), limited editions by release (registration, early access, reservation, waitlist, archive) and a speculative category of objects that can coexist without diluting positioning.</p>
          </div>
          <div>
            <p className="font-medium">Operations</p>
            <p className="mt-2 text-charcoal/75">A Studio with consistent metrics from one order ledger, release configuration, order management, a launch checklist and a live monitor with a rehearsed payment-provider incident.</p>
          </div>
        </div>
        <p className="caption mt-8">Press “.” anywhere to open presentation mode. Every commercial figure is simulated; artist facts come from forchino.com.</p>
      </section>

      <section className="wrap border-t border-line py-20" aria-labelledby="road">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="road" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
            Proposed roadmap
          </h2>
          <p className="caption">A working hypothesis, to be validated in the first weeks.</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {ROADMAP.map(([p, when, items]) => (
            <div key={p} className="border-t-2 border-charcoal pt-4">
              <p className="text-[12px] text-muted">{p}</p>
              <p className="display text-[1.8rem]">{when}</p>
              <ul className="mt-4 space-y-2 text-[14px]">
                {items.map((i) => (
                  <li key={i} className="border-b border-line pb-2">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap border-t border-line py-20" aria-labelledby="tech">
        <h2 id="tech" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
          Technology decision
        </h2>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-charcoal/80">
          The right architecture depends on the existing investment, commercial requirements, launch calendar and internal capabilities. This prototype is headless by design, to show what is possible; it is not a recommendation to start there.
        </p>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[760px] text-[13px]">
            <thead>
              <tr className="border-b border-charcoal">
                <th className="w-48 py-3 text-left font-normal text-muted">Criterion</th>
                {OPTIONS.map((o) => (
                  <th key={o.name} className="py-3 pr-4 text-left align-bottom font-normal">
                    <span className="display block text-[1.4rem] leading-tight">{o.name}</span>
                    <span className="mt-1 block text-[12px] text-muted">{o.desc}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((c, ci) => (
                <tr key={c} className="border-b border-line">
                  <td className="py-3 text-muted">{c}</td>
                  {OPTIONS.map((o) => (
                    <td key={o.name} className="py-3 pr-4">
                      <span className="flex items-center gap-3">
                        <Dots n={o.scores[ci][0]} />
                        {o.scores[ci][1]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="caption mt-3">Three dots = most favourable for that criterion. Qualitative judgement, to be refined with real constraints.</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="border-l-2 border-bronze pl-5">
            <p className="font-medium">Recommendation</p>
            <p className="mt-2 text-[14px] leading-relaxed text-charcoal/80">
              Validate the simplest viable architecture first. If the existing Webflow site is staying, launch the first release with Shopify behind it, measure demand and operations, and move to a custom theme or headless only when release mechanics, multi-artist ambitions or creative requirements clearly justify the cost.
            </p>
          </div>
          <div className="border-l-2 border-line pl-5">
            <p className="font-medium">Non-negotiable in any option</p>
            <p className="mt-2 text-[14px] leading-relaxed text-charcoal/80">
              Server-side inventory and reservations (the client-side simulation here is illustrative only), idempotent payment webhooks, tax and duties handled by the provider, reliable analytics, and a tested incident plan before the first drop.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap border-t border-line py-20" aria-labelledby="q">
        <h2 id="q" className="display text-[clamp(2.2rem,4vw,3.4rem)]">
          Questions to validate
        </h2>
        <ol className="mt-10 grid gap-x-10 md:grid-cols-2">
          {QUESTIONS.map((q, i) => (
            <li key={q} className="flex gap-4 border-b border-line py-4 text-[15px]">
              <span className="tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              {q}
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap border-t border-line py-20" aria-labelledby="about">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="about" className="display text-[clamp(2.2rem,4vw,3.4rem)] md:col-span-4">
            About the prototype
          </h2>
          <div className="md:col-span-7 md:col-start-6">
            <p className="lede">An independent product exploration by Sylvain De Muynck. Entrepreneur, product builder and full-stack developer.</p>
            <p className="mt-6 text-[15px] leading-relaxed text-charcoal/80">
              Built with Next.js, React, TypeScript, Tailwind CSS, Motion, Recharts and Zustand. Commerce logic sits behind a replaceable adapter so a Shopify Storefront API integration can replace the local mock. Artist information is limited to what forchino.com publishes; where it is not published, values are marked as demonstration data. Artwork photographs are the artist’s own, loaded directly from forchino.com and credited; they are not re-hosted here.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-[14px]">
              <Link href="/" className="link">
                Open the storefront
              </Link>
              <Link href="/releases/the-golfer-studio-edition-01" className="link">
                The release
              </Link>
              <Link href="/studio" className="link">
                The Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
