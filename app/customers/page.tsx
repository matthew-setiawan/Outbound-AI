"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp, Users, Clock, CheckCircle } from "lucide-react";
import { useEffect } from "react";

const metrics = [
  { value: "10,000+", label: "Active users", icon: "👥" },
  { value: "2.5M+", label: "Deals closed", icon: "💰" },
  { value: "500K+", label: "Hours saved", icon: "⏱️" },
  { value: "98%", label: "Satisfaction rate", icon: "⭐" },
];

const case_studies = [
  {
    company: "RevTech Solutions",
    logo: "🏢",
    quote: "We reduced our sales cycle by 40% in the first month. Our team went from spending 60% of time prospecting to 10%.",
    metrics: "3x more qualified leads per rep • Sales cycle cut by 40%",
    result: "Booked 47 meetings in 30 days with a team of 4 reps",
    image_desc: "Sales dashboard with upward trending graph",
  },
  {
    company: "Marcus Consulting Group",
    logo: "📊",
    quote: "Never run out of clients again. Atlas turned our inconsistent pipeline into a reliable system.",
    metrics: "60% higher reply rate • 2x more client meetings",
    result: "Landed 12 new consulting clients in Q1",
    image_desc: "Consulting team meeting with prospects",
  },
  {
    company: "TechStars Fund III",
    logo: "🚀",
    quote: "Found our best co-founders through Atlas. The personalization made all the difference.",
    metrics: "200 relevant founders reached • 5 partnerships formed",
    result: "Built a complete founding team in 8 weeks",
    image_desc: "Founders collaborating on startup strategy",
  },
  {
    company: "Apex Ventures",
    logo: "🎯",
    quote: "Raised $4.2M by reaching 300+ investors consistently and personally.",
    metrics: "300+ warm intros sent • 25 pitch meetings booked",
    result: "Closed Series A from tier-1 VCs",
    image_desc: "Investor pitch meeting in conference room",
  },
];

const testimonials = [
  {
    quote: "Best investment in our sales tooling. ROI positive within 30 days.",
    author: "Sarah Chen",
    role: "VP Sales",
  },
  {
    quote: "Game changer for consulting firms. Solved our biggest bottleneck.",
    author: "James Rodriguez",
    role: "Partner, Strategy Firm",
  },
  {
    quote: "Finally have time to focus on closing deals instead of prospecting.",
    author: "Emma Williams",
    role: "Account Executive",
  },
  {
    quote: "The personalization is incredible. Prospects feel like I know them.",
    author: "Marcus Johnson",
    role: "Sales Development Manager",
  },
  {
    quote: "Found my co-founder in 3 weeks. Atlas worked exactly as promised.",
    author: "Alex Kim",
    role: "Founder & CEO",
  },
  {
    quote: "Raised capital faster than I thought possible. Highly recommend.",
    author: "Jennifer Lee",
    role: "Startup Founder",
  },
];

const company_logos = [
  "Stripe", "Figma", "Notion", "Slack", "Zapier", "Airtable",
  "Webflow", "Loom", "Gumroad", "Replit", "Supabase", "Framer",
];

const faqs = [
  {
    q: "How long does it take to see results?",
    a: "Most customers see results in 2-4 weeks. Some see meetings booked in the first week. Depends on your ICP and outreach strategy.",
  },
  {
    q: "Do you offer discounts for annual plans?",
    a: "Yes. Annual plans get 20% off. Contact sales for enterprise discounts.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. No contracts. Cancel anytime. Your data is exported within 24 hours.",
  },
];

export default function CustomersPage() {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS Customers",
      "description": "Case studies and customer success stories for ATLAS AI outreach platform",
      "url": "https://atlas.ai/customers",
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
            Trusted by 10,000+ professionals
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            See how ATLAS transforms teams.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            Real customers. Real results. Real revenue impact.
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

      {/* ── Social Proof Metrics ── */}
      <section style={{ padding: "80px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {metrics.map((m, idx) => (
              <div key={m.label} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40, textAlign: "center" }}>
                <div style={{ fontSize: 44, marginBottom: 16 }}>{m.icon}</div>
                <div className="serif" style={{ fontSize: 36, fontWeight: 600, marginBottom: 8, letterSpacing: "-0.02em" }}>{m.value}</div>
                <div style={{ fontSize: 14, color: "var(--ink-soft)", fontWeight: 500 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Case Studies</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Customer success stories
            </h2>
          </div>

          {case_studies.map((study, idx) => (
            <div key={study.company} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40, marginBottom: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{study.logo}</div>
                <h3 className="serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}>{study.company}</h3>
                <p style={{ fontSize: 16, color: "var(--ink)", lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>"{study.quote}"</p>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                  <div style={{ fontSize: 13, color: "var(--ink-soft)", fontWeight: 600, marginBottom: 8 }}>Results:</div>
                  <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.7, marginBottom: 12 }}>{study.metrics}</p>
                  <div style={{ fontSize: 14, color: "var(--ink)", fontWeight: 600, padding: "12px 16px", background: "var(--teal-soft)", borderRadius: 8 }}>
                    {study.result}
                  </div>
                </div>
              </div>
              <div
                style={{
                  height: 300,
                  borderRadius: 12,
                  background: "linear-gradient(135deg, var(--teal-soft) 0%, rgba(0,168,150,0.1) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  color: "var(--ink-muted)",
                }}
              >
                {/* [IMAGE: {study.image_desc}] */}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Testimonials</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              What customers are saying
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {testimonials.map((t, idx) => (
              <div key={t.author} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} style={{ fontSize: 16 }}>⭐</span>
                  ))}
                </div>
                <p style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>"{t.quote}"</p>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{t.author}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Logo Wall ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Trusted By</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Used by leading teams
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
            {company_logos.map((logo, idx) => (
              <div key={logo} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 140 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: "var(--ink-soft)" }}>{logo}</div>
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
              Questions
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
            Join 10,000+ professionals using ATLAS.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            Start your free trial today.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{ padding: "16px 32px", fontSize: 15, background: "white", color: "var(--ink)" }}>
              Start free <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href="#" className="btn-secondary" style={{ padding: "16px 32px", fontSize: 15 }}>
              Schedule demo
            </a>
          </div>
          <p style={{ marginTop: 24, fontSize: 13, opacity: 0.6 }}>14-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* ── Internal Links ── */}
      <section style={{ padding: "60px 24px", background: "rgba(0,168,150,0.05)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", marginBottom: 20 }}>Explore ATLAS:</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/product" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Product
            </Link>
            <Link href="/pricing" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Pricing
            </Link>
            <Link href="/sales" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Sales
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
              <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.75 }}>AI-powered outreach platform trusted by thousands.</p>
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
