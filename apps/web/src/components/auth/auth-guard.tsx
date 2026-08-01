"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";

const publicRoutes = new Set(["/login", "/register"]);
const protectedRoutes = new Set(["/onboarding"]);

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return;
    }

    const isPublicRoute = publicRoutes.has(pathname);
    const isProtectedRoute = protectedRoutes.has(pathname);

    if (isProtectedRoute && !user) {
      router.replace("/login");
      return;
    }

    if (isPublicRoute && user) {
      router.replace("/onboarding");
    }
  }, [loading, pathname, router, user]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(135deg,_#020617_0%,_#030712_100%)] text-slate-100">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 px-8 py-6 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-400/40 border-t-cyan-300" />
            <span className="text-sm text-slate-300">Checking session…</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
