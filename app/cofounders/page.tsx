"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb, Handshake, TrendingUp, Target, Users, Zap } from "lucide-react";
import { useEffect } from "react";

const how_it_works = [
  {
    number: "1",
    title: "Define your ideal co-founder",
    description: "Technical, business, operations? Atlas learns your ICP and what you're building.",
  },
  {
    number: "2",
    title: "Find potential co-founders",
    description: "Search 50+ sources: LinkedIn, angels databases, industry events, startup communities.",
  },
  {
    number: "3",
    title: "Personalized outreach",
    description: "AI writes compelling outreach that resonates with them. Shares your vision, not a generic pitch.",
  },
  {
    number: "4",
    title: "Track interest, move conversations",
    description: "See who's warm, schedule calls, manage the relationship. One place to track everything.",
  },
];

const benefits = [
  {
    title: "Find the right fit faster",
    description: "Stop wasting time on wrong-fit co-founders. AI helps you identify aligned, complementary skills.",
    icon: "🎯",
  },
  {
    title: "Scale your funding pitch",
    description: "Reach 100+ angels, VCs, investors in weeks. Personalized outreach that doesn't feel cold.",
    icon: "🚀",
  },
  {
    title: "Warm intros at scale",
    description: "AI references mutual connections, shared interests, and relevant work. Feels personal, not spammy.",
    icon: "🤝",
  },
  {
    title: "Track every opportunity",
    description: "One dashboard for all conversations. No more lost emails or forgotten follow-ups.",
    icon: "📊",
  },
];

const testimonials = [
  {
    quote: "Found my co-founder in 3 weeks using Atlas. The personalized outreach actually worked. We were aligned from day one.",
    author: "Alex Rodriguez",
    role: "Founder & CEO",
    company: "Series A SaaS startup",
  },
  {
    quote: "Raised $1.2M by reaching 200+ angels consistently. Atlas made it feel personal, not like mass outreach.",
    author: "Jennifer Kim",
    role: "Founder",
    company: "Deep tech startup",
  },
];

const faqs = [
  {
    q: "Can Atlas help me find a co-founder specifically?",
    a: "Yes. You define the skills you need (technical, business, marketing, ops). Atlas finds people with those backgrounds, shares your vision, and helps you track who's interested. It's like having a co-founder matchmaker.",
  },
  {
    q: "How do I handle the actual conversation?",
    a: "Atlas preps you. You have the conversation. Once there's interest, you take over. Atlas just handles the initial prospecting and qualification.",
  },
  {
    q: "What about vetting and background checks?",
    a: "Atlas finds and warms prospects. You do vetting through conversations, references, and due diligence. Atlas saves you the prospecting time so you can focus on quality conversations.",
  },
  {
    q: "Does it work for investor outreach too?",
    a: "Absolutely. Use Atlas to reach angels, micro-VCs, and institutional investors. Personalized pitch emails that reference their portfolio, past investments, and fit with your vision.",
  },
];

export default function CofoundersPage() {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS Cofounders",
      "description": "AI-powered co-founder and investor outreach for founders",
      "url": "https://atlas.ai/cofounders",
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
            For founders and early-stage startups
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            Find your co-founder. Raise capital. Build faster.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            Atlas automates founder matching and investor outreach. Stop cold calling. Start getting warm intros.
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
            {/* [IMAGE: Founders shaking hands, partnership meeting] */}
          </div>
        </div>
      </section>

      {/* ── Problem Section ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div className="anim-fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Founder Challenge</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Finding the right people takes forever
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            {[
              { title: "Co-founder hunting is hard", desc: "Where do you even start? LinkedIn? Friends? Random networking? Most leads go nowhere." },
              { title: "Investor outreach feels impersonal", desc: "Generic pitches get ignored. Personalizing emails to 200 VCs manually? Not realistic." },
              { title: "No visibility into interest", desc: "Did they read it? Are they interested? Did they lose the email? No way to know." },
              { title: "Wasting time on wrong fits", desc: "You talk to 50 people before finding someone aligned on vision, values, and goals." },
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
            <div className="section-label" style={{ marginBottom: 14 }}>The Atlas Solution</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Smart matching + personal outreach
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            {[
              { title: "AI finds aligned co-founders", desc: "Define skills, values, and vision. Atlas searches 50+ sources and surfaces candidates that match." },
              { title: "Personalized at scale", desc: "Every outreach references their background, work, and why you'd be great together. Not templated." },
              { title: "Track interest in real-time", desc: "See who read, who replied, who's warm. One dashboard for your entire founding journey." },
              { title: "Conversations, not pitches", desc: "Atlas warms the prospect. You have a real conversation. Better signal on fit." },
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
              4 steps to your co-founder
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
              Build faster with the right people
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
            <div className="section-label" style={{ marginBottom: 14 }}>Founders Love It</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Real founders, real results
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
            <div style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 20 }}>Used by founders at:</div>
            <div style={{ display: "flex", gap: 30, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              {["Y Combinator", "Techstars", "500 Global", "Plug and Play", "Anterra VC"].map((name) => (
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
              Questions from founders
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
            Your co-founder is out there. Find them.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            14 days free. No credit card required.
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
            <Link href="/consulting" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Consulting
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
              <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.75 }}>AI-powered founder and investor outreach.</p>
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
