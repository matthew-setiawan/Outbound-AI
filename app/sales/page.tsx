"use client";

import Link from "next/link";
import { ArrowRight, Check, Zap, TrendingUp, Target, Clock, Mail, BarChart3 } from "lucide-react";
import { useEffect } from "react";

const workflow_steps = [
  {
    number: "1",
    title: "Define your target",
    description: "Set ICP, budget, and what you're selling. Atlas learns your ideal customer.",
  },
  {
    number: "2",
    title: "AI finds prospects",
    description: "Searches databases, LinkedIn, company websites. Verifies emails and phone numbers.",
  },
  {
    number: "3",
    title: "Personalized outreach",
    description: "AI writes emails tailored to each prospect. Respects spam filters and timezone.",
  },
  {
    number: "4",
    title: "Smart follow-ups",
    description: "Auto follow-ups based on engagement. Stops when interested. No spam.",
  },
  {
    number: "5",
    title: "Qualification bot",
    description: "AI responds to replies, qualifies fit, and schedules meetings automatically.",
  },
  {
    number: "6",
    title: "Handoff to you",
    description: "Only qualified, interested leads land in your inbox. One-click to take over.",
  },
];

const metrics = [
  { value: "40%", label: "Avg reply rate", icon: "📧" },
  { value: "15%", label: "Meeting scheduled rate", icon: "📅" },
  { value: "3x", label: "More qualified leads", icon: "🎯" },
  { value: "50h/mo", label: "Saved per rep", icon: "⏱️" },
];

const integrations = [
  "HubSpot",
  "Salesforce",
  "Pipedrive",
  "Close",
  "LinkedIn",
  "Apollo",
  "RocketReach",
  "ZoomInfo",
];

const faqs = [
  {
    q: "What lists / databases do you search?",
    a: "We search 50+ sources including LinkedIn, Apollo, Hunter, RocketReach, ZoomInfo, and public company databases. We also pull from your own CRM and contact lists.",
  },
  {
    q: "Can I customize the messaging?",
    a: "Yes. You set templates, value props, and tone. Atlas personalizes each message based on prospect's company, role, and buying signals. You maintain brand voice.",
  },
  {
    q: "How accurate is the email verification?",
    a: "99% accuracy with multiple verification layers (SMTP validation, public databases, engagement tracking). Reduces bounce rate to under 1%.",
  },
  {
    q: "What about GDPR and compliance?",
    a: "Full GDPR, CCPA, and CAN-SPAM compliance. Email list scrubbed automatically. Built-in unsubscribe, consent tracking, and audit logs.",
  },
  {
    q: "Can I add this to my existing sales process?",
    a: "Yes. Atlas integrates with HubSpot, Salesforce, Pipedrive, and other CRMs. Leads sync automatically. Your team uses normal workflows.",
  },
  {
    q: "How much does it cost?",
    a: "Starting at $299/month for Pro (unlimited prospects, email + WhatsApp). Typically breaks even on first 2-3 meetings booked. ROI usually positive within 30 days.",
  },
];

