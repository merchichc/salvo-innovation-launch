import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Container, Eyebrow, SectionHead, SiteLayout, CTABand } from "../components/site/SiteChrome";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Salvo Innovation" },
      { name: "description", content: "AI workshops at $5k, build projects at $15k, and monthly AI help from $750. Clear prices, no surprises." },
      { property: "og:title", content: "Pricing — Salvo Innovation" },
      { property: "og:description", content: "AI workshops, build projects, and monthly AI help from $750." },
      { property: "og:url", content: "https://salvoinnovation.com/pricing" },
    ],
    links: [{ rel: "canonical", href: "https://salvoinnovation.com/pricing" }],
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
  component: PricingPage,
});


const TIERS = [
  { name: "Spark", price: "$5k", unit: "/ session", tag: "Workshop", desc: "Find out where AI would save your team the most time.", features: ["A half or full day, remote or in person", "A map of the work still done by hand", "A ranked list of what to automate", "A written plan for the first one, the next day"], cta: "Book a Spark", highlight: false },
  { name: "Salvo", price: "$15k", unit: "/ project", tag: "Project", desc: "One job chosen, automated and in daily use.", features: ["The Spark workshop, included", "A working tool on your real data", "Connected to the systems you already use", "Training and a plain-English guide", "30 days of fixes after it goes live"], cta: "Book a Salvo", highlight: false },
  { name: "Fleet", price: "$750", unit: "/ month and up", tag: "Monthly", desc: "One repetitive job at a time, automated and looked after.", features: ["First tool built, no separate build fee", "Small changes as your work changes", "Fixes when something breaks", "A monthly check-in to choose what's next", "3 months to start, then month to month"], cta: "Start with Fleet", highlight: true },
];

const FAQS = [
  { id: "p1", q: "What's not included?", a: "Subscriptions to the software and AI services your tool runs on. They're set up in your name and billed to you, and we estimate the monthly cost before you commit. Travel for in-person sessions is billed at cost." },
  { id: "p2", q: "What makes a monthly plan cost more than $750?", a: "The size of the job. $750 covers one straightforward job, such as reminders or a weekly report. Work that touches several systems costs more, and you'll have a fixed monthly price before we start." },
  { id: "p3", q: "Can a project turn into a monthly plan?", a: "Yes. When a project's 30 days of fixes end, you can run the tool yourselves or move to Fleet and have us look after it." },
  { id: "p4", q: "What happens if we stop?", a: "You keep the tool. It's yours, along with the guide to running it." },
];

function PricingPage() {
  const [open, setOpen] = useState<Set<string>>(new Set(["p1"]));
  return (
    <SiteLayout>
      <section style={{ background: "var(--paper)", borderBottom: "2px solid var(--ink-900)" }}>
        <Container style={{ padding: "clamp(56px,8vw,96px) clamp(20px,5vw,56px)", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}><Eyebrow>Pricing</Eyebrow></div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(2.6rem,6vw,4.4rem)", lineHeight: 0.99, letterSpacing: "-0.035em", margin: 0 }}>Clear prices. No surprises.</h1>
          <p style={{ marginTop: 20, fontSize: 20, color: "var(--text-secondary)", maxWidth: "46ch", margin: "20px auto 0" }}>A workshop to find the work, a project to build the tool, or a monthly plan to build it and keep it running.</p>
        </Container>
      </section>

      <section style={{ padding: "clamp(48px,7vw,88px) 0" }}>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22, alignItems: "stretch" }}>
            {TIERS.map((t) => (
              <div key={t.name} className={`salvo-card${t.highlight ? " salvo-card--ink" : ""}`} style={{ padding: 32, display: "flex", flexDirection: "column", position: "relative", boxShadow: t.highlight ? "6px 6px 0 var(--signal-500)" : "var(--shadow-hard)" }}>
                {t.highlight && (
                  <span style={{ position: "absolute", top: -14, right: 22, background: "var(--signal-500)", color: "#fff", border: "2px solid var(--ink-900)", borderRadius: 999, padding: "5px 12px", fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>Best for small teams</span>
                )}
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: t.highlight ? "var(--volt-500)" : "var(--signal-600)" }}>{t.tag}</div>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30, margin: "10px 0 4px", letterSpacing: "-0.02em", color: t.highlight ? "var(--paper)" : "var(--ink-900)" }}>{t.name}</h2>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "8px 0 4px" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 44, letterSpacing: "-0.03em", color: t.highlight ? "var(--volt-500)" : "var(--signal-500)" }}>{t.price}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: t.highlight ? "var(--text-on-dark-muted)" : "var(--text-muted)" }}>{t.unit}</span>
                </div>
                <p style={{ fontSize: 15.5, lineHeight: 1.5, color: t.highlight ? "var(--text-on-dark-muted)" : "var(--text-secondary)", margin: "6px 0 22px" }}>{t.desc}</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ display: "flex", gap: 10, fontSize: 15, color: t.highlight ? "var(--paper)" : "var(--ink-900)" }}>
                      <Check size={18} color="var(--signal-500)" strokeWidth={3} style={{ flex: "none", marginTop: 1 }} />{f}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: 26 }}>
                  <Link to="/contact" className={`salvo-btn salvo-btn--md salvo-btn--full ${t.highlight ? "salvo-btn--volt" : "salvo-btn--primary"}`}>{t.cta}</Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ padding: "clamp(48px,7vw,88px) 0", background: "var(--white)", borderTop: "2px solid var(--ink-900)" }}>
        <Container size="narrow">
          <SectionHead align="center" eyebrow="Pricing FAQ" title="Before you ask" />
          <div style={{ marginTop: 30, borderTop: "2px solid var(--ink-900)" }}>
            {FAQS.map((it) => {
              const isOpen = open.has(it.id);
              return (
                <div key={it.id} style={{ borderBottom: "2px solid var(--ink-900)" }}>
                  <button onClick={() => { const n = new Set(open); if (isOpen) n.delete(it.id); else n.add(it.id); setOpen(n); }} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 4px", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--ink-900)" }}>
                    <span>{it.q}</span>
                    <ChevronDown size={22} style={{ transition: "transform 200ms var(--ease-out)", transform: isOpen ? "rotate(180deg)" : "rotate(0)" }} />
                  </button>
                  {isOpen && <div style={{ padding: "0 4px 22px", fontSize: 16.5, lineHeight: 1.6, color: "var(--text-secondary)" }}>{it.a}</div>}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTABand />
    </SiteLayout>
  );
}
