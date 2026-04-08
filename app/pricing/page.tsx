import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { CheckCircle, X, Zap, ArrowRight, Star, Shield } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 97,
    description: "Perfect for solo operators and small crews",
    color: "#60a5fa",
    popular: false,
    features: [
      { text: "1 business phone number", included: true },
      { text: "Up to 200 AI conversations/mo", included: true },
      { text: "Missed call SMS in < 60 seconds", included: true },
      { text: "Lead dashboard", included: true },
      { text: "Basic analytics & reporting", included: true },
      { text: "Email notifications", included: true },
      { text: "HVAC & plumbing AI training", included: true },
      { text: "Multi-number support", included: false },
      { text: "CRM integrations", included: false },
      { text: "Custom AI personality", included: false },
      { text: "Priority support", included: false },
    ],
  },
  {
    name: "Professional",
    price: 197,
    description: "For growing businesses serious about lead recovery",
    color: "#f97316",
    popular: true,
    features: [
      { text: "3 business phone numbers", included: true },
      { text: "Unlimited AI conversations", included: true },
      { text: "Missed call SMS in < 30 seconds", included: true },
      { text: "Lead dashboard + CRM view", included: true },
      { text: "Advanced analytics & ROI tracking", included: true },
      { text: "SMS + Email notifications", included: true },
      { text: "HVAC & plumbing AI training", included: true },
      { text: "Multi-number support", included: true },
      { text: "Zapier/CRM integrations", included: true },
      { text: "Custom AI personality", included: false },
      { text: "Priority support", included: false },
    ],
  },
  {
    name: "Agency",
    price: 397,
    description: "For multi-location businesses and agencies",
    color: "#a78bfa",
    popular: false,
    features: [
      { text: "Unlimited phone numbers", included: true },
      { text: "Unlimited AI conversations", included: true },
      { text: "Missed call SMS in < 15 seconds", included: true },
      { text: "Full lead dashboard + analytics", included: true },
      { text: "White-label reporting", included: true },
      { text: "SMS + Email + Slack notifications", included: true },
      { text: "HVAC & plumbing AI training", included: true },
      { text: "Multi-number & multi-location", included: true },
      { text: "All CRM integrations + API access", included: true },
      { text: "Custom AI personality & scripts", included: true },
      { text: "Dedicated account manager", included: true },
    ],
  },
];

const comparisonRows = [
  { feature: "Response time after missed call", starter: "< 60 sec", pro: "< 30 sec", agency: "< 15 sec" },
  { feature: "Phone numbers", starter: "1", pro: "3", agency: "Unlimited" },
  { feature: "AI conversations/month", starter: "200", pro: "Unlimited", agency: "Unlimited" },
  { feature: "Lead dashboard", starter: "✓", pro: "✓", agency: "✓" },
  { feature: "Analytics & ROI tracking", starter: "Basic", pro: "Advanced", agency: "Full + White-label" },
  { feature: "CRM integrations", starter: "—", pro: "Zapier + 20+", agency: "All + API" },
  { feature: "Custom AI personality", starter: "—", pro: "—", agency: "✓" },
  { feature: "Support", starter: "Email", pro: "Email + Chat", agency: "Dedicated manager" },
];

const faqs = [
  {
    q: "How does the free trial work?",
    a: "You get 14 days completely free with full access to the Professional plan features. No credit card required. At the end of 14 days, you choose a plan or cancel — no strings attached.",
  },
  {
    q: "What if I go over my conversation limit?",
    a: "On Starter, if you exceed 200 conversations in a month, we'll notify you and your conversations will continue — we'll never cut off your leads mid-conversation. We'll just discuss upgrading at the end of the month.",
  },
  {
    q: "Can I change plans anytime?",
    a: "Yes, upgrade or downgrade at any time. Upgrades take effect immediately, downgrades take effect at your next billing cycle.",
  },
  {
    q: "Do I need to sign a contract?",
    a: "Never. All plans are month-to-month. Cancel anytime from your dashboard with one click.",
  },
  {
    q: "Does it work with my existing phone number?",
    a: "Yes! We assign you a dedicated local number that forwards and tracks your missed calls. You keep your existing number — nothing changes for your customers.",
  },
  {
    q: "Is there a setup fee?",
    a: "No setup fees, ever. You can be up and running in under 10 minutes with no technical knowledge required.",
  },
  {
    q: "What CRMs do you integrate with?",
    a: "On Professional and above, we integrate with ServiceTitan, Housecall Pro, Jobber, FieldEdge, Salesforce, HubSpot, and 20+ more via Zapier.",
  },
  {
    q: "Do you offer a money-back guarantee?",
    a: "Yes. If you don't recover more revenue than LeadReply AI costs in your first 30 days, we'll refund you 100%. We're that confident.",
  },
];

