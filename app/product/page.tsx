"use client";

import Link from "next/link";
import { ArrowRight, Mail, Users, BarChart3, Lock, Zap, Code, CheckCircle, Shield } from "lucide-react";
import { useEffect } from "react";

const features = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email + WhatsApp Outreach",
    description: "Send personalized cold emails and WhatsApp messages at scale. Verified emails with 99% accuracy.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "AI Personalization Engine",
    description: "Every message is unique. AI references company data, role, and buying signals. Never templated.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Conversation Management",
    description: "All replies in one dashboard. Full history, search, filter, and one-click takeover for manual response.",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Advanced Analytics",
    description: "Track sent, opened, replied, and qualified leads. Campaign ROI, engagement trends, and performance metrics.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Lead Qualification AI",
    description: "Automatic intent detection. Lead scoring based on engagement. Notify when prospects are qualified.",
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: "Native Integrations",
    description: "HubSpot, Salesforce, Pipedrive, Apollo, and 50+ other platforms. Data syncs automatically.",
  },
];

const integrations = [
  { name: "HubSpot", icon: "🔗" },
  { name: "Salesforce", icon: "🔗" },
  { name: "Pipedrive", icon: "🔗" },
  { name: "Close", icon: "🔗" },
  { name: "Apollo", icon: "🔗" },
  { name: "LinkedIn", icon: "🔗" },
  { name: "Slack", icon: "🔗" },
  { name: "Zapier", icon: "🔗" },
];

