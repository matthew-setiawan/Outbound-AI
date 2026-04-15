"use client";

import Link from "next/link";
import {
  ArrowRight, Check, MessageCircle, Mail, Clock, Zap, Users, TrendingUp,
  ChevronRight, Star, Play, Briefcase, User2, Handshake, Lightbulb
} from "lucide-react";
import { useState } from "react";
import ChatInterfaceMockup from "./components/ChatInterfaceMockup";

const useCases = [
  {
    id: "consulting",
    title: "Find Consultants",
    icon: <Briefcase className="w-5 h-5" />,
    color: "#00a896",
    bg: "var(--teal-soft)",
    headline: "Client sets budget. Bot finds the perfect fit.",
    flow: ["Post your need + budget", "Atlas talks to consultants", "Compare profiles & pricing", "Book paid discovery call"],
    benefit: "Cut sourcing time from weeks to hours",
    metric: "10,000+ vetted consultants",
  },
  {
    id: "hiring",
    title: "Fast Hiring",
    icon: <User2 className="w-5 h-5" />,
    color: "#0066cc",
    bg: "var(--blue-soft)",
    headline: "Post a role. Bot screens candidates 24/7.",
    flow: ["Upload job description", "Atlas engages candidates", "Candidates answer qualifying questions", "Book interviews with screened pool"],
    benefit: "Fill roles 3x faster, zero manual screening",
    metric: "500K+ candidates on platform",
  },
  {
    id: "deals",
    title: "Deal Sourcing",
    icon: <Handshake className="w-5 h-5" />,
    color: "#ff6b35",
    bg: "#ffebdb",
    headline: "Find acquisition targets without cold-calling.",
    flow: ["Describe ideal business (size, revenue, industry)", "Atlas finds & qualifies sellers", "Sellers book intro calls", "You only talk to qualified prospects"],
    benefit: "10x more qualified deal flow",
    metric: "Multi-million $ in closed deals",
  },
  {
    id: "cofounders",
    title: "Find Cofounders",
    icon: <Lightbulb className="w-5 h-5" />,
    color: "#7c3aed",
    bg: "#f3e8ff",
    headline: "Match with your cofounder or investor via AI.",
    flow: ["Describe your vision & what you need", "Atlas matches with potential partners", "Initial conversations via bot", "Book meetings with the right people"],
    benefit: "Find your match without networking",
    metric: "1000+ founders connected",
  },
];

const features = [
  {
    title: "WhatsApp + Email",
    desc: "Reach people where they actually respond. Unified inbox.",
    icon: <MessageCircle className="w-5 h-5" />,
  },
  {
    title: "AI Chatbot",
    desc: "Asks the right questions. Qualifies. Schedules. Collects info.",
    icon: <Zap className="w-5 h-5" />,
  },
  {
    title: "Payment Lock-in",
    desc: "Consultants/sellers pay upfront for discovery calls.",
    icon: <Check className="w-5 h-5" />,
  },
  {
    title: "Human Handoff",
    desc: "When it matters, one click & you're on the call.",
    icon: <Users className="w-5 h-5" />,
  },
];

const testimonials = [
  {
    quote: "I was drowning in consultant inquiries. Now the bot handles it all. I only talk to 3-4 pre-qualified matches a week. Game changer.",
    name: "Alex Chen",
    role: "VP Strategy",
    company: "Fortune 500 Tech",
  },
  {
    quote: "Filling a role used to take 6 weeks of back-and-forth. With Atlas, qualified candidates book interviews in 48 hours.",
    name: "Jordan Lee",
    role: "Head of Talent",
    company: "Venture Studio",
  },
  {
    quote: "I bought 3 businesses last year. Cold-calling and scheduling was 40% of my time. Now the bot handles all of it.",
    name: "Morgan Park",
    role: "Acquisitions Lead",
    company: "Digital Holding Co",
  },
  {
    quote: "Finding a cofounder felt impossible. Posted on Atlas, and within 2 weeks had 10 qualified matches. Ended up co-founding with one of them.",
    name: "Priya Singh",
    role: "Founder",
    company: "PropTech Startup",
  },
];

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

