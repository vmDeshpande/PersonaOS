"use client";

import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Sidebar, Navbar, Button, Avatar, Card } from "@/components/ui";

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
      className={`group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
        active ? "bg-gradient-to-br from-cyan-600/20 to-sky-500/10 text-cyan-200 shadow" : "text-slate-300 hover:bg-white/3"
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
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.08),_transparent_24%),linear-gradient(180deg,_#06070a_0%,_#03050a_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-3 py-4 sm:px-6 lg:flex-row lg:px-6 lg:py-6">
        <Sidebar>
          <div className="flex items-center gap-3 rounded-[18px] p-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-600/20 to-sky-500/12 text-cyan-300">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">PersonaOS</p>
              <p className="text-xs text-slate-400">Learning OS</p>
            </div>
          </div>

          <nav className="mt-6 flex-1 space-y-2">
            {navigationItems.map((item) => (
              <NavLink key={item.href} href={item.href} label={item.label} icon={item.icon} active={pathname === item.href} />
            ))}
          </nav>

          <Card className="mt-auto">
            <div className="flex items-center gap-3">
              <Avatar name={user?.name} />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{user?.name ?? "Guest"}</p>
                <p className="text-xs text-slate-400">{user?.email ?? ""}</p>
              </div>
            </div>
            <div className="mt-4">
              <Button className="w-full" variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </Card>
        </Sidebar>

        <div className="flex min-h-screen flex-1 flex-col lg:ml-6">
          <Navbar>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm font-semibold">
                PersonaOS
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-4">
                {navigationItems.slice(0, 4).map((n) => (
                  <Link key={n.href} href={n.href} className={`text-sm ${pathname === n.href ? "text-cyan-300" : "text-slate-300 hover:text-white"}`}>
                    {n.label}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-sm text-slate-400">{user?.name}</div>
                <Avatar name={user?.name} />
                <button className="ml-2 lg:hidden rounded-2xl p-2 text-slate-200" onClick={() => setMobileOpen((v) => !v)}>
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </Navbar>

          {mobileOpen ? (
            <div className="lg:hidden mt-4 space-y-2">
              {navigationItems.map((item) => (
                <NavLink key={item.href} href={item.href} label={item.label} icon={item.icon} active={pathname === item.href} onNavigate={() => setMobileOpen(false)} />
              ))}
            </div>
          ) : null}

          <main className="flex-1 py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
