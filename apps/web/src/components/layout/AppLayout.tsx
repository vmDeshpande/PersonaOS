"use client";

import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";

const navigationItems = [
  { href: "/dashboard", label: "Dashboard", icon: "▣" },
  { href: "/onboarding", label: "Onboarding", icon: "◌" },
  { href: "/roadmap", label: "Roadmap", icon: "⛭" },
  { href: "/discover", label: "Resources", icon: "✦" },
  { href: "/journal", label: "Reflections", icon: "✍" },
  { href: "/profile", label: "Profile", icon: "◎" },
  { href: "/settings", label: "Settings", icon: "⚙" },
] as const;

function NavLink({ href, label, icon, active, onNavigate }: { href: string; label: string; icon: string; active: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
        active
          ? "border-cyan-400/20 bg-cyan-500/10 text-cyan-200 shadow-[0_10px_35px_rgba(56,189,248,0.15)]"
          : "border-transparent bg-transparent text-slate-300 hover:border-white/10 hover:bg-slate-900/70 hover:text-white"
      }`}
    >
      <span className="text-base">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(135deg,_#020617_0%,_#030712_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-3 py-3 sm:px-6 lg:flex-row lg:px-6 lg:py-6">
        <aside className="hidden w-72 shrink-0 rounded-[32px] border border-white/10 bg-slate-950/70 p-4 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl lg:flex lg:flex-col">
          <div className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-slate-900/70 p-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-cyan-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">PersonaOS</p>
              <p className="text-xs text-slate-400">Learning OS</p>
            </div>
          </div>

          <nav className="mt-6 space-y-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                icon={item.icon}
                active={pathname === item.href}
              />
            ))}
          </nav>

          <div className="mt-auto rounded-[24px] border border-white/10 bg-slate-900/70 p-4">
            <p className="text-sm text-slate-400">Signed in as</p>
            <p className="mt-1 font-medium text-white">{user?.name ?? "Guest"}</p>
            <p className="text-sm text-slate-500">{user?.email ?? ""}</p>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-4 inline-flex w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-400/20 hover:text-white"
            >
              Logout
            </button>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col lg:ml-4">
          <header className="rounded-[28px] border border-white/10 bg-slate-950/70 px-4 py-3 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl lg:hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-cyan-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">PersonaOS</p>
                  <p className="text-xs text-slate-400">Learning OS</p>
                </div>
              </div>
              <button type="button" onClick={() => setMobileOpen((open) => !open)} className="rounded-2xl border border-white/10 bg-slate-900/70 p-2 text-slate-200">
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

            {mobileOpen ? (
              <div className="mt-4 space-y-2 rounded-[24px] border border-white/10 bg-slate-900/70 p-3">
                {navigationItems.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    icon={item.icon}
                    active={pathname === item.href}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ))}
                <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/80 px-3.5 py-3 text-left text-sm font-medium text-slate-300">
                  Logout
                </button>
              </div>
            ) : null}
          </header>

          <main className="flex-1 py-4 lg:py-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
