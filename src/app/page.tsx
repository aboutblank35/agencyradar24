"use client";

import { motion } from "framer-motion";
import {
  Radar,
  BrainCircuit,
  MapPin,
  Newspaper,
  Briefcase,
  Trophy,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { RadarAnimation } from "@/components/radar-animation";
import { EmailSignup } from "@/components/email-signup";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
    },
  }),
};

const features = [
  {
    icon: Share2,
    title: "Multi-Source-Tracking",
    description:
      "Social Media, Jobportale, Award-Verzeichnisse, Branchennews — alles in einem Feed. Keine blinden Flecken mehr.",
    details: [
      { icon: Newspaper, label: "News & PR" },
      { icon: Briefcase, label: "Jobs & Hiring" },
      { icon: Trophy, label: "Awards & Pitches" },
      { icon: Share2, label: "Social Media" },
    ],
  },
  {
    icon: BrainCircuit,
    title: "KI-generierter Wochenreport",
    description:
      "Jeden Montag in deinem Postfach: Was hat sich bei der Konkurrenz getan? Zusammengefasst, priorisiert, mit konkreten Handlungsempfehlungen.",
    details: null,
  },
  {
    icon: MapPin,
    title: "Fokus auf DACH-Agenturen",
    description:
      "Gebaut für den deutschsprachigen Agenturmarkt. Versteht die Branche, kennt die Quellen, spricht deine Sprache.",
    details: null,
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center">
              <Radar className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight">
              AgencyRadar<span className="text-muted-foreground">24</span>
            </span>
          </Link>
          <Badge
            variant="outline"
            className="border-accent-blue/30 text-accent-blue bg-accent-blue/[0.06] text-xs font-mono"
          >
            Private Beta
          </Badge>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full opacity-[0.07]"
            style={{
              background:
                "radial-gradient(ellipse, oklch(0.623 0.214 259.815), transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.623 0.214 259.815 / 20%), transparent)",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0}
              >
                <Badge
                  variant="outline"
                  className="mb-8 border-accent-violet/30 text-accent-violet bg-accent-violet/[0.06] text-xs font-mono px-3 py-1"
                >
                  Early Access — Jetzt Platz sichern
                </Badge>
              </motion.div>

              <motion.h1
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-6"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={1}
              >
                Wissen, was die Konkurrenz macht
                <br />
                <span className="text-gradient">
                  — bevor sie es verkündet.
                </span>
              </motion.h1>

              <motion.p
                className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={2}
              >
                AgencyRadar24 trackt deine Wettbewerber automatisch auf Social
                Media, Jobportalen, Awards und in den News — und liefert dir
                jeden Montag einen KI-generierten Report.
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={3}
              >
                <EmailSignup />
              </motion.div>

              <motion.p
                className="mt-4 text-xs text-muted-foreground/60"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={4}
              >
                Kostenlos in der Beta. Kein Spam. Jederzeit abmeldbar.
              </motion.p>
            </div>

            <motion.div
              className="hidden lg:flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <RadarAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-32 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Dein Informationsvorsprung,{" "}
              <span className="text-gradient">automatisiert.</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Kein manuelles Stalking mehr. AgencyRadar24 überwacht die
              relevanten Quellen und destilliert die Insights für dich.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                {/* Glow effect on hover */}
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-b from-accent-blue/[0.08] to-transparent" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center mb-6 glow">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold mb-3 tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-[0.95rem]">
                    {feature.description}
                  </p>

                  {feature.details && (
                    <div className="mt-6 grid grid-cols-2 gap-2">
                      {feature.details.map((detail) => (
                        <div
                          key={detail.label}
                          className="flex items-center gap-2 text-sm text-muted-foreground/80 py-1.5 px-3 rounded-lg bg-white/[0.03] border border-white/[0.04]"
                        >
                          <detail.icon className="w-3.5 h-3.5 text-accent-blue" />
                          {detail.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative py-32 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              So einfach geht&apos;s
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              In drei Schritten zum Wettbewerbsvorteil.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Wettbewerber definieren",
                description:
                  "Nenne uns die Agenturen, die du im Blick behalten willst. Wir richten das Tracking ein.",
              },
              {
                step: "02",
                title: "Wir scannen automatisch",
                description:
                  "Unsere KI durchsucht Social Media, Jobportale, Awards und News — rund um die Uhr.",
              },
              {
                step: "03",
                title: "Montags-Report erhalten",
                description:
                  "Jeden Montag bekommst du eine kompakte Analyse mit den wichtigsten Veränderungen und Trends.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="relative flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <span className="font-mono text-5xl font-bold text-gradient opacity-40 mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-[0.95rem] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 border-t border-white/[0.06]">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-[0.05]"
            style={{
              background:
                "radial-gradient(ellipse, oklch(0.541 0.281 293.009), transparent 70%)",
            }}
          />
        </div>

        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Bereit, den Überblick{" "}
              <span className="text-gradient">zu behalten?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Sichere dir jetzt deinen Platz in der Private Beta — kostenlos und
              unverbindlich.
            </p>

            <EmailSignup className="justify-center" />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-gradient-accent flex items-center justify-center">
              <Radar className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AgencyRadar24
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/impressum"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Impressum
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
