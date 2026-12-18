import type { Metadata } from "next";
import Section from "@/components/Section";
import CTAButton from "@/components/CTAButton";
import {
  advising,
  boardsCurrent,
  boardsPrevious,
  building,
  type PortfolioEntry,
} from "@/lib/portfolio";
import { mainSiteShareImage } from "@/lib/site";

const description =
  "Explore the companies Sid Mofya builds, the founders he advises, his venture capital interests and the institutions he serves.";

export const metadata: Metadata = {
  title: "Portfolio | Sid Mofya",
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio | Sid Mofya",
    description,
    url: "/portfolio",
    type: "website",
    images: [mainSiteShareImage],
  },
};

/** A quiet external link; organisations without a confirmed URL get none. */
function OrganisationLink({ entry }: { entry: PortfolioEntry }) {
  if (!entry.href) return null;

  return (
    <a
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-copper text-[0.9375rem] font-medium"
    >
      Visit {entry.organisation} <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Role({ children }: { children: string }) {
  return (
    <p className="mt-2 text-[0.9375rem] font-medium text-[var(--color-copper)]">{children}</p>
  );
}

function BoardRows({ heading, entries }: { heading: string; entries: PortfolioEntry[] }) {
  return (
    <div className="mt-10">
      <h3 className="eyebrow">{heading}</h3>
      <ul className="mt-4 border-b border-[var(--color-rule)]">
        {entries.map((entry) => (
          <li
            key={entry.organisation}
            className="grid gap-1 border-t border-[var(--color-rule)] py-5 md:grid-cols-[18rem_10rem_1fr] md:gap-8"
          >
            <p className="font-medium text-[var(--color-ink)]">{entry.organisation}</p>
            <p className="text-[0.9375rem] font-medium text-[var(--color-copper)] md:pt-px">
              {entry.role}
            </p>
            <p className="text-[var(--color-ink-muted)]">{entry.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Typography only, no motion: every role is visible on load. The entries live
 * in lib/portfolio.ts; the Venture Capital copy stays here, word for word.
 */
export default function Page() {
  return (
    <>
      <Section className="!pt-16 md:!pt-20 !pb-10 md:!pb-12">
        <div className="max-w-3xl">
          <h1 className="h-hero text-[var(--color-ink)]">Portfolio</h1>
          <p className="lede mt-5">
            I build companies, invest in entrepreneurs, advise founders and serve on boards.
          </p>
          <p className="mt-4 max-w-2xl text-[var(--color-ink-muted)]">
            My interests span natural resources, energy, technology, capital and the
            institutions that help people realise their potential.
          </p>
        </div>
      </Section>

      <Section divider id="building" className="!py-14 md:!py-20">
        <h2 className="h-section text-[var(--color-ink)]">Building</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {building.map((entry) => (
            <article
              key={entry.organisation}
              className="flex flex-col border border-[var(--color-rule)] p-7 md:p-9"
            >
              <h3 className="h-card text-[var(--color-ink)]">{entry.organisation}</h3>
              <Role>{entry.role}</Role>
              <p className="mt-4 text-[var(--color-ink-muted)]">{entry.description}</p>
              {entry.href && (
                <div className="mt-auto pt-6">
                  <OrganisationLink entry={entry} />
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section
        divider
        id="venture-capital"
        className="!py-14 md:!py-20 bg-[var(--color-bg-elev)]"
      >
        <h2 className="h-section text-[var(--color-ink)]">Venture Capital</h2>
        <div className="mt-6 max-w-[35rem] space-y-4 text-[var(--color-ink)]">
          <p>
            I hold economic interests in venture capital funds across the Americas, Europe,
            Africa, the Middle East and Asia Pacific, through a combination of personal
            investments and my former role as Executive Director of the Draper Venture
            Network.
          </p>
          <p>
            I also co-founded Draper Round Table, a platform that enabled family offices and
            private investors to invest alongside established venture capital investors.
          </p>
        </div>
      </Section>

      <Section divider id="advising" className="!py-14 md:!py-20">
        <h2 className="h-section text-[var(--color-ink)]">Advising</h2>
        <p className="mt-6 max-w-[35rem] text-[var(--color-ink-muted)]">
          I work with a small number of founders and leadership teams on strategy, capital
          formation, partnerships and growth.
        </p>
        <div className="mt-8 grid gap-x-12 md:grid-cols-2">
          {advising.map((entry) => (
            <article
              key={entry.organisation}
              className="flex flex-col border-t border-[var(--color-rule)] py-7"
            >
              <h3 className="h-card text-[var(--color-ink)]">{entry.organisation}</h3>
              <Role>{entry.role}</Role>
              <p className="mt-3 text-[var(--color-ink-muted)]">{entry.description}</p>
              {entry.href && (
                <div className="mt-auto pt-4">
                  <OrganisationLink entry={entry} />
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section divider id="boards" className="!py-14 md:!py-20">
        <h2 className="h-section text-[var(--color-ink)]">Boards &amp; Institutions</h2>
        <p className="mt-6 max-w-[35rem] text-[var(--color-ink-muted)]">
          I believe that some of the most consequential work we can do is to build
          institutions that outlive us.
        </p>
        <BoardRows heading="Current" entries={boardsCurrent} />
        <BoardRows heading="Previously" entries={boardsPrevious} />
      </Section>

      <Section divider className="!py-14 md:!py-20">
        <div className="max-w-2xl">
          <h2 className="h-section text-[var(--color-ink)]">Working together</h2>
          <p className="mt-5 text-[var(--color-ink-muted)]">
            I welcome conversations with founders, investors and institutions working on
            consequential problems.
          </p>
          <div className="mt-8">
            <CTAButton href="/contact">Get in touch</CTAButton>
          </div>
        </div>
      </Section>
    </>
  );
}
