"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#expertise", label: "Expertise" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/60 backdrop-blur-md border-b border-border/50">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-display font-bold text-xl tracking-tight text-primary"
          >
            Mehedi Touré
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center bg-surface border border-border rounded-full px-1.5 py-1.5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-5 py-2 text-[13px] font-medium text-muted hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="mailto:mehedi.toure@gmail.com"
              className="px-6 py-2.5 bg-primary text-white text-[13px] font-medium rounded-full hover:bg-black/80 transition-all shadow-sm"
            >
              Get in touch
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-primary p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-surface border-t border-border px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-muted hover:text-primary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:mehedi.toure@gmail.com"
              className="mt-2 inline-flex items-center justify-center px-6 py-2.5 bg-primary text-white text-[13px] font-medium rounded-full"
            >
              Get in touch
            </a>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-20" />
    </>
  );
}
