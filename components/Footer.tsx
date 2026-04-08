import Link from "next/link";
import { Zap, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#06060b", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}>
                <Zap size={16} color="white" fill="white" />
              </div>
              <span className="font-bold text-lg" style={{ color: "#f5f5f5" }}>
                LeadReply <span style={{ color: "#f97316" }}>AI</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(245,245,245,0.5)" }}>
              AI-powered missed call follow-up for HVAC and plumbing businesses. Convert missed calls into booked jobs — automatically.
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(245,245,245,0.4)" }}>
                <Phone size={14} style={{ color: "#f97316" }} />
                <span>1-800-LEADREPLY</span>
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(245,245,245,0.4)" }}>
                <Mail size={14} style={{ color: "#f97316" }} />
                <span>support@leadreplyai.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(245,245,245,0.4)" }}>
                <MapPin size={14} style={{ color: "#f97316" }} />
                <span>Austin, TX</span>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: "#f5f5f5" }}>Product</h4>
            <ul className="flex flex-col gap-3">
              {["Features", "Live Demo", "Dashboard", "Pricing", "Changelog"].map((item) => (
                <li key={item}>
                  <Link href={item === "Live Demo" ? "/simulator" : item === "Dashboard" ? "/dashboard" : item === "Pricing" ? "/pricing" : "#"}
                    className="text-sm hover:text-orange-400 transition-colors"
                    style={{ color: "rgba(245,245,245,0.5)" }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: "#f5f5f5" }}>Industries</h4>
            <ul className="flex flex-col gap-3">
              {["HVAC Companies", "Plumbing Businesses", "Electrical Contractors", "Roofing Companies", "General Contractors"].map((item) => (
                <li key={item}>
                  <span className="text-sm" style={{ color: "rgba(245,245,245,0.5)" }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: "#f5f5f5" }}>Company</h4>
            <ul className="flex flex-col gap-3">
              {["About Us", "Blog", "Case Studies", "Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm hover:text-orange-400 transition-colors"
                    style={{ color: "rgba(245,245,245,0.5)" }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-sm" style={{ color: "rgba(245,245,245,0.3)" }}>
            © 2025 LeadReply AI. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: "#22c55e" }} />
            <span className="text-sm" style={{ color: "rgba(245,245,245,0.3)" }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
