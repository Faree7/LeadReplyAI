"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import {
  Phone, MessageSquare, CheckCircle, Clock, TrendingUp, DollarSign,
  Search, Filter, ChevronRight, X, Send, Star, AlertCircle, RefreshCw,
  BarChart3, Users, Zap, Calendar
} from "lucide-react";

type LeadStatus = "new" | "engaged" | "booked" | "lost" | "follow_up";

interface Lead {
  id: string;
  name: string;
  phone: string;
  missedAt: string;
  status: LeadStatus;
  issue: string;
  lastMessage: string;
  lastMessageTime: string;
  value: string;
  messages: { role: "ai" | "customer"; text: string; time: string }[];
}

const leads: Lead[] = [
  {
    id: "1",
    name: "James Whitfield",
    phone: "(480) 555-0192",
    missedAt: "Today, 8:14 AM",
    status: "booked",
    issue: "AC not cooling",
    lastMessage: "Perfect! See you at 2pm. Thank you!",
    lastMessageTime: "8:31 AM",
    value: "$280",
    messages: [
      { role: "ai", text: "Hi James! Sorry we missed your call. This is Desert Cool HVAC. How can we help you today? 🔧", time: "8:14 AM" },
      { role: "customer", text: "My AC stopped blowing cold air. It's 108 degrees out here", time: "8:16 AM" },
      { role: "ai", text: "That sounds urgent and I completely understand — Arizona heat is no joke! This could be a low refrigerant issue or a frozen evaporator coil. We can get a tech out to you same-day. What time works best, morning or afternoon?", time: "8:16 AM" },
      { role: "customer", text: "Afternoon is better, like 2pm?", time: "8:19 AM" },
      { role: "ai", text: "2pm works perfectly! I've got Marcus, our senior HVAC tech, scheduled for you. Can I confirm your address at 1402 E Camelback Rd?", time: "8:19 AM" },
      { role: "customer", text: "Yes that's correct", time: "8:28 AM" },
      { role: "ai", text: "You're all set! Marcus will arrive between 2-3pm. He'll diagnose the issue and give you upfront pricing before any work starts. You'll get a text when he's 30 min away. Anything else?", time: "8:29 AM" },
      { role: "customer", text: "Perfect! See you at 2pm. Thank you!", time: "8:31 AM" },
    ],
  },
  {
    id: "2",
    name: "Rosa Martinez",
    phone: "(713) 555-0441",
    missedAt: "Today, 7:52 AM",
    status: "engaged",
    issue: "Water heater leaking",
    lastMessage: "What's the labor cost for a replacement?",
    lastMessageTime: "9:05 AM",
    value: "$450+",
    messages: [
      { role: "ai", text: "Hi Rosa! Sorry we missed your call. This is FastFlow Plumbing. What can we help you with today?", time: "7:52 AM" },
      { role: "customer", text: "My water heater is leaking from the bottom", time: "7:58 AM" },
      { role: "ai", text: "A bottom leak is serious — that usually means the tank has failed internally. You'll want to turn off the water supply valve (the valve on top of the heater) and shut off power to it at the breaker to prevent damage. Is the leak a slow drip or a steady flow?", time: "7:58 AM" },
      { role: "customer", text: "Steady drip but getting worse. Should I replace it?", time: "8:45 AM" },
      { role: "ai", text: "Yes, at that point replacement is usually more cost-effective than repair. A 40-gallon standard unit runs $800-$1,200 installed, depending on what you have. How old is your current water heater?", time: "8:45 AM" },
      { role: "customer", text: "About 12 years old", time: "9:03 AM" },
      { role: "ai", text: "12 years is right at the end of its expected lifespan, so replacement makes total sense. We can have a plumber out today to assess and replace it. What's your availability?", time: "9:03 AM" },
      { role: "customer", text: "What's the labor cost for a replacement?", time: "9:05 AM" },
    ],
  },
  {
    id: "3",
    name: "Kevin Park",
    phone: "(312) 555-0877",
    missedAt: "Today, 6:43 AM",
    status: "new",
    issue: "Furnace not igniting",
    lastMessage: "My furnace won't turn on at all",
    lastMessageTime: "6:44 AM",
    value: "Unknown",
    messages: [
      { role: "ai", text: "Hi Kevin! Sorry we missed your call. This is Midwest Mechanical. What can we help you with today? 🔥", time: "6:43 AM" },
      { role: "customer", text: "My furnace won't turn on at all", time: "6:44 AM" },
    ],
  },
  {
    id: "4",
    name: "Linda Graves",
    phone: "(602) 555-0234",
    missedAt: "Yesterday, 4:12 PM",
    status: "follow_up",
    issue: "Annual AC maintenance",
    lastMessage: "Let me check my schedule and get back to you",
    lastMessageTime: "Yesterday 4:28 PM",
    value: "$149",
    messages: [
      { role: "ai", text: "Hi Linda! Sorry we missed your call. This is Desert Cool HVAC. What can we help you with today?", time: "4:12 PM" },
      { role: "customer", text: "I need my AC serviced before summer", time: "4:15 PM" },
      { role: "ai", text: "Great timing! We're booking pre-summer tune-ups now. Our annual maintenance visit is $149 and includes a full 21-point inspection, refrigerant check, and coil cleaning. Would you prefer a morning or afternoon appointment?", time: "4:15 PM" },
      { role: "customer", text: "Let me check my schedule and get back to you", time: "4:28 PM" },
    ],
  },
  {
    id: "5",
    name: "Tom Becker",
    phone: "(214) 555-0019",
    missedAt: "Yesterday, 11:30 AM",
    status: "lost",
    issue: "Emergency pipe burst",
    lastMessage: "Found another plumber, thanks anyway",
    lastMessageTime: "Yesterday 11:58 AM",
    value: "$0",
    messages: [
      { role: "ai", text: "Hi Tom! Sorry we missed your call. This is FastFlow Plumbing. What can we help you with today?", time: "11:30 AM" },
      { role: "customer", text: "I have a pipe burst in my basement, water everywhere", time: "11:31 AM" },
      { role: "ai", text: "This is a plumbing emergency! First, immediately shut off your main water supply valve. It's usually near the water meter or where the main line enters your home. Once that's off, I can get an emergency tech out within the hour. Are you able to shut the water off?", time: "11:31 AM" },
      { role: "customer", text: "Found another plumber, thanks anyway", time: "11:58 AM" },
    ],
  },
  {
    id: "6",
    name: "Angela Ross",
    phone: "(469) 555-0355",
    missedAt: "Yesterday, 9:15 AM",
    status: "booked",
    issue: "Drain cleaning",
    lastMessage: "Great see you then!",
    lastMessageTime: "Yesterday 9:44 AM",
    value: "$175",
    messages: [
      { role: "ai", text: "Hi Angela! Sorry we missed your call. This is FastFlow Plumbing. What can we help you with?", time: "9:15 AM" },
      { role: "customer", text: "All my drains are backing up", time: "9:22 AM" },
      { role: "ai", text: "Multiple drains backing up at once usually indicates a main line clog — that's something we handle all the time. We can have a tech there today with a hydro-jetter to clear it out. Does tomorrow morning around 9am work?", time: "9:22 AM" },
      { role: "customer", text: "Today would be better if possible", time: "9:35 AM" },
      { role: "ai", text: "Absolutely. We have an opening at 3pm today. I'll send you a confirmation text. Address is 7820 Preston Rd?", time: "9:36 AM" },
      { role: "customer", text: "Great see you then!", time: "9:44 AM" },
    ],
  },
];

