import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import {
  Zap, Phone, MessageSquare, CheckCircle, ArrowRight, Star,
  TrendingUp, Clock, DollarSign, Shield, Users, BarChart3,
  ChevronRight, Play
} from "lucide-react";

const stats = [
  { value: "94%", label: "Lead response rate", sub: "vs 12% industry avg" },
  { value: "< 60s", label: "First reply time", sub: "While you're on another call" },
  { value: "3.2x", label: "More booked jobs", sub: "Average customer result" },
  { value: "$0", label: "Leads lost to voicemail", sub: "Every missed call followed up" },
];

const features = [
  {
    icon: Phone,
    title: "Instant Missed Call Detection",
    description: "The moment a call goes unanswered, LeadReply AI fires an SMS within seconds — before your competitor can call them back.",
    highlight: "< 30 second response",
  },
  {
    icon: MessageSquare,
    title: "Human-Like AI Conversations",
    description: "Our AI knows HVAC and plumbing inside and out. It qualifies leads, answers questions, and books appointments — 24/7.",
    highlight: "Trained on trade knowledge",
  },
  {
    icon: BarChart3,
    title: "Lead Dashboard & Analytics",
    description: "See every missed call, every conversation, and every conversion in one clean dashboard. Know your ROI at a glance.",
    highlight: "Real-time updates",
  },
  {
    icon: Clock,
    title: "After-Hours Coverage",
    description: "Your business never sleeps. LeadReply AI handles leads at 2am on a Sunday just as well as Monday morning.",
    highlight: "365 days a year",
  },
  {
    icon: Shield,
    title: "TCPA Compliant",
    description: "Built-in opt-out management, consent tracking, and compliance tools keep your business protected.",
    highlight: "Fully compliant",
  },
  {
    icon: TrendingUp,
    title: "Revenue Attribution",
    description: "Track exactly which missed calls turned into booked jobs and revenue. Prove your ROI every single month.",
    highlight: "Full attribution",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Caller Hangs Up or Misses You",
    description: "A potential customer calls your HVAC or plumbing business. You're on another job, busy, or it's after hours. The call goes missed.",
  },
  {
    step: "02",
    title: "LeadReply AI Fires Instantly",
    description: "Within 30 seconds, an AI-personalized SMS is sent: \"Hey! Sorry we missed your call. This is [Your Business]. How can we help you today?\"",
  },
  {
    step: "03",
    title: "AI Qualifies & Books the Lead",
    description: "The AI handles the full conversation — understanding the problem, providing value, collecting info, and booking a service appointment.",
  },
  {
    step: "04",
    title: "You Show Up to the Job",
    description: "You get a notification with the booked appointment details. The lead is warmed up, qualified, and ready. Just show up and close.",
  },
];

const testimonials = [
  {
    name: "Mike Torres",
    company: "Torres HVAC Services",
    location: "Phoenix, AZ",
    quote: "I was losing 15-20 leads a week to missed calls. LeadReply AI caught 89% of them last month. That's an extra $14,000 in revenue I would have never seen.",
    stars: 5,
    avatar: "MT",
  },
  {
    name: "Sarah Chen",
    company: "Chen's Plumbing & Drain",
    location: "Houston, TX",
    quote: "The AI actually knows what it's talking about. It answered a customer's question about their water heater better than my apprentice would have. Booked the job at 11pm.",
    stars: 5,
    avatar: "SC",
  },
  {
    name: "Dave Kowalski",
    company: "Kowalski Mechanical",
    location: "Chicago, IL",
    quote: "ROI in the first week. No joke. I was skeptical about AI but the dashboard showed me 7 booked appointments that came from missed calls I never would have recovered.",
    stars: 5,
    avatar: "DK",
  },
];

const faqs = [
  {
    q: "How quickly does the AI respond after a missed call?",
    a: "Within 30 seconds of the call ending. Speed is critical — studies show leads are 400% more likely to convert if you respond within the first minute.",
  },
  {
    q: "Does it work for both HVAC and plumbing?",
    a: "Yes. Our AI is trained specifically on HVAC and plumbing scenarios, seasonal demand patterns, common problems, and how to qualify and book jobs in these trades.",
  },
  {
    q: "What if a customer responds with something the AI can't handle?",
    a: "The AI escalates to you with a notification when it reaches its limits. You can take over the conversation any time, and the AI hands off smoothly.",
  },
  {
    q: "Is there a contract or long-term commitment?",
    a: "No contracts. Month-to-month on all plans. If you're not seeing ROI in 30 days, we'll refund you — no questions asked.",
  },
];

