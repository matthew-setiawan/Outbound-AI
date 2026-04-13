"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Check, Users, TrendingUp, Mail, Zap } from "lucide-react";

const solutions = [
  {
    id: "sales",
    title: "Sales Teams",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "#0066cc",
    bg: "var(--blue-soft)",
    headline: "Scale your pipeline without hiring more reps.",
    description: "Let AI handle prospecting, qualification, and scheduling. Your reps focus on closing.",
    features: [
      "AI-powered lead qualification",
      "Automated outreach across email & WhatsApp",
      "Meeting scheduling integration",
      "Lead scoring & prioritization",
      "Team collaboration & hand-offs",
      "CRM sync for HubSpot & Salesforce",
    ],
    use_cases: ["SaaS sales", "Enterprise AE teams", "SDR outsourcing", "Inside sales teams"],
  },
  {
    id: "recruiting",
    title: "Recruiting & Talent",
    icon: <Users className="w-6 h-6" />,
    color: "#00a896",
    bg: "var(--teal-soft)",
    headline: "Source and screen candidates 24/7.",
    description: "Post a role and let Atlas find, message, and screen candidates while you sleep.",
    features: [
      "Multi-channel candidate sourcing",
      "Automated screening questions",
      "Candidate qualification via AI",
      "Interview scheduling",
      "Candidate pipeline management",
      "Diversity & bias tracking",
    ],
    use_cases: ["Tech recruiting", "Contract staffing", "Campus hiring", "Executive search"],
  },
  {
    id: "business-dev",
    title: "Business Development",
    icon: <Zap className="w-6 h-6" />,
    color: "#ff6b35",
    bg: "#ffebdb",
    headline: "Find and close partnership deals faster.",
    description: "Identify high-value partners and automate outreach. Close partnerships in weeks, not months.",
    features: [
      "Partner identification & outreach",
      "Deal qualification scoring",
      "Automated follow-ups",
      "Contract management",
      "Deal analytics & reporting",
      "Revenue impact tracking",
    ],
    use_cases: ["Channel partnerships", "Integration partners", "Affiliate networks", "White-label deals"],
  },
  {
    id: "customer-success",
    title: "Customer Success",
    icon: <Mail className="w-6 h-6" />,
    color: "#7c3aed",
    bg: "#f3e8ff",
    headline: "Proactive customer engagement at scale.",
    description: "Reach at-risk customers, upsell opportunities, and retention targets with personalized outreach.",
    features: [
      "Churn risk identification",
      "Automated re-engagement campaigns",
      "Upsell opportunity detection",
      "Customer health scoring",
      "Batch outreach management",
      "Success metrics tracking",
    ],
    use_cases: ["SaaS retention", "Expansion revenue", "Win-back campaigns", "Support escalations"],
  },
];

export default function SolutionsPage() {
  const [activeSolution, setActiveSolution] = useState("sales");
  const current = solutions.find(s => s.id === activeSolution);

  useEffect(() => {
    // Add SoftwareApplication schema markup
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS",
      "description": "AI chatbot for B2B outreach across email and WhatsApp",
      "url": "https://atlas.ai",
      "applicationCategory": "BusinessApplication",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "150"
      },
      "offers": {
        "@type": "Offer",
        "price": "99",
        "priceCurrency": "USD"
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
            Built for every team
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            AI automation for any team.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto", fontWeight: 300 }}>
            Whether you're in sales, recruiting, partnerships, or customer success—Atlas scales your reach without scaling your team.
          </p>
        </div>
      </section>

      {/* ── Hero Image ── */}
      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <img
            src="https://database.blotato.io/storage/v1/object/public/public_media/891b07f3-75ba-4564-a0d4-b729f90d0a72/videogen2-render-4052be57-ae02-49f7-b780-ba23a95a9659.jpg"
            alt="Four diverging business paths from center, each leading to outcome icons for hiring, sales, consulting, and cofounders"
            className="anim-fade-in delay-2"
            style={{ width: "100%", maxWidth: 1200, borderRadius: 20, boxShadow: "0 24px 48px rgba(0,0,0,0.12)", objectFit: "cover", height: "auto" }}
          />
        </div>
      </section>

      {/* ── Solutions Grid ── */}
      <section style={{ padding: "60px 24px 120px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Tabs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 60 }}>
            {solutions.map((sol) => (
              <button
                key={sol.id}
                onClick={() => setActiveSolution(sol.id)}
                style={{
                  padding: 20,
                  borderRadius: 16,
                  border: activeSolution === sol.id ? `2px solid ${sol.color}` : "1px solid var(--border)",
                  background: activeSolution === sol.id ? sol.bg : "var(--card)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 12 }}>{sol.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: activeSolution === sol.id ? sol.color : "var(--ink)" }}>{sol.title}</div>
              </button>
            ))}
          </div>

          {/* Content */}
          {current && (
            <div className="card anim-fade-up" style={{ padding: 60, background: current.bg }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: current.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Solution</div>
                  <h2 className="serif" style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 20, lineHeight: 1.15, color: "var(--ink)" }}>
                    {current.headline}
                  </h2>
                  <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.8, marginBottom: 32 }}>
                    {current.description}
                  </p>
                  <a href="#" className="btn-primary" style={{ padding: "15px 32px", fontSize: 14, marginBottom: 20, display: "inline-flex" }}>
                    Learn more <ArrowRight style={{ width: 14, height: 14, marginLeft: 6 }} />
                  </a>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: current.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Key Features</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {current.features.map((f) => (
                        <div key={f} style={{ display: "flex", gap: 10 }}>
                          <Check style={{ width: 16, height: 16, color: current.color, flexShrink: 0, marginTop: 2 }} />
                          <span style={{ fontSize: 14, color: "var(--ink)" }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: `2px solid ${current.color}`, paddingTop: 20 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: current.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Use Cases</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {current.use_cases.map((uc) => (
                        <div key={uc} style={{ fontSize: 14, color: "var(--ink-soft)" }}>• {uc}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Comparison ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Why Atlas</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Built for modern teams
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { icon: "⚡", title: "10x faster", desc: "Handle in hours what used to take days or weeks." },
              { icon: "💰", title: "40% cost reduction", desc: "Automate manual work and reduce team overhead." },
              { icon: "📊", title: "Better data", desc: "Track every interaction and optimize campaigns." },
              { icon: "🤖", title: "Always on", desc: "AI works 24/7, nights, weekends, holidays." },
              { icon: "🔄", title: "Integrates everywhere", desc: "Connect to HubSpot, Salesforce, and your favorite tools." },
              { icon: "🎯", title: "Measurable ROI", desc: "See impact within your first month." },
            ].map((item, idx) => (
              <div key={item.title} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Internal Links ── */}
      <section style={{ padding: "60px 24px", background: "rgba(0,168,150,0.05)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", marginBottom: 20 }}>Explore specific use cases:</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/hiring" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }} onMouseEnter={(e) => e.target.style.background = "#f0f0f0"} onMouseLeave={(e) => e.target.style.background = "white"}>
              Hiring
            </Link>
            <Link href="/sales" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }} onMouseEnter={(e) => e.target.style.background = "#f0f0f0"} onMouseLeave={(e) => e.target.style.background = "white"}>
              Sales & Partnerships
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
            Your team, supercharged.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            Join 10,000+ professionals using Atlas to automate their outreach.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "16px 32px", fontSize: 15, background: "white", color: "var(--ink)" }}>
              Start free <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href="#" className="btn-secondary" style={{ padding: "16px 32px", fontSize: 15 }}>
              Book demo
            </a>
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
