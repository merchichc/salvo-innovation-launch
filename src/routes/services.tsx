import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Container, Eyebrow, SectionHead, SiteLayout, CTABand } from "../components/site/SiteChrome";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Salvo Innovation" },
      { name: "description", content: "AI build projects, monthly AI help on retainer, and AI workshops. We find the work your team still does by hand and build the tool that does it." },
      { property: "og:title", content: "Services — Salvo Innovation" },
      { property: "og:description", content: "AI build projects, monthly AI help on retainer, and AI workshops." },
      { property: "og:url", content: "https://salvoinnovation.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://salvoinnovation.com/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});


type Line = { tag: string; title: string; lead: string; body: string; price: string; items: string[]; tone: "paper" | "ink" | "signal" };

const LINES: Line[] = [
  { tag: "01 — Project", title: "An AI build, start to finish", lead: "For one job you want gone.", body: "We start with a workshop to choose the job, then build the tool that does it, using your real data. Your team tests it as we go. You finish with something in daily use and people who know how to run it.", price: "$15k, fixed", items: ["A workshop to choose the job", "The working tool, connected to the systems you already use", "Testing with the people who'll use it", "Training and a plain-English guide", "30 days of fixes after it goes live"], tone: "paper" },
  { tag: "02 — Monthly", title: "AI help on retainer", lead: "For a team without an AI person.", body: "We take one repetitive job at a time, automate it, and look after it. When it's running well, we move on to the next. You get someone who knows how your business works, without hiring one.", price: "From $750 / month", items: ["Your first tool, with no separate build fee", "Small changes as your work changes", "Fixes when something breaks", "A monthly check-in to choose what's next", "3 months to start, then month to month"], tone: "ink" },
  { tag: "03 — Workshop", title: "An AI workshop for your team", lead: "For when you don't know where to start.", body: "We bring together the people who do the work, map where the hours go, and rank what's worth automating. You leave with a short list and a first pick, whether or not you hire us to build it.", price: "$5k per session", items: ["A half or full day, remote or in person", "A map of the work still done by hand", "A ranked list of what to automate", "A written plan for the first one, the next day"], tone: "signal" },
];

const FAQS = [
  { id: "f1", q: "Do we need technical people on our side?", a: "No. We need someone who knows how the work gets done today, and about an hour a week of their time while we build." },
  { id: "f2", q: "Will it work with the software we already have?", a: "Usually. We build around your existing email, spreadsheets, calendar and customer systems. We check that first, and we'll tell you before you pay if something can't be connected." },
  { id: "f3", q: "What happens to our data?", a: "Before we build, we write down what the tool can see, where the data goes and who can get to it. You approve that before anything is connected." },
  { id: "f4", q: "What if the AI gets something wrong?", a: "It will sometimes, so we plan for it. Anything that spends money, or goes to a customer, waits for a person to approve it until you decide otherwise." },
  { id: "f5", q: "Do you work with small teams?", a: "Yes. The monthly plan is built for businesses where one or two people carry all the admin." },
];

function FAQ({ items, defaultOpen = [] }: { items: typeof FAQS; defaultOpen?: string[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set(defaultOpen));
  return (
    <div style={{ borderTop: "2px solid var(--ink-900)" }}>
      {items.map((it) => {
        const isOpen = open.has(it.id);
        return (
          <div key={it.id} style={{ borderBottom: "2px solid var(--ink-900)" }}>
            <button
              onClick={() => {
                const next = new Set(open);
                if (isOpen) next.delete(it.id); else next.add(it.id);
                setOpen(next);
              }}
              style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 4px", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--ink-900)", letterSpacing: "-0.01em" }}
            >
              <span>{it.q}</span>
              <ChevronDown size={22} style={{ transition: "transform 200ms var(--ease-out)", transform: isOpen ? "rotate(180deg)" : "rotate(0)" }} />
            </button>
            {isOpen && (
              <div style={{ padding: "0 4px 22px", fontSize: 16.5, lineHeight: 1.6, color: "var(--text-secondary)" }}>{it.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ServicesPage() {
  return (
    <SiteLayout>
      <section style={{ background: "var(--paper)", position: "relative", overflow: "hidden", borderBottom: "2px solid var(--ink-900)" }}>
        <img src="/brand/brand-stickies.svg" alt="" style={{ position: "absolute", right: -10, bottom: -24, width: "min(24vw, 340px)", opacity: 0.97, pointerEvents: "none" }} />
        <Container style={{ padding: "clamp(56px,8vw,104px) clamp(20px,5vw,56px)", position: "relative" }}>
          <div style={{ maxWidth: 720 }}>
            <Eyebrow>Services</Eyebrow>
            <h1 style={{ textWrap: "balance", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(2.6rem,6vw,4.6rem)", lineHeight: 0.98, letterSpacing: "-0.035em", margin: "18px 0 0", color: "var(--ink-900)" }}>Hand over the work nobody should be doing.</h1>
            <p style={{ marginTop: 22, fontSize: 20, lineHeight: 1.5, color: "var(--text-secondary)", maxWidth: "52ch" }}>Hire us for one project, keep us on by the month, or start with a workshop.</p>
          </div>
        </Container>
      </section>

      <section style={{ padding: "clamp(56px,8vw,104px) 0" }}>
        <Container>
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(56px,8vw,96px)" }}>
            {LINES.map((l) => {
              const dark = l.tone === "ink";
              const fill = l.tone === "signal";
              return (
                <div key={l.tag} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px 56px", alignItems: "center" }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--signal-600)" }}>{l.tag}</div>
                    <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(2rem,4vw,2.8rem)", letterSpacing: "-0.03em", lineHeight: 1.04, margin: "12px 0 8px" }}>{l.title}</h2>
                    <p style={{ fontSize: 19, fontWeight: 700, color: "var(--signal-600)", margin: "0 0 12px" }}>{l.lead}</p>
                    <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--text-secondary)", maxWidth: "50ch", margin: 0 }}>{l.body}</p>
                    <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: "14px 22px", alignItems: "center" }}>
                      <Link to="/contact" className="salvo-btn salvo-btn--primary salvo-btn--md">Book a salvo <ArrowRight size={16} /></Link>
                      <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}>{l.price}</span>
                    </div>
                  </div>
                  <div className={`salvo-card${dark ? " salvo-card--ink" : ""}`} style={{ padding: "clamp(24px,4vw,34px)", ...(fill ? { background: "var(--volt-500)" } : {}) }}>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, letterSpacing: "-0.02em", margin: "0 0 18px", color: dark ? "var(--volt-500)" : "var(--ink-900)" }}>What you get</h3>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 13 }}>
                      {l.items.map((it) => (
                        <li key={it} style={{ display: "flex", gap: 11, fontSize: 16.5, lineHeight: 1.4, fontWeight: 600, color: dark ? "var(--paper)" : "var(--ink-900)" }}>
                          <Check size={19} color={fill ? "var(--ink-900)" : "var(--signal-500)"} strokeWidth={3} style={{ flex: "none", marginTop: 2 }} />{it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section style={{ padding: "clamp(56px,8vw,96px) 0", background: "var(--white)", borderTop: "2px solid var(--ink-900)" }}>
        <Container size="narrow">
          <SectionHead align="center" eyebrow="Questions" title="The usual questions" />
          <div style={{ marginTop: 32 }}>
            <FAQ items={FAQS} defaultOpen={["f1"]} />
          </div>
        </Container>
      </section>

      <CTABand />
    </SiteLayout>
  );
}
