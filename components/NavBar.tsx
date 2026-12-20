"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
];

const PORTFOLIO_URL = "https://shobith-lark.vercel.app";

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav className="mt-4 flex items-center justify-between gap-2 rounded-2xl glass-panel px-3 sm:px-6 py-3">
          <Link href="/" className="flex items-center gap-2 group min-w-0">
            <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform shrink-0">🔥</span>
            <span className="font-display tracking-wide text-xs sm:text-base font-semibold text-[#FFD9A8] uppercase truncate">
              Aura Inspector
            </span>
          </Link>

          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className="relative px-2 sm:px-4 py-2 rounded-lg">
                  <span
                    className={`font-display text-[10px] sm:text-sm uppercase tracking-wider transition-colors ${
                      active ? "text-flame" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-2 right-2 -bottom-0.5 h-[2px] bg-flame rounded-full glow-flame"
                    />
                  )}
                </Link>
              );
            })}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Shobith Lark's portfolio"
              className="ml-0.5 sm:ml-1 inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-flame/40 bg-flame/15 px-2 sm:px-3.5 py-1.5 font-display text-[10px] sm:text-xs uppercase tracking-wider text-ember hover:bg-flame/25 hover:text-white hover:border-flame/70 transition-colors"
            >
              <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
              Portfolio
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