const statusConfig: Record<LeadStatus, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  new: { label: "New Lead", color: "#60a5fa", bg: "rgba(96,165,250,0.12)", icon: AlertCircle },
  engaged: { label: "Engaged", color: "#f59e0b", bg: "rgba(245,158,11,0.12)", icon: MessageSquare },
  booked: { label: "Booked", color: "#22c55e", bg: "rgba(34,197,94,0.12)", icon: CheckCircle },
  lost: { label: "Lost", color: "#ef4444", bg: "rgba(239,68,68,0.12)", icon: X },
  follow_up: { label: "Follow Up", color: "#a78bfa", bg: "rgba(167,139,250,0.12)", icon: RefreshCw },
};

export default function DashboardPage() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredLeads = leads.filter((l) => {
    const matchesFilter = filter === "all" || l.status === filter;
    const matchesSearch =
      search === "" ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search) ||
      l.issue.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = [
    { label: "Total Leads", value: leads.length.toString(), icon: Users, color: "#60a5fa" },
    { label: "Booked", value: leads.filter((l) => l.status === "booked").length.toString(), icon: CheckCircle, color: "#22c55e" },
    { label: "Engaged", value: leads.filter((l) => l.status === "engaged").length.toString(), icon: MessageSquare, color: "#f59e0b" },
    { label: "Est. Revenue", value: "$1,154", icon: DollarSign, color: "#f97316" },
  ];

  return (
    <div style={{ background: "#09090f", minHeight: "100vh" }}>
      <Nav />
      <div className="pt-16">
        {/* Header */}
        <div className="px-4 py-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-black" style={{ color: "#f5f5f5" }}>Lead Dashboard</h1>
              <p className="text-sm mt-1" style={{ color: "rgba(245,245,245,0.5)" }}>
                Desert Cool HVAC · Last updated just now
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#22c55e" }}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
                AI Active
              </div>
              <button className="px-4 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                + Add Business Number
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="p-5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm" style={{ color: "rgba(245,245,245,0.5)" }}>{stat.label}</span>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${stat.color}15` }}>
                    <stat.icon size={16} style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="text-3xl font-black" style={{ color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(245,245,245,0.4)" }} />
              <input
                type="text"
                placeholder="Search leads by name, phone, or issue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#f5f5f5",
                }}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto">
              {["all", "new", "engaged", "booked", "follow_up", "lost"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all"
                  style={{
                    background: filter === f ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.04)",
                    border: filter === f ? "1px solid rgba(249,115,22,0.4)" : "1px solid rgba(255,255,255,0.07)",
                    color: filter === f ? "#f97316" : "rgba(245,245,245,0.6)",
                  }}
                >
                  {f === "all" ? "All Leads" : f === "follow_up" ? "Follow Up" : f.charAt(0).toUpperCase() + f.slice(1)}
                  {f !== "all" && (
                    <span className="ml-1.5 px-1.5 py-0.5 rounded text-xs"
                      style={{ background: "rgba(255,255,255,0.08)" }}>
                      {leads.filter((l) => l.status === f).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Main layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Lead list */}
            <div className="lg:col-span-2 flex flex-col gap-2">
              {filteredLeads.length === 0 && (
                <div className="p-8 text-center rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <p style={{ color: "rgba(245,245,245,0.4)" }}>No leads found</p>
                </div>
              )}
              {filteredLeads.map((lead) => {
                const sc = statusConfig[lead.status];
                const isSelected = selectedLead?.id === lead.id;
                return (
                  <button
                    key={lead.id}
                    onClick={() => setSelectedLead(isSelected ? null : lead)}
                    className="p-4 rounded-xl text-left transition-all duration-200 hover:scale-[1.01]"
                    style={{
                      background: isSelected ? "rgba(249,115,22,0.08)" : "rgba(255,255,255,0.04)",
                      border: isSelected ? "1px solid rgba(249,115,22,0.35)" : "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                          {lead.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-sm" style={{ color: "#f5f5f5" }}>{lead.name}</p>
                          <p className="text-xs" style={{ color: "rgba(245,245,245,0.4)" }}>{lead.phone}</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded-lg text-xs font-semibold flex-shrink-0"
                        style={{ background: sc.bg, color: sc.color }}>
                        {sc.label}
                      </span>
                    </div>
                    <p className="text-xs font-medium mb-1" style={{ color: "rgba(245,245,245,0.7)" }}>{lead.issue}</p>
                    <p className="text-xs truncate mb-2" style={{ color: "rgba(245,245,245,0.4)" }}>{lead.lastMessage}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: "rgba(245,245,245,0.35)" }}>{lead.missedAt}</span>
                      <span className="text-xs font-bold" style={{ color: "#f97316" }}>{lead.value}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Conversation panel */}
            <div className="lg:col-span-3 rounded-xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", minHeight: "500px" }}>
              {!selectedLead ? (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center" style={{ minHeight: "500px" }}>
                  <MessageSquare size={48} className="mb-4" style={{ color: "rgba(245,245,245,0.15)" }} />
                  <p className="font-semibold mb-2" style={{ color: "rgba(245,245,245,0.4)" }}>Select a lead to view conversation</p>
                  <p className="text-sm" style={{ color: "rgba(245,245,245,0.25)" }}>Click any lead on the left to see the full SMS thread</p>
                </div>
              ) : (
                <div className="flex flex-col h-full" style={{ minHeight: "500px" }}>
                  {/* Conversation header */}
                  <div className="p-4 flex items-center justify-between"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                        {selectedLead.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-semibold" style={{ color: "#f5f5f5" }}>{selectedLead.name}</p>
                        <p className="text-xs" style={{ color: "rgba(245,245,245,0.4)" }}>{selectedLead.phone} · {selectedLead.issue}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded-lg text-xs font-semibold"
                        style={{
                          background: statusConfig[selectedLead.status].bg,
                          color: statusConfig[selectedLead.status].color
                        }}>
                        {statusConfig[selectedLead.status].label}
                      </span>
                      <span className="text-sm font-bold" style={{ color: "#f97316" }}>{selectedLead.value}</span>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3" style={{ maxHeight: "400px" }}>
                    {selectedLead.messages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === "ai" ? "justify-start" : "justify-end"}`}>
                        <div className="max-w-[80%]">
                          <div className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                            style={{
                              background: msg.role === "ai" ? "rgba(255,255,255,0.07)" : "rgba(249,115,22,0.85)",
                              color: "#f5f5f5",
                              borderRadius: msg.role === "ai" ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
                            }}>
                            {msg.text}
                          </div>
                          <p className="text-xs mt-1 px-1"
                            style={{ color: "rgba(245,245,245,0.3)", textAlign: msg.role === "ai" ? "left" : "right" }}>
                            {msg.role === "ai" ? "LeadReply AI · " : ""}{msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Take over input */}
                  <div className="p-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Take over conversation..."
                        className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#f5f5f5",
                        }}
                      />
                      <button className="p-2.5 rounded-xl transition-all hover:scale-105"
                        style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                        <Send size={16} />
                      </button>
                    </div>
                    <p className="text-xs mt-2" style={{ color: "rgba(245,245,245,0.3)" }}>
                      Typing here hands off from AI to you. AI will pause responses.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
