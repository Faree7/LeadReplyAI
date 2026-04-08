"use client";
import { useState, useRef, useEffect } from "react";
import Nav from "@/components/Nav";
import {
  Phone, PhoneOff, MessageSquare, Zap, RefreshCw,
  Info, ChevronDown, Send, Mic
} from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  time: string;
}

const BUSINESS_PRESETS = [
  { name: "Desert Cool HVAC", type: "HVAC – Phoenix, AZ", emoji: "❄️" },
  { name: "FastFlow Plumbing", type: "Plumbing – Houston, TX", emoji: "💧" },
  { name: "Midwest Mechanical", type: "HVAC & Plumbing – Chicago, IL", emoji: "🔧" },
  { name: "RapidAir Services", type: "HVAC – Dallas, TX", emoji: "🌡️" },
  { name: "PipeMasters Pro", type: "Plumbing – Los Angeles, CA", emoji: "🔩" },
];

const SCENARIO_STARTERS = [
  { label: "AC not cooling", message: "My air conditioner isn't blowing cold air and it's 95 degrees out" },
  { label: "Water heater leak", message: "I think my water heater is leaking, there's water on the floor" },
  { label: "Furnace won't start", message: "My furnace won't turn on, it's freezing in my house" },
  { label: "Clogged drains", message: "All my drains are backed up, can't use the sinks or shower" },
  { label: "Burst pipe", message: "I have a burst pipe in my basement and water is everywhere, emergency!" },
  { label: "AC maintenance", message: "I want to schedule my annual AC tune-up before summer" },
];

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function SimulatorPage() {
  const [selectedBusiness, setSelectedBusiness] = useState(BUSINESS_PRESETS[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [simState, setSimState] = useState<"idle" | "calling" | "missed" | "chat">("idle");
  const [showBusinessDropdown, setShowBusinessDropdown] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (simState === "calling") {
      setCallTimer(0);
      interval = setInterval(() => {
        setCallTimer((t) => {
          if (t >= 4) {
            clearInterval(interval);
            handleCallMissed();
            return t;
          }
          return t + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simState]);

  const handleCallMissed = async () => {
    setSimState("missed");
    await new Promise((r) => setTimeout(r, 1200));
    setSimState("chat");

    // Send initial AI greeting
    const firstMessage = `Hi! Sorry we missed your call. This is ${selectedBusiness.name}. How can we help you today? 🔧`;
    setMessages([{ role: "assistant", content: firstMessage, time: getTime() }]);
  };

  const handleSend = async (overrideMsg?: string) => {
    const text = overrideMsg || input.trim();
    if (!text || loading) return;
    setInput("");

    const userMsg: Message = { role: "user", content: text, time: getTime() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          businessName: selectedBusiness.name,
          businessType: selectedBusiness.type,
        }),
      });

      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setMessages([...updatedMessages, { role: "assistant", content: data.message, time: getTime() }]);
    } catch {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry, I'm having trouble connecting right now. Please try again!",
          time: getTime(),
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleReset = () => {
    setSimState("idle");
    setMessages([]);
    setInput("");
    setCallTimer(0);
  };

  const handleScenario = async (msg: string) => {
    if (simState !== "chat") return;
    await handleSend(msg);
  };

  return (
    <div style={{ background: "#09090f", minHeight: "100vh" }}>
      <Nav />
      <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
            style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", color: "#f97316" }}>
            <Zap size={14} fill="#f97316" />
            Powered by Claude AI
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-3" style={{ color: "#f5f5f5" }}>
            Live SMS Simulator
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(245,245,245,0.55)" }}>
            See exactly how LeadReply AI handles a missed call and converts it into a booked appointment. This is the real AI — no scripts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Controls panel */}
          <div className="space-y-4">
            {/* Business selector */}
            <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: "rgba(245,245,245,0.6)" }}>Simulate for business:</h3>
              <div className="relative">
                <button
                  onClick={() => setShowBusinessDropdown(!showBusinessDropdown)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#f5f5f5" }}
                >
                  <span className="flex items-center gap-2">
                    <span>{selectedBusiness.emoji}</span>
                    <div className="text-left">
                      <div className="font-semibold">{selectedBusiness.name}</div>
                      <div className="text-xs" style={{ color: "rgba(245,245,245,0.45)" }}>{selectedBusiness.type}</div>
                    </div>
                  </span>
                  <ChevronDown size={16} style={{ color: "rgba(245,245,245,0.4)" }} />
                </button>
                {showBusinessDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden z-20"
                    style={{ background: "#1a1a24", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {BUSINESS_PRESETS.map((b) => (
                      <button
                        key={b.name}
                        onClick={() => { setSelectedBusiness(b); setShowBusinessDropdown(false); handleReset(); }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors hover:bg-white/5"
                        style={{ color: "#f5f5f5", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                      >
                        <span>{b.emoji}</span>
                        <div>
                          <div className="font-medium">{b.name}</div>
                          <div className="text-xs" style={{ color: "rgba(245,245,245,0.45)" }}>{b.type}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick scenarios */}
            {simState === "chat" && (
              <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: "rgba(245,245,245,0.6)" }}>Try a scenario:</h3>
                <div className="flex flex-col gap-2">
                  {SCENARIO_STARTERS.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => handleScenario(s.message)}
                      disabled={loading}
                      className="px-3 py-2 rounded-lg text-xs text-left transition-all hover:scale-[1.01] disabled:opacity-50"
                      style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)", color: "#f97316" }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Info */}
            <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start gap-2">
                <Info size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#f97316" }} />
                <div className="text-xs leading-relaxed" style={{ color: "rgba(245,245,245,0.45)" }}>
                  This is a live demo powered by Claude AI. In production, LeadReply AI responds within 30 seconds of a missed call — no human needed.
                </div>
              </div>
            </div>
          </div>

          {/* Phone simulator */}
          <div className="lg:col-span-2">
            <div className="max-w-md mx-auto">
              {/* Phone frame */}
              <div className="rounded-[44px] overflow-hidden shadow-2xl relative"
                style={{
                  background: "#1c1c1e",
                  border: "3px solid #2c2c2e",
                  boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
                }}>
                {/* Notch */}
                <div className="flex justify-center pt-3 pb-1">
                  <div className="w-28 h-6 rounded-full" style={{ background: "#000" }} />
                </div>

                {/* Status bar */}
                <div className="px-6 py-1 flex items-center justify-between text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
                  <span className="font-semibold">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5 items-end h-3">
                      {[2, 3, 4, 4, 4].map((h, i) => (
                        <div key={i} className="w-0.5 rounded-sm" style={{ height: `${h * 2}px`, background: i < 3 ? "white" : "rgba(255,255,255,0.3)" }} />
                      ))}
                    </div>
                    <span className="text-xs">5G</span>
                    <span className="text-xs">🔋</span>
                  </div>
                </div>

                {/* App screen */}
                <div style={{ background: "#000", minHeight: "580px" }}>
                  {/* IDLE STATE */}
                  {simState === "idle" && (
                    <div className="flex flex-col items-center justify-center h-full px-8 py-16" style={{ minHeight: "580px" }}>
                      <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                        style={{ background: "rgba(255,255,255,0.07)", border: "2px solid rgba(255,255,255,0.1)" }}>
                        <Phone size={32} style={{ color: "rgba(255,255,255,0.6)" }} />
                      </div>
                      <p className="text-lg font-semibold text-center mb-2" style={{ color: "rgba(255,255,255,0.8)" }}>
                        Simulate a missed call
                      </p>
                      <p className="text-sm text-center mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Press the button below to see how LeadReply AI responds to a missed caller
                      </p>
                      <button
                        onClick={() => setSimState("calling")}
                        className="w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                        style={{ background: "#22c55e", boxShadow: "0 0 30px rgba(34,197,94,0.5)" }}
                      >
                        <Phone size={28} color="white" />
                      </button>
                      <p className="text-xs mt-4" style={{ color: "rgba(255,255,255,0.25)" }}>Incoming call simulation</p>
                    </div>
                  )}

                  {/* CALLING STATE */}
                  {simState === "calling" && (
                    <div className="flex flex-col items-center justify-center h-full px-8 py-16" style={{ minHeight: "580px" }}>
                      <p className="text-sm mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>Incoming Call</p>
                      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 animate-pulse"
                        style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.3), rgba(234,88,12,0.3))", border: "2px solid rgba(249,115,22,0.5)" }}>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center"
                          style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}>
                          <span className="text-2xl font-black text-white">
                            {selectedBusiness.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                          </span>
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-white mb-1">{selectedBusiness.name}</p>
                      <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.5)" }}>
                        ringing... ({callTimer}s)
                      </p>
                      <div className="flex gap-12 items-center">
                        <button
                          onClick={handleCallMissed}
                          className="w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-110"
                          style={{ background: "#ef4444", boxShadow: "0 0 20px rgba(239,68,68,0.4)" }}
                        >
                          <PhoneOff size={26} color="white" />
                        </button>
                        <button
                          className="w-16 h-16 rounded-full flex items-center justify-center"
                          style={{ background: "rgba(255,255,255,0.1)", cursor: "default" }}
                        >
                          <Phone size={26} color="rgba(255,255,255,0.3)" />
                        </button>
                      </div>
                      <p className="text-xs mt-6" style={{ color: "rgba(255,255,255,0.25)" }}>
                        Call will auto-miss in {5 - callTimer}s
                      </p>
                    </div>
                  )}

                  {/* MISSED STATE */}
                  {simState === "missed" && (
                    <div className="flex flex-col items-center justify-center h-full px-8 py-16" style={{ minHeight: "580px" }}>
                      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                        style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)" }}>
                        <PhoneOff size={28} style={{ color: "#ef4444" }} />
                      </div>
                      <p className="text-lg font-semibold text-white mb-2">Missed Call</p>
                      <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>{selectedBusiness.name}</p>
                      <div className="flex items-center gap-2 px-4 py-2 rounded-lg"
                        style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)" }}>
                        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#f97316" }} />
                        <span className="text-sm" style={{ color: "#f97316" }}>LeadReply AI is responding...</span>
                      </div>
                    </div>
                  )}

                  {/* CHAT STATE */}
                  {simState === "chat" && (
                    <div className="flex flex-col" style={{ minHeight: "580px", height: "580px" }}>
                      {/* Messages header */}
                      <div className="px-4 py-3 flex items-center gap-3"
                        style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "#1c1c1e" }}>
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                          AI
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-white">{selectedBusiness.name}</p>
                          <p className="text-xs" style={{ color: "#22c55e" }}>LeadReply AI · Active</p>
                        </div>
                        <button
                          onClick={handleReset}
                          className="p-2 rounded-lg text-xs flex items-center gap-1"
                          style={{ color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)" }}
                        >
                          <RefreshCw size={12} />
                          <span>Reset</span>
                        </button>
                      </div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-3"
                        style={{ background: "#000" }}>
                        {messages.map((msg, i) => (
                          <div key={i} className={`flex ${msg.role === "assistant" ? "justify-start" : "justify-end"} message-in`}>
                            <div className="max-w-[80%]">
                              <div className="px-3 py-2 rounded-2xl text-sm leading-relaxed"
                                style={{
                                  background: msg.role === "assistant" ? "#1c1c1e" : "#f97316",
                                  color: "white",
                                  borderRadius: msg.role === "assistant" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                                }}>
                                {msg.content}
                              </div>
                              <p className="text-xs mt-1 px-1"
                                style={{ color: "rgba(255,255,255,0.25)", textAlign: msg.role === "assistant" ? "left" : "right" }}>
                                {msg.time}
                              </p>
                            </div>
                          </div>
                        ))}
                        {loading && (
                          <div className="flex justify-start">
                            <div className="px-4 py-3 rounded-2xl" style={{ background: "#1c1c1e", borderRadius: "4px 16px 16px 16px" }}>
                              <div className="flex gap-1 items-center">
                                {[0, 1, 2].map((i) => (
                                  <div key={i} className="w-1.5 h-1.5 rounded-full typing-dot"
                                    style={{ background: "rgba(255,255,255,0.5)" }} />
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Input */}
                      <div className="px-3 py-3" style={{ background: "#1c1c1e", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-full"
                            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
                            <Mic size={16} style={{ color: "rgba(255,255,255,0.3)" }} />
                            <input
                              ref={inputRef}
                              type="text"
                              placeholder="Type as customer..."
                              value={input}
                              onChange={(e) => setInput(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                              disabled={loading}
                              className="flex-1 bg-transparent text-sm outline-none"
                              style={{ color: "white" }}
                            />
                          </div>
                          <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || loading}
                            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-110 disabled:opacity-40"
                            style={{ background: input.trim() ? "#f97316" : "rgba(255,255,255,0.1)" }}
                          >
                            <Send size={15} color="white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Home indicator */}
                <div className="flex justify-center py-3" style={{ background: "#000" }}>
                  <div className="w-28 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.3)" }} />
                </div>
              </div>

              {/* Below phone CTA */}
              {simState === "chat" && messages.length > 2 && (
                <div className="mt-6 p-4 rounded-xl text-center animate-fade-in-up"
                  style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)" }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: "#f97316" }}>
                    This is your AI working 24/7
                  </p>
                  <p className="text-xs mb-3" style={{ color: "rgba(245,245,245,0.5)" }}>
                    Every missed call gets this treatment — automatically, in under 30 seconds.
                  </p>
                  <a href="/pricing"
                    className="inline-block px-5 py-2 rounded-lg text-sm font-semibold"
                    style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                    Get LeadReply AI →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
