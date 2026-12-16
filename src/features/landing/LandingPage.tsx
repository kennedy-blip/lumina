"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  Database,
  Download,
  Layers,
  Shield,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { GlassCard } from "@/components/motion/GlassCard";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { useApkDownload } from "@/components/shared/ApkDownloadButton";
import { CircularProgress } from "@/components/shared/CircularProgress";

export function LandingPage() {
  const { triggerDownload } = useApkDownload();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <header className="pt-safe mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white shadow-lg shadow-[#7C3AED]/30">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-wider">LUMINA</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          <Link
            href="/login"
            className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-block"
          >
            Sign In
          </Link>
          <Link href="/dashboard">
            <MagneticButton size="sm">Open Workspace</MagneticButton>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#00D4FF]"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Offline-First · PWA · Android APK Ready</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, type: "spring", stiffness: 260, damping: 24 }}
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Organize Everything.{" "}
              <span className="text-gradient">Achieve More.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, type: "spring", stiffness: 260, damping: 24 }}
              className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg"
            >
              A spatial, offline-first personal operating system uniting tasks,
              goals, rich notes, and an extensible AI workspace—crafted with
              60fps glassmorphic physics across web and Android.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, type: "spring", stiffness: 260, damping: 24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link href="/dashboard">
                <MagneticButton size="lg">
                  <span>Open Pro Workspace</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </Link>
              <MagneticButton
                variant="glass"
                size="lg"
                onClick={() => void triggerDownload()}
              >
                <Download className="h-4 w-4 text-[#00D4FF]" />
                <span>Download APK</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* 3D Floating Cards */}
          <div className="relative h-[380px] sm:h-[420px]">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-4 w-[78%] sm:w-[72%]"
            >
              <GlassCard strong className="shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#00D4FF]">
                    TODAY&apos;S FOCUS
                  </span>
                  <span className="rounded-full bg-[#00FFA3]/15 px-2 py-0.5 text-[10px] font-semibold text-[#00FFA3]">
                    Offline Synced
                  </span>
                </div>
                <p className="mt-2 text-base font-semibold">
                  Ship LUMINA v1.0 Release
                </p>
                <div className="mt-4 space-y-2">
                  {[
                    "Glassmorphic 60fps aurora canvas",
                    "IndexedDB offline CRUD queue",
                    "Capacitor Android APK pipeline",
                  ].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#7C3AED]/25 text-[#7C3AED]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 right-0 w-[68%] sm:w-[60%]"
            >
              <GlassCard strong className="flex items-center gap-4 shadow-2xl">
                <CircularProgress value={78} color="#00FFA3" size={72} />
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">
                    Q4 GOAL
                  </p>
                  <p className="text-sm font-bold">Deep Work Hours</p>
                  <p className="text-xs text-[#00FFA3]">31.2 / 40 hrs</p>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Engineered as a Real Product
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            One codebase powering Vercel web, installable PWA, and native Android.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Database,
              title: "Offline-First Dexie",
              desc: "Every task, goal, and note lives in IndexedDB with a queued sync layer.",
            },
            {
              icon: Bot,
              title: "AI Workspace",
              desc: "Provider-agnostic AI chat with conversation history and workspace context.",
            },
            {
              icon: Smartphone,
              title: "Android APK Ready",
              desc: "Capacitor 8 configuration with haptics, status bar, and splash screen.",
            },
            {
              icon: Layers,
              title: "60fps Glass UI",
              desc: "24px backdrop blur, 28px radius, spring physics, and adaptive lite mode.",
            },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <GlassCard key={f.title}>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED]/25 to-[#00D4FF]/20 text-[#00D4FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Simple, Transparent Plans
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Free",
              price: "$0",
              desc: "For individuals organizing daily focus.",
              features: ["Up to 3 projects", "Offline Tasks, Goals & Notes", "PWA & Android APK"],
            },
            {
              name: "Pro",
              price: "$12/mo",
              desc: "For power users & AI-assisted workflows.",
              highlight: true,
              features: ["Unlimited projects", "AI Workspace & History", "Priority sync queue"],
            },
            {
              name: "Enterprise",
              price: "$29/mo",
              desc: "For teams needing admin governance.",
              features: ["Admin Control Center", "User & role management", "Custom AI endpoint"],
            },
          ].map((plan) => (
            <GlassCard
              key={plan.name}
              strong={plan.highlight}
              className={plan.highlight ? "ring-1 ring-[#7C3AED]/60" : ""}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.highlight ? (
                  <span className="rounded-full bg-[#7C3AED]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#00D4FF]">
                    POPULAR
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-3xl font-bold">{plan.price}</p>
              <p className="mt-1 text-xs text-muted-foreground">{plan.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs">
                    <Check className="h-3.5 w-3.5 text-[#00FFA3]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href="/signup" className="block">
                  <MagneticButton
                    variant={plan.highlight ? "primary" : "glass"}
                    className="w-full"
                    size="sm"
                  >
                    Get Started
                  </MagneticButton>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-foreground/10 py-10 text-center text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row md:px-8">
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-[#7C3AED]" />
            <span>LUMINA · Offline-First Personal OS</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/login" className="hover:text-foreground">
              Demo Login
            </Link>
            <Link href="/dashboard" className="hover:text-foreground">
              Workspace
            </Link>
            <button
              onClick={() => void triggerDownload()}
              className="hover:text-foreground"
            >
              Android APK
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