export default function LandingPage() {
  const [activeUseCase, setActiveUseCase] = useState("consulting");
  const current = useCases.find(u => u.id === activeUseCase);

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)" }}>

      {/* ── Nav ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: "rgba(250,249,247,0.92)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, background: "var(--ink)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <MessageCircle style={{ width: 16, height: 16, color: "white" }} />
            </div>
            <span className="serif" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>ATLAS</span>
          </div>

          <div style={{ display: "flex", gap: 32 }}>
            {[["How it works", "#how"], ["Use cases", "#cases"], ["Pricing", "#pricing"], ["FAQ", "#faq"]].map(([l, h]) => (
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
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, background: "radial-gradient(circle, rgba(0,168,150,0.08) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "8%", width: 400, height: 400, background: "radial-gradient(circle, rgba(0,102,204,0.06) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, textAlign: "center", position: "relative" }}>
          {/* Badge */}
          <div className="anim-fade-up tag" style={{ margin: "0 auto 40px", justifyContent: "center" }}>
            <span className="anim-pulse-dot" style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", marginRight: 4 }} />
            Join 10,000+ founders, professionals using ATLAS
          </div>

          {/* Headline */}
          <h1 className="serif anim-fade-up delay-1" style={{ fontSize: "clamp(48px, 8vw, 84px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 32, fontWeight: 600 }}>
            AI vets. Schedules.<br />
            <span style={{ color: "var(--teal)" }}>You close.</span>
          </h1>

          {/* Subheadline */}
          <p className="anim-fade-up delay-2" style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--ink-soft)", lineHeight: 1.75, maxWidth: 620, margin: "0 auto 48px", fontWeight: 300 }}>
            Find consultants, investors, cofounders, acquisition targets, or hiring talent. Chat with ATLAS to find anyone. It handles outreach, vetting, negotiation, and booking. You focus on closing deals.
          </p>

          {/* CTA */}
          <div className="anim-fade-up delay-3" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 }}>
            <a href="#" className="btn-primary" style={{ padding: "15px 32px", fontSize: 15 }}>
              Start free <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <button className="btn-ghost" style={{ padding: "15px 32px", fontSize: 15 }}>
              <Play style={{ width: 14, height: 14 }} /> Watch 2-min demo
            </button>
          </div>

          {/* Trust metrics */}
          <div className="anim-fade-up delay-4" style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap", paddingTop: 32, borderTop: "1px solid var(--border)" }}>
            {[{ n: "10K+", l: "Professionals" }, { n: "4", l: "Use cases" }, { n: "24/7", l: "Bot works" }, { n: "100%", l: "Payment rate" }].map((s) => (
              <div key={s.n} style={{ textAlign: "center" }}>
                <div className="serif" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>{s.n}</div>
                <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 3, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how" style={{ padding: "100px 24px 120px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Process</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              4 steps to qualified meetings
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {[
              { n: "1", icon: "📝", title: "You describe what you need", desc: "Budget, role requirements, deal criteria—whatever." },
              { n: "2", icon: "🤖", title: "Atlas finds & contacts people", desc: "Sends WhatsApp + Email to qualified prospects." },
              { n: "3", icon: "💬", title: "Bot vets & qualifies", desc: "Asks questions. Checks fit. Books meeting times." },
              { n: "4", icon: "🤝", title: "You hop on the call", desc: "Only with pre-qualified, interested people." },
            ].map((step) => (
              <div key={step.n} className="card flow-step" style={{ padding: 32, textAlign: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--teal)", letterSpacing: "0.1em", marginBottom: 16 }}>STEP {step.n}</div>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{step.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.01em" }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.75 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use Cases (Tabbed) ── */}
      <section id="cases" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>4 Markets, 1 Platform</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Works for any two-sided match
            </h2>
          </div>

          {/* Tabs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 60 }}>
            {useCases.map((uc) => (
              <button
                key={uc.id}
                onClick={() => setActiveUseCase(uc.id)}
                style={{
                  padding: 20,
                  borderRadius: 16,
                  border: activeUseCase === uc.id ? `2px solid ${uc.color}` : "1px solid var(--border)",
                  background: activeUseCase === uc.id ? uc.bg : "var(--card)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 8 }}>{uc.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: activeUseCase === uc.id ? uc.color : "var(--ink)" }}>{uc.title}</div>
              </button>
            ))}
          </div>

          {/* Content */}
          {current && (
            <div className="anim-fade-in card" style={{ padding: 60, background: current.bg }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: current.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Use case</div>
                  <h3 className="serif" style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 20, lineHeight: 1.15, color: "var(--ink)" }}>
                    {current.headline}
                  </h3>
                  <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.8, marginBottom: 32 }}>
                    {current.benefit}
                  </p>
                  <div style={{ fontSize: 14, fontWeight: 700, color: current.color, marginBottom: 8 }}>📊 {current.metric}</div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {current.flow.map((step, i) => (
                    <div key={i} style={{ display: "flex", gap: 12 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: current.bg, color: current.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0, border: `2px solid ${current.color}` }}>
                        {i + 1}
                      </div>
                      <div style={{ paddingTop: 4 }}>
                        <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Chat Interface Demo ── */}
      <section style={{ padding: "100px 24px 120px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>The Product</div>
            <h2 className="serif anim-fade-up" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
              See ATLAS in action
            </h2>
            <p className="anim-fade-up delay-1" style={{ fontSize: 16, color: "var(--ink-soft)", maxWidth: 600, margin: "0 auto", lineHeight: 1.75 }}>
              This is exactly what your users see when they log in. Chat with ATLAS to find anyone—consultants, deal targets, candidates, or investors.
            </p>
          </div>

          <div className="anim-fade-up delay-2" style={{ display: "flex", justifyContent: "center" }}>
            <ChatInterfaceMockup />
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Features</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Built for conversion
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {features.map((f) => (
              <div key={f.title} className="card" style={{ padding: 40 }}>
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

      {/* ── Testimonials ── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Testimonials</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Users on Atlas
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {testimonials.map((t) => (
              <div key={t.name} className="card" style={{ padding: 40 }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 20 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} style={{ width: 14, height: 14, fill: "#fbbf24", color: "#fbbf24" }} />
                  ))}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--ink)", marginBottom: 28 }}>"{t.quote}"</p>
                <div style={{ paddingTop: 20, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--teal-soft)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700 }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>{t.role}, {t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "120px 24px", background: "var(--ink)", color: "white", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, background: "radial-gradient(circle, rgba(0,168,150,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <h2 className="serif" style={{ fontSize: "clamp(40px, 6vw, 60px)", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 24 }}>
            Stop managing conversations.<br />Start closing deals.
          </h2>
          <p style={{ fontSize: 17, opacity: 0.8, marginBottom: 48, lineHeight: 1.7 }}>
            Join 10,000+ professionals using Atlas to automate their outreach while they focus on closing.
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

      {/* ── Pricing ── */}
      <section id="pricing" style={{ padding: "100px 24px 120px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", marginBottom: 80 }}>
          <div className="section-label" style={{ marginBottom: 14 }}>Pricing</div>
          <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 32, fontWeight: 600 }}>
            Pricing for <span style={{ color: "var(--teal)" }}>every scale</span>
          </h2>
          <p style={{ fontSize: 18, color: "var(--ink-soft)", maxWidth: 600, margin: "0 auto", lineHeight: 1.75 }}>
            Simple, transparent pricing. Start free, upgrade as you grow.
          </p>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {pricingTiers.map((tier, i) => (
              <div key={tier.name} className="card" style={{ padding: 48, position: "relative", borderColor: tier.highlighted ? "var(--teal)" : "var(--border)", borderWidth: tier.highlighted ? "2px" : "1px", background: tier.highlighted ? "rgba(0, 168, 150, 0.02)" : "var(--card)" }}>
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

      {/* ── FAQ ── */}
      <section id="faq" style={{ padding: "100px 24px", background: "var(--card)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>FAQ</div>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 600, letterSpacing: "-0.03em" }}>
              Questions answered
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { q: "How does Atlas find people to contact?", a: "We integrate with public databases, LinkedIn, RocketReach, and your own contact lists. Atlas qualifies and prioritizes automatically." },
              { q: "Can I customize what the bot says?", a: "Yes. You set the criteria and questions, and Atlas generates personalized messages based on each person's profile." },
              { q: "What happens when someone books a meeting?", a: "They pay via our dashboard (for consultancy/deals) or confirm availability (for hiring). You get a notification and hop on the call." },
              { q: "Does this work internationally?", a: "Yes. WhatsApp reaches 180+ countries. Atlas translates and localizes automatically." },
              { q: "How much does it cost?", a: "We have free, starter, and pro tiers. No setup fees. Cancel anytime. Go to /pricing to see exact rates." },
            ].map((item) => (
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

      {/* ── Footer ── */}
      <footer style={{ background: "var(--card)", borderTop: "1px solid var(--border)", padding: "48px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, background: "var(--ink)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageCircle style={{ width: 13, height: 13, color: "white" }} />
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
