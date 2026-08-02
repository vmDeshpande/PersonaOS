import Link from "next/link";
import { Navbar } from "@/components/ui";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/discover", label: "Discover" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/journal", label: "Journal" },
  { href: "/settings", label: "Settings" }
] as const;

export function MainNavigation() {
  const pathname = usePathname();

  return (
    <Navbar>
      <div className="flex items-center gap-3">
        <Link className="text-sm font-semibold" href="/">
          PersonaOS
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className={`text-sm ${pathname === item.href ? "text-cyan-300" : "text-slate-300 hover:text-white"}`}>
            {item.label}
          </Link>
        ))}
      </div>
    </Navbar>
  );
}
