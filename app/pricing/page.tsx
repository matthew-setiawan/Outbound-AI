"use client";

import { ArrowRight, Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Starter",
    price: "$99",
    period: "/mo",
    description: "Perfect for testing or small teams",
    features: ["100 contacts/month", "Email + WhatsApp", "Basic analytics", "Community support"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$299",
    period: "/mo",
    description: "For growing teams scaling fast",
    features: ["Unlimited contacts", "Email + WhatsApp + LinkedIn", "Advanced analytics", "API access", "Priority support"],
    cta: "Start free",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For enterprises with custom needs",
    features: ["Everything in Pro", "Custom integrations", "Dedicated support", "99.9% SLA", "White-label options"],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)" }}>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(250,249,247,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
            <span className="serif" style={{ fontSize: 20, color: "var(--ink)" }}>ATLAS</span>
          </a>
          <div style={{ display: "flex", gap: 8 }}>
            <a href="#" className="btn-primary" style={{ padding: "9px 18px", fontSize: 13 }}>Start free</a>
          </div>
        </div>
      </nav>

      <section style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px" }}>
        <div style={{ maxWidth: 900, textAlign: "center" }}>
          <h1 className="serif anim-fade-up" style={{ fontSize: "clamp(48px, 8vw, 72px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 32, fontWeight: 600 }}>
            Pricing for <span style={{ color: "var(--teal)" }}>every scale</span>
          </h1>
          <p className="anim-fade-up delay-1" style={{ fontSize: 18, color: "var(--ink-soft)", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.75 }}>
            Simple, transparent pricing. Start free, upgrade as you grow.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 24px 120px", background: "var(--card)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {pricingTiers.map((tier, i) => (
              <div key={tier.name} className="card anim-fade-up" style={{ padding: 48, position: "relative", borderColor: tier.highlighted ? "var(--teal)" : "var(--border)", borderWidth: tier.highlighted ? "2px" : "1px", background: tier.highlighted ? "rgba(0, 168, 150, 0.02)" : "var(--card)", transform: tier.highlighted ? "translateY(-8px)" : "none", animationDelay: `${i * 100}ms` }}>
                {tier.highlighted && <div style={{ position: "absolute", top: -12, left: 24, background: "var(--teal)", color: "white", padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>Most popular</div>}
                <h3 className="serif" style={{ fontSize: 28, fontWeight: 600, marginBottom: 12 }}>{tier.name}</h3>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 32 }}>{tier.description}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 32, paddingBottom: 32, borderBottom: "1px solid var(--border)" }}>
                  <span className="serif" style={{ fontSize: 48, fontWeight: 600 }}>{tier.price}</span>
                  <span style={{ fontSize: 14, color: "var(--ink-soft)" }}>{tier.period}</span>
                </div>
                <div style={{ marginBottom: 32 }}>
                  {tier.features.map((feature) => (
                    <div key={feature} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                      <Check style={{ width: 18, height: 18, color: "var(--teal)", flexShrink: 0 }} />
                      <span style={{ fontSize: 14, color: "var(--ink-soft)" }}>{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="#" className={tier.highlighted ? "btn-primary" : "btn-secondary"} style={{ width: "100%", padding: "15px 24px", fontSize: 14, fontWeight: 600, textAlign: "center", display: "block" }}>{tier.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "100px 24px", background: "var(--ink)", color: "white", textAlign: "center" }}>
        <h2 className="serif" style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 600, marginBottom: 20 }}>Ready to scale?</h2>
        <a href="#" className="btn-primary" style={{ padding: "15px 40px", fontSize: 15 }}>Start free <ArrowRight style={{ width: 16, height: 16 }} /></a>
      </section>
    </div>
  );
}
