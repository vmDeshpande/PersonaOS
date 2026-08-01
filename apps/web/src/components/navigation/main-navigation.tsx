import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/discover", label: "Discover" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/journal", label: "Journal" },
  { href: "/settings", label: "Settings" }
] as const;

export function MainNavigation() {
  return (
    <header className="border-b border-border">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link className="text-sm font-semibold" href="/">
          PersonaOS
        </Link>
        <div className="flex items-center gap-4">
          {navItems.map((item) => (
            <Link className="text-sm text-slate-600 hover:text-slate-950" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
