"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle, Users, TrendingUp, Clock, MessageSquare, BarChart3, FileText } from "lucide-react";
import { useEffect } from "react";

const how_it_works = [
  {
    number: "1",
    title: "Define engagement strategy",
    description: "Set ICP for your target clients, service offerings, and engagement channels.",
  },
  {
    number: "2",
    title: "Atlas finds prospects",
    description: "Searches LinkedIn, industry databases, and company records for decision-makers.",
  },
  {
    number: "3",
    title: "Personalized outreach",
    description: "AI writes consultative emails referencing their industry, challenges, and fit.",
  },
  {
    number: "4",
    title: "Conversation qualification",
    description: "Track engagement, identify warm prospects, and hand off to your team.",
  },
];

const benefits = [
  {
    title: "Endless pipeline",
    description: "No more feast-or-famine cycles. Consistent, qualified leads every month.",
    icon: "📈",
  },
  {
    title: "Time to close shorter",
    description: "Pre-qualified prospects are already warm. Average sales cycle cut by 40%.",
    icon: "⚡",
  },
  {
    title: "Higher win rates",
    description: "Personalized outreach that resonates. Prospects feel understood from day one.",
    icon: "🎯",
  },
  {
    title: "Scale without hiring",
    description: "One person can manage 100+ prospect conversations. AI handles the grunt work.",
    icon: "👥",
  },
];

const testimonials = [
  {
    quote: "Atlas cut our sales cycle in half. Instead of spending weeks prospecting, we're closing deals.",
    author: "Sarah Chen",
    role: "VP Sales, Consulting Firm",
    company: "250-person firm",
  },
  {
    quote: "The personalization is incredible. Our reply rate jumped from 8% to 28%. These are real conversations.",
    author: "Marcus Thompson",
    role: "Managing Director, Strategy Consultants",
    company: "Mid-market firm",
  },
];

const faqs = [
  {
    q: "Does Atlas work for boutique consulting firms?",
    a: "Yes. Atlas works best for firms 10-500 people. It handles the prospecting grunt work so your senior consultants focus on selling and delivery.",
  },
  {
    q: "Can I control the messaging?",
    a: "Completely. You set your value props, service descriptions, and tone. Atlas personalizes each email within your brand guidelines.",
  },
  {
    q: "How does it handle different industries/verticals?",
    a: "Atlas learns your ICP and industry language. You can set different outreach strategies for different verticals. The AI adapts the messaging.",
  },
  {
    q: "What about compliance and data privacy?",
    a: "Full GDPR and enterprise compliance. All data encrypted. No third-party sharing. Works with your SOC 2 and compliance requirements.",
  },
];

export default function ConsultingPage() {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS Consulting",
      "description": "AI-powered client acquisition for consulting firms",
      "url": "https://atlas.ai/consulting",
      "applicationCategory": "BusinessApplication",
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
            For consulting firms and independent consultants
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            Never run out of qualified clients.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            Atlas automates your client prospecting and qualification. Your team focuses on delivery and closing.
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
          <div
            style={{
              width: "100%",
              maxWidth: 1200,
              height: 400,
              borderRadius: 20,
              background: "linear-gradient(135deg, var(--teal-soft) 0%, rgba(0,168,150,0.1) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              color: "var(--ink-muted)",
              boxShadow: "0 24px 48px rgba(0,0,0,0.08)",
            }}
            className="anim-fade-in delay-2"
          >
            {/* [IMAGE: Consulting team in meeting room, discussing client strategy] */}
          </div>
        </div>
      </section>

      {/* ── Problem Section ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Challenge</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Pipeline is your biggest constraint
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            {[
              { title: "Prospecting takes forever", desc: "Finding decision-makers, validating emails, personalized outreach — it's 60+ hours per month per person." },
              { title: "Cold email fatigue", desc: "Generic templates get ignored. Personalizing each email manually doesn't scale." },
              { title: "Inconsistent pipeline", desc: "You're only as good as your last project. New clients dry up too quickly." },
              { title: "Top talent needed for biz dev", desc: "Your best people should be selling and delivering. Not hunting for prospects." },
            ].map((item, idx) => (
              <div key={item.title} className={`anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32 }}>
                <div style={{ fontSize: 20, marginBottom: 16 }}>❌</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solution Section ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Solution</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Atlas handles prospecting. You close deals.
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            {[
              { title: "AI finds your ideal clients", desc: "Target by industry, company size, role. Atlas searches 50+ databases and LinkedIn for your exact ICP." },
              { title: "Personalized at scale", desc: "Every email is unique. AI references their company, challenges, and your relevant work. Feels personal, not templated." },
              { title: "Consistent engagement", desc: "Smart follow-ups based on engagement. Track replies, set reminders, move warm prospects to your team." },
              { title: "Time back your team", desc: "One person can manage 200+ conversations. Your senior team focuses on discovery, proposals, and closing." },
            ].map((item, idx) => (
              <div key={item.title} className={`anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32 }}>
                <div style={{ fontSize: 20, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>How It Works</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              4 steps to consistent pipeline
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {how_it_works.map((step, idx) => (
              <div key={step.number} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: "var(--teal-soft)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>
                  {step.number}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em" }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.75 }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Benefits ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Key Benefits</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Real results, real data
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {benefits.map((b, idx) => (
              <div key={b.title} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32, textAlign: "center" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{b.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em" }}>{b.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.75 }}>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Proof ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Trusted by Consultants</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Consultants get results
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            {testimonials.map((t, idx) => (
              <div key={t.author} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40 }}>
                <p style={{ fontSize: 16, color: "var(--ink)", lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>"{t.quote}"</p>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{t.author}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{t.role}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 4 }}>{t.company}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 60, paddingTop: 40, borderTop: "1px solid var(--border)", textAlign: "center" }}>
            <div style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 20 }}>Trusted by consultants at:</div>
            <div style={{ display: "flex", gap: 30, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              {["Cornerstone Advisors", "Summit Partners", "Deloitte Alumni", "McKinsey Alumni", "Bain Alumni"].map((name) => (
                <div key={name} style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-soft)" }}>{name}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>FAQ</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Common questions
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

      {/* ── CTA Section ── */}
      <section style={{ padding: "120px 24px", background: "var(--ink)", color: "white", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, background: "radial-gradient(circle, rgba(0,168,150,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <h2 className="serif" style={{ fontSize: "clamp(40px, 6vw, 60px)", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 24 }}>
            Build a full pipeline. Zero manual prospecting.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            Start with 14 days free. No credit card required.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "16px 32px", fontSize: 15, background: "white", color: "var(--ink)" }}>
              Start free <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href="#" className="btn-secondary" style={{ padding: "16px 32px", fontSize: 15 }}>
              Schedule demo
            </a>
          </div>
          <p style={{ marginTop: 24, fontSize: 13, opacity: 0.6 }}>14-day free trial. Cancel anytime.</p>
        </div>
      </section>

      {/* ── Internal Links ── */}
      <section style={{ padding: "60px 24px", background: "rgba(0,168,150,0.05)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", marginBottom: 20 }}>Explore other use cases:</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/sales" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Sales
            </Link>
            <Link href="/cofounders" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Cofounders
            </Link>
            <Link href="/solutions" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Solutions
            </Link>
          </div>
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
              <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.75 }}>AI-powered client acquisition for consultants and firms.</p>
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
