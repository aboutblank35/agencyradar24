"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function EmailSignup({ className = "" }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-center gap-3 text-sm text-emerald-400 ${className}`}
      >
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-400/10">
          <Check className="w-4 h-4" />
        </div>
        <span>Du bist auf der Liste. Wir melden uns.</span>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <div className="relative flex-1 max-w-sm">
        <Input
          type="email"
          placeholder="deine@agentur.de"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          required
          className="h-12 bg-white/[0.04] border-white/[0.08] placeholder:text-muted-foreground/60 focus:border-accent-blue/50 focus:ring-accent-blue/20 pr-4 font-mono text-sm"
        />
      </div>
      <Button
        type="submit"
        disabled={status === "loading"}
        className="h-12 px-6 bg-gradient-accent hover:opacity-90 transition-opacity text-white font-medium cursor-pointer"
      >
        {status === "loading" ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Early Access sichern
            <ArrowRight className="w-4 h-4 ml-2" />
          </>
        )}
      </Button>
      {status === "error" && (
        <p className="text-sm text-destructive sm:absolute sm:-bottom-6">
          Fehler beim Absenden. Bitte erneut versuchen.
        </p>
      )}
    </form>
  );
}
