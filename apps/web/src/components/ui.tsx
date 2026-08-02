"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { User } from "lucide-react";

/*
  Lightweight presentational UI primitives used by the redesigned skin.
  These are intentionally presentation-only and keep no business logic.
  - Button
  - Card
  - Avatar
  - Input
  - Skeleton
  - EmptyState
  - Sidebar (structural)
  - Navbar (structural)
*/

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
};
export function Button({ className, variant = "primary", size = "md", children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants: Record<string, string> = {
    primary: "bg-cyan-500 text-black hover:bg-cyan-400 shadow-md",
    ghost: "bg-transparent text-slate-200 hover:bg-white/3",
    outline: "bg-transparent border border-white/10 text-slate-200 hover:bg-white/3",
  };

  const sizes: Record<string, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-md",
  };

  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx("rounded-2xl border border-white/8 bg-slate-900/60 p-4 shadow-lg backdrop-blur", className)}
    >
      {children}
    </motion.div>
  );
}

export function Avatar({ name, size = 40 }: { name?: string; size?: number }) {
  return (
    <div className="inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-cyan-500/30 to-sky-500/20" style={{ width: size, height: size }}>
      <User className="h-5 w-5 text-cyan-200" />
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={clsx(
        "w-full rounded-lg border border-white/8 bg-transparent px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30",
        props.className
      )}
    />
  );
}

export function Skeleton({ className = "h-4 w-full rounded-md bg-white/6" }: { className?: string }) {
  return <div className={clsx("animate-pulse", className)} />;
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/8 bg-slate-900/50 p-8 text-center">
      <div className="text-4xl text-cyan-300">◌</div>
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {description ? <p className="mt-2 text-sm text-slate-400">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Sidebar({ children, className }: { children: React.ReactNode; className?: string }) {
  return <aside className={clsx("hidden w-72 shrink-0 rounded-[32px] border border-white/10 bg-slate-950/70 p-4 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl lg:flex lg:flex-col", className)}>{children}</aside>;
}

export function Navbar({ children }: { children?: React.ReactNode }) {
  return (
    <header className="rounded-[28px] border border-white/6 bg-slate-950/50 px-4 py-3 shadow-[0_12px_40px_rgba(2,6,23,0.25)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-2">{children}</div>
    </header>
  );
}
