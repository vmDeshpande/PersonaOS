"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Loader2, Lock, Mail, Sparkles, Zap } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";

const featureCards = [
  { title: "AI Roadmaps", description: "Map your growth into a sharp, actionable plan." },
  { title: "Curated Learning Resources", description: "Surface high-signal content that matches your pace." },
  { title: "Progress Tracking", description: "Keep momentum visible with guided milestones." },
  { title: "Personalized AI Mentor", description: "Get thoughtful coaching that feels tailored to you." },
];

export default function LoginPage() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(form.email.trim(), form.password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(135deg,_#020617_0%,_#030712_100%)] px-3 py-3 text-slate-100 sm:px-6 lg:px-8 lg:py-6">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-7xl flex-col overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/60 shadow-[0_30px_110px_rgba(2,6,23,0.35)] backdrop-blur-2xl lg:flex-row">
        <section className="relative flex-1 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900/85 to-slate-950 p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.28),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(14,116,144,0.2),_transparent_25%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">
                <Sparkles className="h-4 w-4" />
                PersonaOS
              </div>
              <h1 className="mt-6 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Build momentum with a calm, intelligent growth system.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-[15px]">
                Turn fresh ambitions into a tailored roadmap, curated resources, and steady progress with an AI mentor that stays by your side.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {featureCards.map((feature) => (
                <div key={feature.title} className="rounded-[24px] border border-white/10 bg-slate-950/60 p-4 shadow-[0_12px_35px_rgba(2,6,23,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-200">
                    <Brain className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-sm font-semibold text-white">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex w-full max-w-xl items-center justify-center bg-slate-950/70 px-4 py-8 sm:px-8 lg:w-[460px] lg:px-8 lg:py-10">
          <div className="w-full rounded-[30px] border border-white/10 bg-slate-900/80 p-6 shadow-[0_26px_90px_rgba(2,6,23,0.32)] backdrop-blur-xl sm:p-8">
            <div className="flex items-center gap-2 text-cyan-300">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Welcome back</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-white">Sign in to PersonaOS</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Continue your guided journey with a secure workspace.</p>

            {error ? (
              <div className="mt-5 rounded-[18px] border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            ) : null}

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Email</span>
                <div className="flex items-center rounded-[18px] border border-white/10 bg-slate-950/70 px-4 py-3 transition-all duration-200 focus-within:border-cyan-400/40 focus-within:ring-2 focus-within:ring-cyan-500/20">
                  <Mail className="mr-3 h-4 w-4 text-slate-500" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    placeholder="you@example.com"
                    required
                    className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Password</span>
                <div className="flex items-center rounded-[18px] border border-white/10 bg-slate-950/70 px-4 py-3 transition-all duration-200 focus-within:border-cyan-400/40 focus-within:ring-2 focus-within:ring-cyan-500/20">
                  <Lock className="mr-3 h-4 w-4 text-slate-500" />
                  <input
                    type="password"
                    value={form.password}
                    onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                    placeholder="••••••••"
                    required
                    className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-cyan-500 to-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-400">
              New here?{" "}
              <Link href="/register" className="font-medium text-cyan-300 transition hover:text-cyan-200">
                Create an account
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
