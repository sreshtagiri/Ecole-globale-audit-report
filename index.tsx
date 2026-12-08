import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PrintButton } from "@/components/print-button";
import * as d from "@/lib/audit-data";
import type { Issue, Priority } from "@/lib/audit-data";
import filmstrip from "@/assets/lighthouse-filmstrip-mobile.jpg.asset.json";
import psiDesktop from "@/assets/psi-desktop.png.asset.json";
import psiMobile from "@/assets/psi-mobile.png.asset.json";

const title = "Ecole Globale Website Audit — Speed & SEO Report";
const description =
  "Performance, SEO, mobile and technical audit of ecoleglobale.com for the keyword “School in Dehradun”, with PageSpeed Insights data, competitor analysis and a priority-wise action plan.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections: [string, string][] = [
  ["summary", "Executive summary"],
  ["overview", "Overview"],
  ["performance", "Performance"],
  ["seo", "SEO"],
  ["mobile", "Mobile"],
  ["technical", "Technical SEO"],
  ["competitors", "Competitors"],
  ["plan", "Action plan"],
  ["limits", "Limitations"],
  ["conclusion", "Conclusion"],
];

const priorities: Priority[] = ["Critical", "High", "Medium", "Low"];

const priorityClass: Record<Priority, string> = {
  Critical: "bg-critical text-primary-foreground",
  High: "bg-high text-primary-foreground",
  Medium: "bg-medium text-primary-foreground",
  Low: "bg-low text-primary-foreground",
};

function PriorityBadge({ p }: { p: Priority }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${priorityClass[p]}`}>
      {p}
    </span>
  );
}

function StatusBadge({ s }: { s: string }) {
  const tone =
    s === "Verified" || s === "Pass" || s === "Good"
      ? "border-pass text-pass"
      : s === "Fail" || s === "Poor" || s === "Failed"
        ? "border-critical text-critical"
        : "border-medium text-medium";
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tone}`}>
      {s}
    </span>
  );
}

const badgeWords = new Set(["Pass", "Fail", "Good", "Poor", "Failed", "Needs improvement", "Partial", "Minor issue", "Check manually"]);
const cell = (v: string): ReactNode => (badgeWords.has(v) ? <StatusBadge s={v} /> : v);