export default function PricingPage() {
  return (
    <div style={{ background: "#09090f", minHeight: "100vh" }}>
      <Nav />
      <div className="pt-24 pb-0">
        {/* Header */}
        <div className="text-center px-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", color: "#f97316" }}>
            <Shield size={14} />
            30-day money-back guarantee
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ color: "#f5f5f5" }}>
            Simple, transparent pricing
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-4" style={{ color: "rgba(245,245,245,0.55)" }}>
            Most HVAC and plumbing businesses see 10–40x ROI in the first month.
          </p>
          <p className="text-sm" style={{ color: "rgba(245,245,245,0.35)" }}>
            No contracts · No setup fees · Cancel anytime
          </p>
        </div>

        {/* Pricing cards */}
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: plan.popular ? "rgba(249,115,22,0.07)" : "rgba(255,255,255,0.04)",
                  border: plan.popular ? "2px solid rgba(249,115,22,0.5)" : "1px solid rgba(255,255,255,0.08)",
                  boxShadow: plan.popular ? "0 0 60px rgba(249,115,22,0.1)" : "none",
                }}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 py-1.5 text-center text-xs font-bold"
                    style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                    MOST POPULAR — Best Value
                  </div>
                )}

                <div className={`p-8 ${plan.popular ? "pt-10" : ""} flex flex-col flex-1`}>
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}30` }}>
                        <Zap size={16} style={{ color: plan.color }} />
                      </div>
                      <h3 className="text-lg font-bold" style={{ color: "#f5f5f5" }}>{plan.name}</h3>
                    </div>
                    <p className="text-sm mb-6" style={{ color: "rgba(245,245,245,0.5)" }}>{plan.description}</p>

                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-black" style={{ color: plan.color }}>${plan.price}</span>
                      <span className="text-sm" style={{ color: "rgba(245,245,245,0.5)" }}>/month</span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: "rgba(245,245,245,0.35)" }}>
                      Billed monthly · Cancel anytime
                    </p>
                  </div>

                  <Link
                    href="/simulator"
                    className="w-full py-3 rounded-xl text-sm font-bold text-center transition-all duration-200 hover:scale-[1.02] mb-6 block"
                    style={
                      plan.popular
                        ? { background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 0 20px rgba(249,115,22,0.3)" }
                        : { background: "rgba(255,255,255,0.07)", color: "#f5f5f5", border: "1px solid rgba(255,255,255,0.1)" }
                    }
                  >
                    {plan.popular ? "Start Free Trial →" : "Get Started →"}
                  </Link>

                  <div className="flex flex-col gap-3 flex-1">
                    {plan.features.map((feature, j) => (
                      <div key={j} className="flex items-start gap-3">
                        {feature.included ? (
                          <CheckCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                        ) : (
                          <X size={15} className="flex-shrink-0 mt-0.5" style={{ color: "rgba(245,245,245,0.2)" }} />
                        )}
                        <span className="text-sm" style={{ color: feature.included ? "rgba(245,245,245,0.75)" : "rgba(245,245,245,0.3)" }}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison table */}
        <div className="max-w-5xl mx-auto px-4 mb-20">
          <h2 className="text-2xl font-black text-center mb-8" style={{ color: "#f5f5f5" }}>Full Plan Comparison</h2>
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="grid grid-cols-4 px-6 py-4"
              style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="text-sm font-semibold" style={{ color: "rgba(245,245,245,0.5)" }}>Feature</div>
              {["Starter", "Professional", "Agency"].map((name, i) => (
                <div key={i} className="text-center text-sm font-bold"
                  style={{ color: i === 1 ? "#f97316" : "#f5f5f5" }}>
                  {name}
                </div>
              ))}
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className="grid grid-cols-4 px-6 py-4"
                style={{
                  background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                  borderBottom: "1px solid rgba(255,255,255,0.04)"
                }}>
                <div className="text-sm" style={{ color: "rgba(245,245,245,0.7)" }}>{row.feature}</div>
                {[row.starter, row.pro, row.agency].map((val, j) => (
                  <div key={j} className="text-center text-sm font-medium"
                    style={{ color: j === 1 ? "#f97316" : val === "—" ? "rgba(245,245,245,0.2)" : "rgba(245,245,245,0.75)" }}>
                    {val}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial strip */}
        <div className="py-12 px-4 mb-8"
          style={{ background: "rgba(249,115,22,0.04)", borderTop: "1px solid rgba(249,115,22,0.1)", borderBottom: "1px solid rgba(249,115,22,0.1)" }}>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-1 justify-center mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#f97316" color="#f97316" />)}
            </div>
            <p className="text-2xl font-semibold text-center mb-4" style={{ color: "#f5f5f5" }}>
              &ldquo;LeadReply AI paid for itself on day 3. I booked a $1,800 AC replacement from a missed call at 11pm. I was asleep.&rdquo;
            </p>
            <p className="text-center text-sm" style={{ color: "rgba(245,245,245,0.5)" }}>
              — Carlos Mendez, Owner · Sun State HVAC · Tucson, AZ
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-black text-center mb-10" style={{ color: "#f5f5f5" }}>Pricing FAQ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="font-semibold mb-2 text-sm" style={{ color: "#f5f5f5" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(245,245,245,0.55)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="px-4 pb-24">
          <div className="max-w-3xl mx-auto text-center p-12 rounded-3xl"
            style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(234,88,12,0.06))", border: "1px solid rgba(249,115,22,0.2)" }}>
            <h2 className="text-4xl font-black mb-4" style={{ color: "#f5f5f5" }}>
              Start recovering leads today
            </h2>
            <p className="text-lg mb-8" style={{ color: "rgba(245,245,245,0.6)" }}>
              14-day free trial. No credit card. Setup in 10 minutes. If you don't love it, you pay nothing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/simulator"
                className="px-10 py-4 rounded-xl text-lg font-bold flex items-center gap-2 transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 0 30px rgba(249,115,22,0.35)" }}
              >
                Start Free Trial
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/simulator"
                className="px-10 py-4 rounded-xl text-lg font-semibold flex items-center gap-2"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#f5f5f5" }}
              >
                See Live Demo First
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
