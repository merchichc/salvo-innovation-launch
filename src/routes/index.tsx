import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BellRing, CalendarClock, Check, FileBarChart, Hammer, Inbox, MessagesSquare, Repeat, TableProperties } from "lucide-react";
import { Container, Eyebrow, SectionHead, SiteLayout, CTABand } from "../components/site/SiteChrome";

const TITLE = "Salvo Innovation — AI tools that take work off your team";
const DESCRIPTION = "Salvo finds the job eating your team's week, builds an AI tool that does it, and keeps it running. Hire us for one project or by the month.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://salvoinnovation.com/" },
    ],
    links: [{ rel: "canonical", href: "https://salvoinnovation.com/" }],
  }),
  component: Home,
});

function HeroHome() {
  return (
    <section style={{ position: "relative", overflow: "hidden", background: "var(--paper)" }}>
      <img src="/brand/brand-flags-salvo.svg" alt="" style={{ position: "absolute", right: 16, top: 8, width: "min(740px, 76vw)", opacity: 0.97, pointerEvents: "none" }} />
      <Container style={{ position: "relative", padding: "clamp(104px,13vw,156px) clamp(20px,5vw,56px) clamp(48px,7vw,90px)" }}>
        <div style={{ maxWidth: 940 }}>
          <Eyebrow>AI transformation, one job at a time</Eyebrow>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(2.8rem, 7.4vw, 5.6rem)", lineHeight: 0.98, letterSpacing: "-0.035em", color: "var(--ink-900)", margin: "20px 0 0", textWrap: "balance" }}>
            Stop doing it by hand. <span style={{ color: "var(--signal-500)" }}>We build the AI that does it.</span>
          </h1>
          <p style={{ marginTop: 26, fontSize: "clamp(18px,2.4vw,22px)", lineHeight: 1.5, color: "var(--text-secondary)", maxWidth: "54ch" }}>
            Salvo finds the job eating your team's week, builds a tool that does it, and keeps it running. Hire us for one project, or by the month.
          </p>
          <div style={{ marginTop: 34, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link to="/contact" className="salvo-btn salvo-btn--primary salvo-btn--lg">Book a salvo <ArrowRight size={18} /></Link>
            <Link to="/pricing" className="salvo-btn salvo-btn--secondary salvo-btn--lg">See pricing</Link>
          </div>
        </div>
      </Container>
      <div style={{ height: "clamp(48px, 7vw, 90px)", background: "linear-gradient(to bottom, var(--paper), var(--white))" }} />
    </section>
  );
}

function TwoWays() {
  const offers = [
    { Icon: Hammer, tag: "Project", price: "$15k fixed", title: "Build it with us", body: "You have a job in mind, or a list of them. We run a workshop to pick the right one, then build the tool and put it to work.", points: ["One workshop to choose the job", "A working tool, not a mockup", "Your team trained to use it"], cta: "How a project works", dark: false },
    { Icon: Repeat, tag: "Monthly", price: "From $750 / month", title: "Keep us on it", body: "We take one repetitive job off your plate, look after it, then move on to the next. The build is included in the monthly fee.", points: ["First tool built, no separate build fee", "Fixes when something changes or breaks", "A monthly check-in to pick what's next"], cta: "How monthly works", dark: true },
  ];
  return (
    <section style={{ padding: "clamp(64px,9vw,112px) 0", background: "var(--white)" }}>
      <Container>
        <SectionHead eyebrow="Two ways to work" title="One project, or a steady hand" intro="Both start the same way: we look at how the work gets done today and find the part a tool should be doing." />
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 22 }}>
          {offers.map((o) => (
            <div key={o.tag} className={`salvo-card salvo-card--interactive${o.dark ? " salvo-card--ink" : ""}`} style={{ padding: "clamp(24px,4vw,34px)", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <div style={{ display: "inline-flex", width: 56, height: 56, borderRadius: 14, alignItems: "center", justifyContent: "center", background: o.dark ? "var(--signal-500)" : "var(--ink-900)", marginBottom: 22 }}>
                <o.Icon size={28} color={o.dark ? "#fff" : "var(--volt-500)"} />
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: o.dark ? "var(--volt-500)" : "var(--signal-600)", marginBottom: 10 }}>{o.tag}: {o.price}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0, color: o.dark ? "var(--paper)" : "var(--ink-900)" }}>{o.title}</h3>
              <p style={{ marginTop: 14, fontSize: 16.5, lineHeight: 1.55, color: o.dark ? "var(--text-on-dark-muted)" : "var(--text-secondary)" }}>{o.body}</p>
              <ul style={{ listStyle: "none", margin: "20px 0 26px", padding: 0, display: "flex", flexDirection: "column", gap: 11, flex: 1 }}>
                {o.points.map((p) => (
                  <li key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 15.5, fontWeight: 600, color: o.dark ? "var(--paper)" : "var(--ink-900)" }}>
                    <Check size={18} color="var(--signal-500)" strokeWidth={3} style={{ flex: "none", marginTop: 3 }} />{p}
                  </li>
                ))}
              </ul>
              <Link to="/services" className={`salvo-btn salvo-btn--md ${o.dark ? "salvo-btn--volt" : "salvo-btn--ink"}`}>{o.cta} <ArrowUpRight size={16} /></Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const JOBS = [
  { Icon: BellRing, t: "Chasing people", d: "Reminders go out by email and text until someone replies, then stop." },
  { Icon: TableProperties, t: "Retyping between systems", d: "What lands in one system shows up in the others. Nobody copies and pastes." },
  { Icon: FileBarChart, t: "Building the weekly report", d: "The numbers are pulled, checked and summarized before you sit down." },
  { Icon: Inbox, t: "Sorting the inbox", d: "Messages are read and routed, with a reply drafted for a person to approve." },
  { Icon: CalendarClock, t: "Booking and rebooking", d: "Customers pick, move and confirm their own times without a phone call." },
  { Icon: MessagesSquare, t: "Answering the same question", d: "An assistant answers from your own documents and hands over when it isn't sure." },
];

function Jobs() {
  return (
    <section style={{ padding: "clamp(64px,9vw,112px) 0", background: "var(--paper)", borderTop: "2px solid var(--ink-900)" }}>
      <Container>
        <SectionHead eyebrow="What to hand over" title="Six jobs a tool should be doing" intro="If someone on your team does one of these every week, it's a good place to start." />
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(290px, 100%), 1fr))", gap: 20 }}>
          {JOBS.map((j) => (
            <div key={j.t} className="salvo-card" style={{ padding: 26, display: "flex", gap: 18, alignItems: "flex-start" }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--volt-500)", border: "2px solid var(--ink-900)", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                <j.Icon size={22} color="var(--ink-900)" />
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, lineHeight: 1.15, margin: "0 0 8px", letterSpacing: "-0.02em" }}>{j.t}</h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.55, color: "var(--text-secondary)", margin: 0 }}>{j.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Method() {
  const steps = [
    { n: "01", t: "Find", d: "We sit down with the people who do the work and list what still gets done by hand." },
    { n: "02", t: "Choose", d: "The room picks one job to hand over, based on the hours it takes and what goes wrong." },
    { n: "03", t: "Build", d: "We build the tool on your real data. Your team tries it early and tells us what's off." },
    { n: "04", t: "Run", d: "It goes to work. We watch it, fix what breaks, and show your team how it works." },
  ];
  return (
    <section style={{ padding: "clamp(64px,9vw,112px) 0", background: "var(--white)", borderTop: "2px solid var(--ink-900)" }}>
      <Container>
        <SectionHead eyebrow="The Salvo Method" title="Four moves. One job off your plate." />
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: 28 }}>
          {steps.map((s) => (
            <div key={s.n} style={{ borderTop: "3px solid var(--signal-500)", paddingTop: 18 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", color: "var(--signal-600)" }}>{s.n}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, margin: "10px 0 8px", letterSpacing: "-0.02em" }}>{s.t}</h3>
              <p style={{ fontSize: 15.5, lineHeight: 1.55, color: "var(--text-secondary)", margin: 0 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function WorkshopProof() {
  return (
    <section style={{ background: "var(--ink-900)", color: "var(--paper)", position: "relative", overflow: "hidden" }}>
      <img src="/brand/motif-ripple.svg" alt="" style={{ position: "absolute", right: -60, top: -60, width: 320, opacity: 0.14, filter: "invert(1)" }} />
      <Container style={{ padding: "clamp(56px,8vw,96px) clamp(20px,5vw,56px)", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "28px 56px", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(4.4rem,11vw,8rem)", letterSpacing: "-0.04em", lineHeight: 0.9, color: "var(--volt-500)" }}>500+</div>
            <div style={{ marginTop: 16, fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-on-dark-muted)" }}>Workshops facilitated</div>
          </div>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.7rem,3.2vw,2.4rem)", lineHeight: 1.1, letterSpacing: "-0.025em", margin: 0, color: "var(--paper)" }}>We ask the people who do the job.</h2>
            <p style={{ margin: "16px 0 26px", fontSize: 18, lineHeight: 1.6, color: "var(--text-on-dark-muted)", maxWidth: "52ch" }}>
              They know which work is worth handing over, and they're the ones who have to trust the tool afterward. So every build starts with them in the room.
            </p>
            <Link to="/workshops" className="salvo-btn salvo-btn--volt salvo-btn--md">See the exercises <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Home() {
  return (
    <SiteLayout>
      <HeroHome />
      <TwoWays />
      <Jobs />
      <Method />
      <WorkshopProof />
      <CTABand />
    </SiteLayout>
  );
}
