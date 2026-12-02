"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "@/lib/constants";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);

  const [email, setEmail] = useState("demo@lumina.app");
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password, remember);
      toast.success("Welcome back to LUMINA");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign in failed");
    }
  };

  return (
    <PageTransition className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white shadow-lg shadow-[#7C3AED]/30">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-wider">LUMINA</span>
        </Link>

        <GlassCard strong hover={false}>
          <h1 className="text-2xl font-bold tracking-tight">Sign in</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Access your offline-first personal workspace.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED]"
                placeholder="you@lumina.app"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium">Password</label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-[#00D4FF] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 pr-10 text-sm outline-none focus:border-[#7C3AED]"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-foreground/20"
              />
              Remember me on this device
            </label>

            <MagneticButton type="submit" disabled={loading} className="w-full">
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </form>

          <div className="mt-6 border-t border-foreground/10 pt-4">
            <p className="mb-2 text-[11px] font-medium text-muted-foreground">
              Quick Demo Accounts (password: {DEMO_PASSWORD})
            </p>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(DEMO_ACCOUNTS).map(([role, acc]) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(DEMO_PASSWORD);
                  }}
                  className="rounded-xl border border-foreground/10 bg-foreground/5 px-2 py-1.5 text-[11px] font-medium capitalize hover:bg-foreground/10"
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-medium text-[#00D4FF] hover:underline">
              Start Free
            </Link>
          </p>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