const pricing_tiers = [
  {
    name: "Starter",
    price: "$99",
    period: "per month",
    description: "For individual sales reps",
    features: [
      "100 contacts/month",
      "Email outreach only",
      "Basic analytics",
      "1 user",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "$299",
    period: "per month",
    description: "For sales teams",
    features: [
      "Unlimited contacts",
      "Email + WhatsApp",
      "Advanced analytics",
      "5 users",
      "Lead qualification AI",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For large organizations",
    features: [
      "Everything in Pro",
      "Unlimited users",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantees",
      "On-premise option",
    ],
  },
];

const faqs = [
  {
    q: "How accurate is the email verification?",
    a: "99% accuracy. We use SMTP validation, public databases, and engagement tracking. Bounce rate is under 1%.",
  },
  {
    q: "What data sources does Atlas search?",
    a: "50+ sources: LinkedIn, Apollo, Hunter, RocketReach, ZoomInfo, public company databases, and your own CRM.",
  },
  {
    q: "Can I use my own messaging templates?",
    a: "Yes. You set your value props, templates, and tone. Atlas personalizes within your brand guidelines.",
  },
  {
    q: "Is Atlas GDPR and CCPA compliant?",
    a: "Yes. Full compliance with GDPR, CCPA, and CAN-SPAM. Built-in unsubscribe, consent tracking, and audit logs.",
  },
];

export default function ProductPage() {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ATLAS Product",
      "description": "AI-powered B2B outreach and lead qualification platform",
      "url": "https://atlas.ai/product",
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
            The complete outreach platform
          </div>

          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 24, fontWeight: 600 }}>
            Features that scale with your business.
          </h1>

          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            Prospecting, qualification, and conversation management. Everything you need in one platform.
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

      {/* ── Core Features ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Core Features</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Built for modern teams
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {features.map((f, idx) => (
              <div key={f.title} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 40 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.75 }}>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Native Integrations</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Works with your stack
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {integrations.map((int, idx) => (
              <div key={int.name} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{int.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{int.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Security & Compliance ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Security & Compliance</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Enterprise-grade security
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { title: "SOC 2 Type II", desc: "Audited and certified. Annual security reviews and compliance audits." },
              { title: "GDPR & CCPA", desc: "Full compliance with data privacy regulations. Data processing agreements available." },
              { title: "Data Encryption", desc: "AES-256 encryption at rest. TLS 1.3 in transit. Zero-knowledge architecture." },
              { title: "99.9% Uptime", desc: "Enterprise SLA. Multi-region redundancy. Automatic failover and backup." },
              { title: "Admin Controls", desc: "Role-based access. Audit logs. IP whitelisting. SSO support." },
              { title: "Data Residency", desc: "Choose your data region. EU, US, or Asia. Full data sovereignty." },
            ].map((item, idx) => (
              <div key={item.title} className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`} style={{ padding: 32 }}>
                <div style={{ fontSize: 24, marginBottom: 12 }}>🔒</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.01em" }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── API Documentation ── */}
      <section style={{ padding: "100px 24px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>For Developers</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Powerful REST API
            </h2>
          </div>

          <div className="card anim-fade-up" style={{ padding: 40 }}>
            <div style={{ background: "var(--bg)", padding: 24, borderRadius: 12, fontFamily: "monospace", fontSize: 13, color: "var(--ink)", overflow: "auto", marginBottom: 20 }}>
              <code>{`curl -X POST https://api.atlas.ai/v1/campaigns \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Q1 Sales Campaign",
    "target_list": ["email1@example.com", "email2@example.com"],
    "template_id": "tmpl_123",
    "send_at": "2025-04-15T09:00:00Z"
  }'`}</code>
            </div>
            <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.75, marginBottom: 20 }}>
              Full REST API for campaigns, contacts, conversations, and analytics. Webhooks for real-time events. Complete documentation at api.atlas.ai.
            </p>
            <a href="#" className="btn-ghost" style={{ padding: "12px 24px", fontSize: 14 }}>
              View API Docs <ArrowRight style={{ width: 14, height: 14 }} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Pricing Table ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Pricing</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Plans for every team size
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {pricing_tiers.map((tier, idx) => (
              <div
                key={tier.name}
                className={`card anim-fade-up delay-${Math.min(idx + 1, 6)}`}
                style={{
                  padding: 40,
                  border: tier.highlighted ? "2px solid var(--teal)" : "1px solid var(--border)",
                  position: "relative",
                }}
              >
                {tier.highlighted && (
                  <div style={{ position: "absolute", top: -12, left: 20, background: "var(--teal)", color: "white", padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 700 }}>
                    POPULAR
                  </div>
                )}

                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>{tier.name}</h3>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 24 }}>{tier.description}</p>
                <div style={{ marginBottom: 32 }}>
                  <span className="serif" style={{ fontSize: 44, fontWeight: 600 }}>{tier.price}</span>
                  <span style={{ fontSize: 14, color: "var(--ink-soft)", marginLeft: 4 }}>/{tier.period}</span>
                </div>

                <a href="#" className={tier.highlighted ? "btn-primary" : "btn-ghost"} style={{ width: "100%", justifyContent: "center", padding: "13px 28px", fontSize: 14, marginBottom: 32 }}>
                  Get started <ArrowRight style={{ width: 14, height: 14 }} />
                </a>

                <ul style={{ listStyle: "none" }}>
                  {tier.features.map((feature) => (
                    <li key={feature} style={{ display: "flex", gap: 12, marginBottom: 16, fontSize: 14, color: "var(--ink-soft)" }}>
                      <CheckCircle style={{ width: 16, height: 16, color: "var(--teal)", flexShrink: 0, marginTop: 2 }} />
                      {feature}
                    </li>
                  ))}
                </ul>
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
              Product questions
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
            Everything you need to scale outreach.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            See how ATLAS powers modern sales teams.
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

      {/* ── Internal Links ── */}
      <section style={{ padding: "60px 24px", background: "rgba(0,168,150,0.05)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--ink-soft)", marginBottom: 20 }}>Explore how ATLAS works:</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/sales" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Sales Use Case
            </Link>
            <Link href="/consulting" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Consulting
            </Link>
            <Link href="/customers" style={{ padding: "8px 16px", borderRadius: 8, background: "white", color: "var(--ink)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              Case Studies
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
              <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.75 }}>AI-powered outreach platform for modern teams.</p>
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
