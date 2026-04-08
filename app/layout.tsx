import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadReply AI — Never Miss Another Lead",
  description: "AI-powered missed call follow-up for HVAC and plumbing businesses. Convert missed calls into booked jobs automatically.",
  keywords: "HVAC leads, plumbing leads, missed call follow up, AI SMS, lead recovery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col" style={{ background: '#09090f', color: '#f5f5f5' }}>
        {children}
      </body>
    </html>
  );
}
