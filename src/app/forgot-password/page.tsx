"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/motion/GlassCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PageTransition } from "@/components/motion/PageTransition";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <PageTransition className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-wider">LUMINA</span>
        </Link>

        <GlassCard strong hover={false}>
          {sent ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-[#00FFA3]" />
              <h1 className="text-xl font-bold">Reset link simulated</h1>
              <p className="mt-2 text-xs text-muted-foreground">
                In local-first mode, no email is sent. Use any demo account on the
                sign-in page with password <code className="rounded bg-foreground/10 px-1">lumina123</code>.
              </p>
              <Link href="/login" className="mt-6 inline-block">
                <MagneticButton size="sm">Back to Sign In</MagneticButton>
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight">Reset password</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Enter your email to receive a password reset link.
              </p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-foreground/15 bg-foreground/5 px-4 py-2.5 text-sm outline-none focus:border-[#7C3AED]"
                  placeholder="you@lumina.app"
                />
                <MagneticButton type="submit" className="w-full">
                  Send Reset Link
                </MagneticButton>
              </form>
              <Link
                href="/login"
                className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Sign In
              </Link>
            </>
          )}
        </GlassCard>
      </div>
    </PageTransition>
  );
}
