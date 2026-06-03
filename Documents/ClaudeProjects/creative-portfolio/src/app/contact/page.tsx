"use client";

import { useState } from "react";
import Marquee from "@/components/Marquee";

const projectTypes = [
  "Create Fast",
  "Build Communities",
  "Shape Stories",
  "Creative Workflow Consulting",
  "Something Else",
];

const budgets = ["€500 (one-time)", "€1,000–€2,500", "€2,500–€5K", "€5K+", "Let's talk"];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [sent, setSent] = useState(false);

  const toggleProject = (type: string) => {
    setSelected((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* HEADER */}
      <section className="pt-32 pb-0 bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#2563EB] rounded-full blur-[150px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-[#FFF5E4] rounded-full blur-[120px] opacity-15 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative pb-0">
          <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-6">
            Contact
          </p>
          <h1 className="font-display font-bold text-[clamp(3.5rem,10vw,10rem)] leading-[0.85] text-white">
            Let&apos;s<br />
            <span className="text-[#2563EB]">Make</span><br />
            <span className="text-outline-pink">Something.</span>
          </h1>
          <p className="font-body text-lg text-white/60 max-w-md leading-relaxed mt-8 pb-16">
            Got a project in mind? An idea half-baked? A community that needs love? Tell me about it — I read every message personally.
          </p>
        </div>
      </section>

      <Marquee
        items={["Let's build", "Let's create", "Let's connect", "Let's go"]}
        bg="#2563EB"
        textColor="#FFF5E4"
        speed={18}
      />

      {/* FORM + INFO */}
      <section className="bg-[#FFF5E4] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* FORM */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="border-2 border-[#0A0A0A] bg-[#0D9488] p-16 text-center">
                  <p className="font-display font-bold text-7xl mb-4">🎉</p>
                  <h2 className="font-display font-bold text-4xl text-[#0A0A0A] mb-4">
                    Message sent!
                  </h2>
                  <p className="font-body text-base text-[#0A0A0A]/70">
                    I&apos;ll be in touch within 24 hours. Good things are coming.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/50 block mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="First &amp; last"
                        className="w-full font-body bg-white border-2 border-[#0A0A0A] px-5 py-4 text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 focus:outline-none focus:border-[#2563EB] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/50 block mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full font-body bg-white border-2 border-[#0A0A0A] px-5 py-4 text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 focus:outline-none focus:border-[#2563EB] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project type chips */}
                  <div>
                    <label className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/50 block mb-4">
                      What do you need? (pick all that apply)
                    </label>
                    <div className="flex gap-3 flex-wrap">
                      {projectTypes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleProject(t)}
                          className={`font-display font-bold text-xs uppercase tracking-widest px-5 py-3 border-2 border-[#0A0A0A] transition-all ${
                            selected.includes(t)
                              ? "bg-[#2563EB] text-white border-[#2563EB] shadow-[3px_3px_0px_#0A0A0A]"
                              : "bg-white text-[#0A0A0A] hover:bg-[#FFF5E4]"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/50 block mb-4">
                      Budget Range
                    </label>
                    <div className="flex gap-3 flex-wrap">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`font-display font-bold text-xs uppercase tracking-widest px-5 py-3 border-2 border-[#0A0A0A] transition-all ${
                            budget === b
                              ? "bg-[#120228] text-[#FFF5E4] border-[#120228] shadow-[3px_3px_0px_#0A0A0A]"
                              : "bg-white text-[#0A0A0A] hover:bg-[#FFF5E4]"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/50 block mb-2">
                      Tell me about your project *
                    </label>
                    <textarea
                      required
                      rows={6}
                      placeholder="What are you building? What's the vision? What's the problem you're solving?"
                      className="w-full font-body bg-white border-2 border-[#0A0A0A] px-5 py-4 text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 focus:outline-none focus:border-[#2563EB] transition-colors resize-none"
                    />
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/50 block mb-2">
                      Timeline
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Need to kick off by August, event is in November..."
                      className="w-full font-body bg-white border-2 border-[#0A0A0A] px-5 py-4 text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 focus:outline-none focus:border-[#2563EB] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full font-display font-bold text-base uppercase tracking-widest bg-[#2563EB] text-white py-5 border-2 border-[#0A0A0A] shadow-[5px_5px_0px_#0A0A0A] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
                  >
                    Send It →
                  </button>
                </form>
              )}
            </div>

            {/* INFO SIDEBAR */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick info */}
              <div className="bg-[#120228] border-2 border-[#0A0A0A] p-8">
                <p className="font-display font-bold text-xs uppercase tracking-widest text-[#2563EB] mb-6">
                  The Quick Bits
                </p>
                <div className="space-y-6">
                  <div>
                    <p className="font-display font-bold text-xs uppercase tracking-widest text-white/40 mb-1">Email</p>
                    <a href="mailto:hello@dennisjamie.co" className="font-display font-bold text-lg text-white hover:text-[#FFF5E4] transition-colors">
                      hello@dennisjamie.co
                    </a>
                  </div>
                  <div>
                    <p className="font-display font-bold text-xs uppercase tracking-widest text-white/40 mb-1">Based In</p>
                    <p className="font-display font-bold text-lg text-white">Eindhoven, NL</p>
                    <p className="font-body text-sm text-white/50">Available globally</p>
                  </div>
                  <div>
                    <p className="font-display font-bold text-xs uppercase tracking-widest text-white/40 mb-1">Response Time</p>
                    <p className="font-display font-bold text-lg text-white">Within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Availability badge */}
              <div className="bg-[#0D9488] border-2 border-[#0A0A0A] p-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-3 h-3 bg-[#0A0A0A] rounded-full animate-pulse" />
                  <p className="font-display font-bold text-sm uppercase tracking-widest text-[#0A0A0A]">
                    Currently Available
                  </p>
                </div>
                <p className="font-body text-sm text-[#0A0A0A]/70">
                  Taking on new projects starting July 2026. Limited spots — reach out early.
                </p>
              </div>

              {/* What to expect */}
              <div className="border-2 border-[#0A0A0A] bg-white p-8">
                <p className="font-display font-bold text-xs uppercase tracking-widest text-[#2563EB] mb-6">
                  What Happens Next
                </p>
                <ol className="space-y-4">
                  {[
                    "I read your message and do a bit of research",
                    "I reply within 24h with thoughts, questions, or a meeting link",
                    "We hop on a 30-min discovery call",
                    "I send a custom scope + quote",
                    "We make something great",
                  ].map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="font-display font-bold text-[#2563EB] shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="font-body text-sm text-[#0A0A0A]/70 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