export default function SalesPage() {
  useEffect(() => {
    // Add SoftwareApplication schema markup
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS Sales",
      "description": "AI-powered deal sourcing and qualification for M&A teams and business development",
      "url": "https://atlas.ai",
      "applicationCategory": "BusinessApplication",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "150"
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)" }}>
      {/* ── Nav ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: "rgba(250,249,247,0.92)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, background: "var(--ink)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontSize: 16, fontWeight: 700 }}>A</span>
            </div>
            <span className="serif" style={{ fontSize: 20, letterSpacing: "-0.02em", color: "var(--ink)" }}>ATLAS</span>
          </Link>

          <div style={{ display: "flex", gap: 32 }}>
            {[["How it works", "/"], ["Solutions", "/solutions"], ["Pricing", "/pricing"]].map(([l, h]) => (
              <a key={l} href={h} style={{ fontSize: 14, color: "var(--ink-soft)", textDecoration: "none", fontWeight: 500 }}>{l}</a>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <a href="#" className="btn-ghost" style={{ padding: "9px 18px", fontSize: 13 }}>Sign in</a>
            <a href="#" className="btn-primary" style={{ padding: "9px 18px", fontSize: 13 }}>
              Start free <ArrowRight style={{ width: 13, height: 13 }} />
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, background: "radial-gradient(circle, rgba(0,168,150,0.08) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{ maxWidth: 800, textAlign: "center", position: "relative" }}>
          <div className="anim-fade-up tag" style={{ margin: "0 auto 40px", justifyContent: "center" }}>
            <span className="anim-pulse-dot" style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", marginRight: 4 }} />
            AI-powered outreach for sales teams
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            Fill your pipeline. Automatically.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            Atlas finds, messages, and qualifies your ideal customers. Your reps only focus on closing.
          </p>

          <div className="anim-fade-up delay-3" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "15px 32px", fontSize: 15 }}>
              Start free <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href="#" className="btn-ghost" style={{ padding: "15px 32px", fontSize: 15 }}>
              Watch demo
            </a>
          </div>
        </div>
      </section>

      {/* ── Hero Image ── */}
      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <img
            src="https://database.blotato.io/storage/v1/object/public/public_media/891b07f3-75ba-4564-a0d4-b729f90d0a72/videogen2-render-6a46d32c-8276-4387-93fd-b82bd1fda1dd.jpg"
            alt="Data dashboard showing acquisition targets pipeline with upward trending growth chart and teal accent colors"
            className="anim-fade-in delay-2"
            style={{ width: "100%", maxWidth: 1200, borderRadius: 20, boxShadow: "0 24px 48px rgba(0,0,0,0.12)", objectFit: "cover", height: "auto" }}
          />
        </div>
      </section>

      {/* ── Key Metrics ── */}
      <section style={{ padding: "80px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {metrics.map((m, idx) => (
              <div key={m.label} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32, textAlign: "center" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{m.icon}</div>
                <div className="serif" style={{ fontSize: 32, fontWeight: 600, marginBottom: 4, letterSpacing: "-0.02em" }}>{m.value}</div>
                <div style={{ fontSize: 13, color: "var(--ink-soft)", fontWeight: 500 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Workflow ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Sales Workflow</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              6 steps to qualified meetings
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {workflow_steps.map((step, idx) => (
              <div key={step.number} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--blue-soft)", color: "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
                  {step.number}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em" }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.75 }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Sales Features</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Built for revenue teams
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {[
              { icon: <Mail className="w-5 h-5" />, title: "Email + WhatsApp", desc: "Reach prospects on their preferred channel with verified email addresses." },
              { icon: <Target className="w-5 h-5" />, title: "ICP Matching", desc: "AI learns your ideal customer and focuses on high-fit prospects." },
              { icon: <Zap className="w-5 h-5" />, title: "Personalization", desc: "Every message is unique. AI references company, role, and buying signals." },
              { icon: <Clock className="w-5 h-5" />, title: "Timezone Smart", desc: "Messages sent at optimal times. Respects sleep hours and work patterns." },
              { icon: <TrendingUp className="w-5 h-5" />, title: "Lead Scoring", desc: "AI rates engagement intent. Prioritize hottest leads automatically." },
              { icon: <BarChart3 className="w-5 h-5" />, title: "CRM Sync", desc: "HubSpot, Salesforce, Pipedrive. Data stays in sync automatically." },
            ].map((f, idx) => (
              <div key={f.title} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.75 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Native Integrations</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Works with your stack
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {integrations.map((int, idx) => (
              <div key={int} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>🔗</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{int}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>FAQ</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Sales questions
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {faqs.map((item) => (
              <details key={item.q} style={{ borderBottom: "1px solid var(--border)", paddingBottom: 20 }}>
                <summary style={{ cursor: "pointer", fontSize: 15, fontWeight: 600, color: "var(--ink)", paddingBottom: 12 }}>
                  {item.q}
                </summary>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.75, marginTop: 12 }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Internal Links ── */}
      <section style={{ padding: "60px 24px", background: "rgba(0,168,150,0.05)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", marginBottom: 20 }}>Explore other use cases:</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/solutions" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }} onMouseEnter={(e) => e.target.style.background = "#f0f0f0"} onMouseLeave={(e) => e.target.style.background = "white"}>
              Solutions
            </Link>
            <Link href="/hiring" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }} onMouseEnter={(e) => e.target.style.background = "#f0f0f0"} onMouseLeave={(e) => e.target.style.background = "white"}>
              Hiring
            </Link>
            <Link href="/pricing" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }} onMouseEnter={(e) => e.target.style.background = "#f0f0f0"} onMouseLeave={(e) => e.target.style.background = "white"}>
              Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "120px 24px", background: "var(--ink)", color: "white", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, background: "radial-gradient(circle, rgba(0,168,150,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <h2 className="serif" style={{ fontSize: "clamp(40px, 6vw, 60px)", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 24 }}>
            Scale your sales without scaling headcount.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            Let Atlas handle prospecting. Your team focuses on closing.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "16px 32px", fontSize: 15, background: "white", color: "var(--ink)" }}>
              Start free <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href="#" className="btn-secondary" style={{ padding: "16px 32px", fontSize: 15 }}>
              Talk to sales
            </a>
          </div>
          <p style={{ marginTop: 24, fontSize: 13, opacity: 0.6 }}>No credit card required. 14-day free trial.</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: "var(--card)", borderTop: "1px solid var(--border)", padding: "48px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, background: "var(--ink)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontSize: 14, fontWeight: 700 }}>A</span>
                </div>
                <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>ATLAS</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.75 }}>AI handles qualifying conversations. You handle closing deals.</p>
            </div>
            {[
              { heading: "Product", links: ["Features", "Pricing", "Changelog"] },
              { heading: "Company", links: ["About", "Blog", "Careers"] },
              { heading: "Legal", links: ["Privacy", "Terms", "Security"] },
            ].map((col) => (
              <div key={col.heading}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-muted)", marginBottom: 14 }}>{col.heading}</div>
                <ul style={{ listStyle: "none" }}>
                  {col.links.map((l) => (
                    <li key={l} style={{ marginBottom: 10 }}>
                      <a href="#" style={{ fontSize: 13, color: "var(--ink-soft)", textDecoration: "none" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ paddingTop: 20, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>© 2025 Atlas. All rights reserved.</span>
            <div style={{ display: "flex", gap: 20 }}>
              {["Twitter", "LinkedIn", "GitHub"].map((s) => (
                <a key={s} href="#" style={{ fontSize: 13, color: "var(--ink-muted)", textDecoration: "none" }}>{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
