import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agencyradar24.com"),
  title: "AgencyRadar24 — Wettbewerbsanalyse für Agenturen",
  description:
    "Automatisierte Wettbewerbsanalyse für Marketing-, PR- und Digital-Agenturen im DACH-Raum. Trackt Konkurrenz auf Social Media, Jobportalen, Awards und News.",
  openGraph: {
    title: "AgencyRadar24 — Wettbewerbsanalyse für Agenturen",
    description:
      "Wissen, was die Konkurrenz macht — bevor sie es verkündet. Wöchentliche KI-Reports für DACH-Agenturen.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