function Section({ id, n, heading, intro, children }: { id: string; n: number; heading: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-border py-12 sm:py-16 print:py-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Section {String(n).padStart(2, "0")}</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{heading}</h2>
      {intro ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">{intro}</p> : null}
      <div className="mt-8 space-y-10">{children}</div>
    </section>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-xl font-semibold">{children}</h3>;
}

function Note({ children }: { children: ReactNode }) {
  return <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{children}</p>;
}

function DataTable({ caption, note, head, rows }: { caption: string; note?: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="break-inside-avoid space-y-3">
      <Sub>{caption}</Sub>
      {note ? <Note>{note}</Note> : null}
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              {head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border align-top even:bg-muted/50">
                {r.map((c, j) => (
                  <td key={j} className={`px-4 py-3 leading-relaxed ${j === 0 ? "font-medium" : ""}`}>
                    {typeof c === "string" ? cell(c) : c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CodeBlock({ title, note, code }: { title: string; note?: string; code: string }) {
  return (
    <figure className="break-inside-avoid overflow-hidden rounded-md border border-border bg-card">
      <figcaption className="border-b border-border px-4 py-3">
        <p className="text-sm font-semibold">{title}</p>
        {note ? <p className="mt-1 text-sm text-muted-foreground">{note}</p> : null}
      </figcaption>
      <pre className="overflow-x-auto bg-primary p-4 font-mono text-xs leading-relaxed text-primary-foreground">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function Shot({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="break-inside-avoid overflow-hidden rounded-md border border-border bg-card">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="h-auto w-full" />
      <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function IssueList({ caption, issues }: { caption: string; issues: Issue[] }) {
  return (
    <div className="space-y-4">
      <Sub>{caption}</Sub>
      {issues.map((it) => (
        <article key={it.id} id={it.id} className="break-inside-avoid rounded-md border border-border bg-card">
          <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-4 py-3 sm:px-5">
            <span className="font-mono text-sm font-medium text-accent">{it.id}</span>
            <h4 className="min-w-0 flex-1 basis-56 font-semibold leading-snug">{it.title}</h4>
            <span className="flex gap-2">
              <PriorityBadge p={it.priority} />
              <StatusBadge s={it.status} />
            </span>
          </header>
          <dl className="grid gap-px bg-border md:grid-cols-2">
            {(
              [
                ["1. Identified issue", it.problem],
                ["2. Why it matters", it.impact],
                ["3. Recommended solution", it.solution],
                ["4. Expected benefit", it.benefit],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="min-w-0 bg-card px-4 py-4 sm:px-5">
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted-foreground">{k}</dt>
                <dd className="mt-2 text-sm leading-relaxed wrap-anywhere">{v}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}

function scoreTone(n: number) {
  return n >= 90 ? "text-pass" : n >= 50 ? "text-medium" : "text-critical";
}

const toneClass = { bad: "text-critical", warn: "text-medium", good: "text-pass" } as const;

function Index() {
  const allIssues = [...d.performanceIssues, ...d.seoIssues, ...d.mobileIssues, ...d.technicalIssues];
  const byPriority = (p: Priority) => allIssues.filter((i) => i.priority === p);

  return (
    <div className="min-h-screen">
      <header className="bg-primary text-primary-foreground print:bg-transparent print:text-foreground">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-foreground/70 print:text-muted-foreground">
            Website audit report · Performance &amp; SEO
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Ecole Globale International Girls&rsquo; School
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 print:text-foreground">
            A page-speed, SEO and competitor audit of ecoleglobale.com, measured on the live website for the search
            keyword &ldquo;{d.meta.keyword}&rdquo;.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-primary-foreground/20 pt-8 text-sm sm:grid-cols-4">
            {(
              [
                ["Prepared by", d.meta.author],
                ["Submitted to", d.meta.submittedTo],
                ["Audit date", d.meta.date],
                ["Website", "www.ecoleglobale.com"],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-primary-foreground/60 print:text-muted-foreground">
                  {k}
                </dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <span className="inline-block rounded-full bg-background p-0.5">
              <PrintButton />
            </span>
          </div>
        </div>
      </header>

      <nav aria-label="Report sections" className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm print:hidden">
        <ul className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-3 py-2 text-sm sm:px-6">
          {sections.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="block rounded-full px-3 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Section id="summary" n={1} heading="Executive summary">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {d.headline.map((h) => (
              <div key={h.label} className="rounded-md border border-border bg-card p-4">
                <p className={`font-display text-3xl font-semibold ${toneClass[h.tone]}`}>{h.value}</p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{h.label}</p>
              </div>
            ))}
          </div>
          <ol className="max-w-3xl space-y-4 text-base leading-relaxed">
            {d.execSummary.map((t, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <DataTable
            caption="Issues by priority"
            head={["Priority", "Deadline", "Issues", "References"]}
            rows={priorities.map((p) => [
              <PriorityBadge key="p" p={p} />,
              d.deadlines[p],
              String(byPriority(p).length),
              byPriority(p).map((i) => i.id).join(", "),
            ])}
          />
        </Section>

        <Section
          id="overview"
          n={2}
          heading="Website overview and method"
          intro="Every figure in this report was measured on the live site on the audit date or is a clearly labelled third-party estimate. Nothing has been assumed."
        >
          <DataTable caption="Site profile" head={["Item", "Detail"]} rows={d.overview} />
          <DataTable caption="Tools and methods" head={["Tool", "What it was used for"]} rows={d.methods} />
          <div className="rounded-md border border-border bg-card p-5 text-sm leading-relaxed">
            <Sub>How to read the labels</Sub>
            <ul className="mt-3 space-y-2">
              <li className="flex flex-wrap items-center gap-2">
                <StatusBadge s="Verified" /> Observed directly in the page code, a server response or a test result.
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <StatusBadge s="Needs testing" /> A likely issue that could not be fully confirmed in this audit.
              </li>
              <li>
                <strong>Lab data</strong> is a single simulated test. <strong>Field data</strong> is what real Chrome users
                experienced over the last 28 days (Chrome UX Report) and is what Google uses to assess a page.
              </li>
              <li>
                <strong>Semrush figures</strong> are estimates for searches in India, not measured visits.
              </li>
            </ul>
          </div>
        </Section>

        <Section
          id="performance"
          n={3}
          heading="Website performance audit"
          intro="Real visitors experience a slow first response and a slow largest paint, and the page fails Google's Core Web Vitals assessment on both mobile and desktop. The causes are page weight, server response time and tracking scripts."
        >
          <div className="space-y-3">
            <Sub>Google PageSpeed Insights scores (home page, out of 100)</Sub>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {d.psiScores.map((s) => (
                <div key={s.label} className="rounded-md border border-border bg-card p-4">
                  <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                  <p className="mt-3 flex items-baseline gap-2">
                    <span className={`font-display text-4xl font-semibold ${scoreTone(s.mobile)}`}>{s.mobile}</span>
                    <span className="font-mono text-xs text-muted-foreground">mobile</span>
                  </p>
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className={`font-display text-2xl font-semibold ${scoreTone(s.desktop)}`}>{s.desktop}</span>
                    <span className="font-mono text-xs text-muted-foreground">desktop</span>
                  </p>
                </div>
              ))}
            </div>
            <Note>Captured 7 Dec 2026, 4:05 PM UTC, Lighthouse 13.6.0, emulated Moto G Power on slow 4G (mobile).</Note>
          </div>

          <DataTable
            caption="Core Web Vitals — real-user field data"
            note="Chrome UX Report, this URL, latest 28-day period. LCP measures loading, INP measures how quickly the page reacts to taps and clicks, CLS measures how much the layout jumps."
            head={["Metric", "Mobile", "Rating", "Desktop", "Rating", "Target"]}
            rows={d.fieldData}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Shot
              src={psiMobile.url}
              alt="PageSpeed Insights mobile report for ecoleglobale.com showing a failed Core Web Vitals assessment and a performance score of 85"
              caption="Screenshot 1 — PageSpeed Insights, mobile, 7 Dec 2026."
              width={980}
              height={1600}
            />
            <Shot
              src={psiDesktop.url}
              alt="PageSpeed Insights desktop report for ecoleglobale.com showing a failed Core Web Vitals assessment and a performance score of 72"
              caption="Screenshot 2 — PageSpeed Insights, desktop, 7 Dec 2026."
              width={980}
              height={1600}
            />
          </div>

          <DataTable
            caption="Lab measurements from two independent tests"
            note={d.labNote}
            head={["Metric", "PSI mobile", "PSI desktop", "Lighthouse run mobile", "Lighthouse run desktop"]}
            rows={d.labCompare}
          />

          <Shot
            src={filmstrip.url}
            alt="Filmstrip of the mobile home page loading, with frames from 1.1 to 8.7 seconds"
            caption="Screenshot 3 — loading filmstrip from the independent mobile Lighthouse run. The first frame (1.1 s) is blank; the later frames show the hero slider still rotating."
            width={2126}
            height={560}
          />

          <DataTable caption="Performance diagnostics" head={["Check", "Finding", "Result"]} rows={d.diagnostics} />
          <DataTable caption="Page weight by type (independent mobile run)" head={["Resource type", "Requests", "Transfer size"]} rows={d.weight} />
          <DataTable caption="Largest files" head={["File", "Size"]} rows={d.largest} />
          <DataTable caption="Third-party scripts (independent mobile run)" head={["Provider", "Transfer size", "Main-thread blocking"]} rows={d.thirdParty} />
          <DataTable caption="Server response and caching" head={["Check", "Result"]} rows={d.serverChecks} />
          <IssueList caption="Performance issues and recommendations" issues={d.performanceIssues} />
        </Section>

        <Section
          id="seo"
          n={4}
          heading="Advanced SEO audit"
          intro="The site has strong authority and rankings, but its on-page signals are weaker than those of competing schools. The improvements below are specific to the pages reviewed."
        >
          <DataTable caption="Home page on-page elements" head={["Element", "Finding", "Assessment"]} rows={d.onPage} />
          <DataTable caption="Site-wide crawl summary (149 pages)" head={["Check", "Result"]} rows={d.siteWide} />
          <DataTable
            caption="Estimated current rankings"
            note="Source: Semrush, India database. The ranking address is the malformed URL produced by the invalid canonical tag (see T1)."
            head={["Keyword", "Position", "Monthly searches", "Ranking URL"]}
            rows={d.rankings}
          />
          <DataTable
            caption="Recommended primary and secondary keywords"
            note="Source: Semrush, India database. Difficulty is Semrush's 0–100 estimate of how hard it is to rank; lower is easier."
            head={["Keyword", "Role", "Monthly searches", "Difficulty", "Target page"]}
            rows={d.keywords}
          />
          <DataTable caption="Search intent for “School in Dehradun”" head={["Question", "Finding"]} rows={d.intent} />
          <DataTable caption="Recommended title tags" head={["Page", "Current title", "Recommended title (under 60 characters)"]} rows={d.titleRewrites} />
          <DataTable
            caption="Recommended home page meta description"
            head={["Version", "Text"]}
            rows={[
              ["Current", d.metaRewrite.current],
              ["Recommended (150 characters)", d.metaRewrite.proposed],
            ]}
          />
          <DataTable caption="Recommended home page heading structure" head={["Level", "Heading"]} rows={d.headingPlan} />
          <IssueList caption="SEO issues and recommendations" issues={d.seoIssues} />
        </Section>

        <Section
          id="mobile"
          n={5}
          heading="Mobile optimisation and mobile-first indexing"
          intro="Google indexes the mobile version of a site first. The site serves the same content to mobile crawlers and the layout fits a phone screen; the weaknesses are speed and a few controls."
        >
          <DataTable caption="Mobile checks" head={["Check", "Finding", "Result"]} rows={d.mobileChecks} />
          <Note>Mobile speed problems are covered by issues P1–P5 in the performance section and are not repeated here.</Note>
          <IssueList caption="Mobile usability issue" issues={d.mobileIssues} />
        </Section>

        <Section
          id="technical"
          n={6}
          heading="Technical SEO"
          intro="HTTPS and the main redirects are correct. Four critical faults affect every page and appear to come from one incorrect site-address setting in the CMS."
        >
          <DataTable caption="Technical checklist" head={["Check", "Finding", "Result"]} rows={d.technicalChecks} />
          <DataTable caption="Redirect tests" head={["Requested URL", "Response", "Steps", "Assessment"]} rows={d.redirects} />
          <div className="space-y-4">
            <Sub>Evidence from the live site</Sub>
            {d.evidence.map((e) => (
              <CodeBlock key={e.title} {...e} />
            ))}
          </div>
          <IssueList caption="Technical issues and recommendations" issues={d.technicalIssues} />
          <div className="space-y-4">
            <Sub>Ready-to-use corrections</Sub>
            {d.fixes.map((f) => (
              <CodeBlock key={f.title} {...f} />
            ))}
          </div>
        </Section>

        <Section
          id="competitors"
          n={7}
          heading="Competitor SEO analysis"
          intro="Four Dehradun boarding schools that appear beside Ecole Globale in Semrush's top 10 for “schools in Dehradun” and “boarding school in Dehradun” were compared. No competitor figure has been estimated by the author."
        >
          <DataTable
            caption="Search visibility and authority"
            note="Source: Semrush, India database. All values are estimates; compare the ratios rather than the absolute numbers."
            head={["School", "Organic keywords", "Est. monthly traffic", "Authority score", "Referring domains", "Backlinks"]}
            rows={d.competitorDomains}
          />
          <DataTable
            caption="Who ranks in the top 10"
            note="Source: Semrush, India database."
            head={["Position", "“schools in dehradun”", "“boarding school in dehradun”"]}
            rows={d.serp}
          />
          <DataTable
            caption="Home page on-page comparison"
            note="Measured from each site's home page HTML on the audit date. TonsBridge blocked the automated request and is not included."
            head={["Element", "Ecole Globale", "Hopetown", "Kasiga", "Asian School"]}
            rows={d.competitorOnPage}
          />
          <DataTable
            caption="Mobile speed under identical test conditions"
            note="Lighthouse 12.8.2, mobile profile, same test server, one run each."
            head={["School", "Performance score", "LCP", "Total Blocking Time", "CLS", "Page size"]}
            rows={d.competitorSpeed}
          />
          <DataTable caption="SEO advantages and weaknesses of Ecole Globale" head={["Type", "Finding"]} rows={d.swot} />
          <DataTable caption="Keyword opportunities and content gaps" head={["Opportunity", "Evidence and action"]} rows={d.opportunities} />
        </Section>

        <Section
          id="plan"
          n={8}
          heading="Practical implementation plan"
          intro="Each action refers to a numbered issue above, where the full problem, reason and solution are given."
        >
          {priorities.map((p) => (
            <DataTable
              key={p}
              caption={`${p} — ${d.deadlines[p].toLowerCase()}`}
              head={["Ref", "Issue", "Recommended solution", "Expected benefit"]}
              rows={byPriority(p).map((i) => [
                <a key="r" href={`#${i.id}`} className="font-mono text-accent underline-offset-4 hover:underline">
                  {i.id}
                </a>,
                i.title,
                i.solution,
                i.benefit,
              ])}
            />
          ))}
        </Section>

        <Section
          id="limits"
          n={9}
          heading="Limitations and items needing further testing"
          intro="These points are listed separately so that estimates and unconfirmed items are not mistaken for verified findings."
        >
          <DataTable caption="Not verified in this audit" head={["Item", "Explanation and how to check"]} rows={d.furtherTesting} />
        </Section>

        <Section id="conclusion" n={10} heading="Final conclusion">
          <div className="max-w-3xl space-y-4 text-base leading-relaxed">
            <p>
              Ecole Globale starts from a position of strength. It has the widest keyword footprint of the schools
              compared, a healthy backlink profile and, by Semrush&rsquo;s estimate, first place for &ldquo;schools in
              Dehradun&rdquo; and &ldquo;boarding school in Dehradun&rdquo;. The task is therefore to protect and extend that
              position.
            </p>
            <p>
              Two things threaten it. The first is technical: invalid canonical tags have attached the site&rsquo;s best
              rankings to a malformed address behind a two-step redirect, the sitemap and social tags carry the same
              fault, and missing pages return the home page instead of a 404. The second is speed: real-user data
              shows the home page failing Core Web Vitals, with a 2.3-second server response on mobile, 12.6 MB of
              unoptimised images, a 38.5 MB video and six tracking tags.
            </p>
            <p>
              Competitors with less authority have better on-page foundations: an H1, schema markup, valid canonicals
              and two to three times more home page content. Closing these gaps is inexpensive.
            </p>
            <p>
              The recommended order is: correct the four critical faults immediately, complete image, video, script
              and server optimisation with the H1, descriptions and schema within 7 days, and finish content, linking
              and security improvements within 15 to 30 days. Progress should be confirmed with the Core Web Vitals
              and Performance reports in Google Search Console.
            </p>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground sm:px-8">
          Website audit report for {d.meta.school}. Prepared by {d.meta.author} for {d.meta.submittedTo}, {d.meta.date}.
          Independent assessment; not affiliated with the school.
        </div>
      </footer>
    </div>
  );
}
