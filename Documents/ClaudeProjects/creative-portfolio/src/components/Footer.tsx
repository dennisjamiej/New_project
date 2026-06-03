import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#120228] text-white border-t-4 border-[#2563EB]">
      {/* Top strip */}
      <div className="overflow-hidden border-b-2 border-[#2563EB]/30 py-6">
        <div className="flex gap-12 animate-marquee whitespace-nowrap" style={{ width: "max-content" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="font-display font-bold text-2xl text-[#FFF5E4]/60 uppercase tracking-widest">
              Community Builder ✦ Content Maker ✦ Culture Catalyst ✦ Creative Director ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-display font-bold text-5xl text-white leading-none mb-4">
              Dennis<span className="text-[#2563EB]">.</span>
            </p>
            <p className="text-white/60 font-body text-sm leading-relaxed max-w-xs">
              Building vibrant communities, bold content, and unexpected creative moments — one project at a time.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-display font-bold text-xs uppercase tracking-widest text-[#2563EB] mb-6">Navigate</p>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/work", label: "Work" },
                { href: "/services", label: "Services" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-display font-medium text-white/70 hover:text-[#FFF5E4] transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display font-bold text-xs uppercase tracking-widest text-[#2563EB] mb-6">Get In Touch</p>
            <a
              href="mailto:hello@dennisjamie.co"
              className="font-display font-bold text-xl text-white hover:text-[#FFF5E4] transition-colors block mb-4"
            >
              hello@dennisjamie.co
            </a>
            <p className="text-white/60 text-sm mb-6">Based in Eindhoven, NL<br />Available worldwide</p>
            <div className="flex gap-3">
              {["IG", "TW", "LI", "TK"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-display font-bold text-xs w-9 h-9 border-2 border-white/30 flex items-center justify-center text-white/70 hover:border-[#FFF5E4] hover:text-[#FFF5E4] transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs font-body">
            © 2026 Dennis Jamie. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-body">
            Made with obsession & too much coffee
          </p>
        </div>
      </div>
    </footer>
  );
}