export default function HomePage() {
  return (
    <div style={{ background: "#09090f", minHeight: "100vh" }}>
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20"
            style={{ background: "radial-gradient(ellipse, #f97316 0%, transparent 70%)", filter: "blur(60px)" }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", color: "#f97316" }}>
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#f97316" }} />
            Trusted by 1,200+ HVAC & Plumbing businesses
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight" style={{ color: "#f5f5f5" }}>
            Stop Losing Leads
            <br />
            <span className="shimmer-text">to Missed Calls</span>
          </h1>

          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed" style={{ color: "rgba(245,245,245,0.6)" }}>
            LeadReply AI texts every missed caller within 30 seconds — qualifying leads, answering questions, and booking appointments while you're on the job.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/pricing"
              className="px-8 py-4 rounded-xl text-lg font-bold transition-all duration-200 hover:scale-105 flex items-center gap-2 glow-btn"
              style={{
                background: "linear-gradient(135deg, #f97316, #ea580c)",
                color: "white",
                boxShadow: "0 0 30px rgba(249,115,22,0.4)",
              }}
            >
              Start Free 14-Day Trial
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/simulator"
              className="px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 flex items-center gap-2"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#f5f5f5",
              }}
            >
              <Play size={18} style={{ color: "#f97316" }} />
              See Live Demo
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
            <div className="flex -space-x-2">
              {["MT", "SC", "DK", "RJ", "AB"].map((initials, i) => (
                <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2"
                  style={{
                    background: `hsl(${i * 40 + 20}, 70%, 35%)`,
                    borderColor: "#09090f",
                    color: "white",
                  }}>
                  {initials}
                </div>
              ))}
            </div>
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#f97316" color="#f97316" />
                ))}
                <span className="text-sm font-semibold ml-1" style={{ color: "#f5f5f5" }}>4.9/5</span>
              </div>
              <p className="text-sm" style={{ color: "rgba(245,245,245,0.5)" }}>from 340+ reviews</p>
            </div>
            <div className="h-8 w-px" style={{ background: "rgba(255,255,255,0.1)" }} />
            <p className="text-sm" style={{ color: "rgba(245,245,245,0.5)" }}>No credit card required</p>
          </div>

          {/* Phone mockup preview */}
          <div className="relative inline-block">
            <div className="rounded-2xl overflow-hidden p-6 text-left max-w-sm mx-auto"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex items-center gap-3 mb-4 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                  AI
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "#f5f5f5" }}>LeadReply AI</p>
                  <p className="text-xs" style={{ color: "#22c55e" }}>Active now</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="px-4 py-2 rounded-2xl rounded-tr-sm max-w-xs text-sm"
                    style={{ background: "rgba(249,115,22,0.9)", color: "white" }}>
                    Missed call from +1 (602) 555-0147
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="px-4 py-2 rounded-2xl rounded-tl-sm max-w-xs text-sm"
                    style={{ background: "rgba(255,255,255,0.08)", color: "#f5f5f5" }}>
                    Hi! Sorry we missed your call. This is Desert Cool HVAC. What can we help you with today? 🔧
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="px-4 py-2 rounded-2xl rounded-tr-sm max-w-xs text-sm"
                    style={{ background: "rgba(249,115,22,0.9)", color: "white" }}>
                    My AC stopped blowing cold air
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="px-4 py-2 rounded-2xl rounded-tl-sm max-w-xs text-sm"
                    style={{ background: "rgba(255,255,255,0.08)", color: "#f5f5f5" }}>
                    That sounds like it could be a refrigerant issue or a frozen coil. We can have a tech out same-day. What time works best for you?
                  </div>
                </div>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-8 -z-10 opacity-30 rounded-3xl"
              style={{ background: "radial-gradient(ellipse, #f97316, transparent 70%)", filter: "blur(20px)" }} />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4" style={{ background: "rgba(249,115,22,0.04)", borderTop: "1px solid rgba(249,115,22,0.1)", borderBottom: "1px solid rgba(249,115,22,0.1)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-black mb-1 shimmer-text">{stat.value}</div>
                <div className="font-semibold text-sm mb-1" style={{ color: "#f5f5f5" }}>{stat.label}</div>
                <div className="text-xs" style={{ color: "rgba(245,245,245,0.4)" }}>{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#f97316" }}>How It Works</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: "#f5f5f5" }}>
              Simple. Automatic. Effective.
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(245,245,245,0.5)" }}>
              Set it up in 10 minutes. Then sit back and watch missed calls become booked jobs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {howItWorks.map((step, i) => (
              <div key={i} className="relative p-8 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="text-6xl font-black mb-4" style={{ color: "rgba(249,115,22,0.15)" }}>{step.step}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "#f5f5f5" }}>{step.title}</h3>
                <p style={{ color: "rgba(245,245,245,0.55)", lineHeight: "1.7" }}>{step.description}</p>
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight size={24} style={{ color: "#f97316" }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4" style={{ background: "rgba(255,255,255,0.015)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#f97316" }}>Features</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: "#f5f5f5" }}>
              Everything you need to recover leads
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] group"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all"
                  style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.2)" }}>
                  <f.icon size={22} style={{ color: "#f97316" }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "#f5f5f5" }}>{f.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(245,245,245,0.55)" }}>{f.description}</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: "rgba(249,115,22,0.1)", color: "#f97316" }}>
                  <CheckCircle size={12} />
                  {f.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "#f97316" }}>Real Results</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: "#f5f5f5" }}>
              Contractors love LeadReply AI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 rounded-2xl flex flex-col"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} size={14} fill="#f97316" color="#f97316" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: "rgba(245,245,245,0.7)" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#f5f5f5" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "rgba(245,245,245,0.4)" }}>{t.company} · {t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator teaser */}
      <section className="py-16 px-4" style={{ background: "rgba(249,115,22,0.05)", borderTop: "1px solid rgba(249,115,22,0.1)", borderBottom: "1px solid rgba(249,115,22,0.1)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <DollarSign size={40} className="mx-auto mb-4" style={{ color: "#f97316" }} />
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: "#f5f5f5" }}>
            The average HVAC business misses{" "}
            <span className="shimmer-text">$8,400/month</span>
            {" "}in revenue
          </h2>
          <p className="text-lg mb-8" style={{ color: "rgba(245,245,245,0.6)" }}>
            That's 15 missed calls per week × $140 average job value. LeadReply AI costs $197/mo. The math speaks for itself.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { label: "Avg missed calls/week", value: "15-25" },
              { label: "LeadReply recovery rate", value: "89%" },
              { label: "Avg HVAC job value", value: "$140–$800" },
              { label: "Monthly ROI", value: "40x+" },
            ].map((item, i) => (
              <div key={i} className="text-center px-6 py-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="text-2xl font-black mb-1" style={{ color: "#f97316" }}>{item.value}</div>
                <div className="text-xs" style={{ color: "rgba(245,245,245,0.5)" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4" style={{ color: "#f5f5f5" }}>Common Questions</h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="font-semibold mb-2" style={{ color: "#f5f5f5" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(245,245,245,0.6)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(234,88,12,0.08))", border: "1px solid rgba(249,115,22,0.25)" }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(249,115,22,0.1) 0%, transparent 70%)" }} />
            <Users size={40} className="mx-auto mb-6" style={{ color: "#f97316" }} />
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: "#f5f5f5" }}>
              Ready to stop losing leads?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: "rgba(245,245,245,0.65)" }}>
              Join 1,200+ HVAC and plumbing businesses already recovering missed call leads with LeadReply AI. Setup takes 10 minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/pricing"
                className="px-10 py-4 rounded-xl text-lg font-bold transition-all duration-200 hover:scale-105 flex items-center gap-2"
                style={{
                  background: "linear-gradient(135deg, #f97316, #ea580c)",
                  color: "white",
                  boxShadow: "0 0 40px rgba(249,115,22,0.4)",
                }}
              >
                Start Free 14-Day Trial
                <ArrowRight size={20} />
              </Link>
              <p className="text-sm" style={{ color: "rgba(245,245,245,0.4)" }}>No credit card · No contract · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
