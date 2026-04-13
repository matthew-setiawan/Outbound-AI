"use client";

import Link from "next/link";
import { ArrowRight, Check, Users, Clock, Zap, Target, TrendingUp } from "lucide-react";
import { useEffect } from "react";

const process_steps = [
  {
    number: "1",
    title: "Post your role",
    description: "Upload job description and candidate criteria. Set budget and timeline.",
  },
  {
    number: "2",
    title: "AI sources candidates",
    description: "Atlas searches databases, LinkedIn, and your network. Finds matching profiles in hours.",
  },
  {
    number: "3",
    title: "Automated screening",
    description: "Bot sends personalized messages and asks qualifying questions. Eliminates bad fits.",
  },
  {
    number: "4",
    title: "Calendar booking",
    description: "Qualified candidates schedule interviews directly. You only talk to screened pools.",
  },
  {
    number: "5",
    title: "Interview management",
    description: "Reminders, feedback collection, rejection emails—all automated.",
  },
  {
    number: "6",
    title: "Offer & onboarding",
    description: "Send offer letters and onboarding docs. Integration with your payroll.",
  },
];

const benefits = [
  {
    metric: "3x faster",
    label: "Time to hire",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    metric: "10x more",
    label: "Qualified candidates",
    icon: <Users className="w-6 h-6" />,
  },
  {
    metric: "$100K saved",
    label: "Per hire (vs recruiter)",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    metric: "100% rate",
    label: "Candidate show-up",
    icon: <Target className="w-6 h-6" />,
  },
];

const faqs = [
  {
    q: "How many candidates can you find?",
    a: "Depends on your role and criteria. For popular roles (engineers, sales, ops), we typically find 50-200+ qualified candidates in the first week. Niche roles may take 1-2 weeks.",
  },
  {
    q: "What about diversity hiring?",
    a: "Atlas has bias detection built in. You can set diversity targets and we'll prioritize candidates from underrepresented groups. Full anonymization option available.",
  },
  {
    q: "Can you screen for soft skills?",
    a: "Yes. The bot asks custom questions you define—culture fit, communication style, work preferences. You can review transcript samples.",
  },
  {
    q: "Do you integrate with ATS systems?",
    a: "Yes. We integrate with Greenhouse, Lever, Workday, and custom ATS systems. Two-way sync keeps everything in sync.",
  },
  {
    q: "What about remote / international hiring?",
    a: "Atlas supports 180+ countries and 50+ languages. Handles timezone scheduling, visa sponsorship questions, and local compliance.",
  },
];

export default function HiringPage() {
  useEffect(() => {
    // Add SoftwareApplication schema markup
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS Recruiting",
      "description": "AI recruiter that automates candidate sourcing, screening, and scheduling",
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
            The fastest way to hire
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            Hire 3x faster with AI.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            Post a role. Atlas sources, screens, and schedules qualified candidates. You just interview and hire.
          </p>

          <div className="anim-fade-up delay-3" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "15px 32px", fontSize: 15 }}>
              Start hiring <ArrowRight style={{ width: 16, height: 16 }} />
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
            src="https://database.blotato.io/storage/v1/object/public/public_media/891b07f3-75ba-4564-a0d4-b729f90d0a72/videogen2-render-fbc6e55d-9dd0-4191-8450-3b8f3a53a0bb.jpg"
            alt="AI bot having a video interview with a smiling candidate, split-screen layout with modern UI elements and teal accents"
            className="anim-fade-in delay-2"
            style={{ width: "100%", maxWidth: 1200, borderRadius: 20, boxShadow: "0 24px 48px rgba(0,0,0,0.12)", objectFit: "cover", height: "auto" }}
          />
        </div>
      </section>

      {/* ── Benefits ── */}
      <section style={{ padding: "80px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {benefits.map((b, idx) => (
              <div key={b.label} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32, textAlign: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--teal-soft)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  {b.icon}
                </div>
                <div className="serif" style={{ fontSize: 32, fontWeight: 600, marginBottom: 4, letterSpacing: "-0.02em" }}>{b.metric}</div>
                <div style={{ fontSize: 13, color: "var(--ink-soft)", fontWeight: 500 }}>{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Hiring Process</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              6 steps to your next hire
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {process_steps.map((step, idx) => (
              <div key={step.number} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--teal-soft)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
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
            <div className="section-label" style={{ marginBottom: 14 }}>Hiring Features</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Everything you need
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {[
              { icon: <Zap className="w-5 h-5" />, title: "AI Sourcing", desc: "Find candidates from 50+ databases and sources automatically." },
              { icon: <Users className="w-5 h-5" />, title: "Smart Screening", desc: "Custom questions, video interviews, and background checks built in." },
              { icon: <Clock className="w-5 h-5" />, title: "Auto Scheduling", desc: "Candidates book meetings. Zero back-and-forth emails." },
              { icon: <Check className="w-5 h-5" />, title: "Offer Management", desc: "Send, track, and sign offer letters in one place." },
              { icon: <TrendingUp className="w-5 h-5" />, title: "Hiring Analytics", desc: "See pipeline health, time-to-hire, and candidate quality metrics." },
              { icon: <Target className="w-5 h-5" />, title: "Diversity Tools", desc: "Track hiring diversity. Bias detection. Inclusive sourcing." },
            ].map((f, idx) => (
              <div key={f.title} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--teal-soft)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.75 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>FAQ</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Hiring questions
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
            Fill roles in days, not months.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            Start your free trial and hire your next team member 3x faster.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "16px 32px", fontSize: 15, background: "white", color: "var(--ink)" }}>
              Start hiring <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href="#" className="btn-secondary" style={{ padding: "16px 32px", fontSize: 15 }}>
              Schedule demo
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
