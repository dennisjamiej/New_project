"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#FFF5E4] border-b-2 border-[#0A0A0A]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display font-bold text-xl tracking-tight text-[#0A0A0A] hover:text-[#2563EB] transition-colors"
          >
            Dennis<span className="text-[#2563EB]">.</span>Jamie
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`font-display font-medium text-sm uppercase tracking-widest transition-colors ${
                  pathname === l.href
                    ? "text-[#2563EB]"
                    : "text-[#0A0A0A] hover:text-[#2563EB]"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="font-display font-bold text-sm uppercase tracking-widest bg-[#2563EB] text-white px-5 py-2.5 border-2 border-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              Let&apos;s Talk
            </Link>
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[#120228] flex flex-col items-center justify-center gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-display font-bold text-5xl text-white hover:text-[#FFF5E4] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="font-display font-bold text-2xl bg-[#FFF5E4] text-[#0A0A0A] px-8 py-4 border-2 border-white mt-4"
          >
            Let&apos;s Talk →
          </Link>
        </div>
      )}
    </>
  );
}
