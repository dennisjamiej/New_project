import Link from "next/link";
import Marquee from "@/components/Marquee";

const services = [
  {
    num: "01",
    title: "Create Fast",
    color: "#FFF5E4",
    textColor: "#0A0A0A",
    tagline: "From idea to creation — quickly.",
    desc: "AI-assisted content, visuals, and storytelling workflows that move ideas from concept to creation quickly. I combine smart tools with creative direction to produce work that's fast without feeling rushed.",
    includes: [
      "AI-Assisted Content Creation",
      "Rapid Concept Development",
      "Social Media & Visual Content",
      "Creative Campaign Support",
      "Visual Storytelling",
      "Efficient Creative Workflows",
      "A killer cheesecake (on request)",
    ],
    best: "Startups, creators, brands moving fast",
  },
  {
    num: "02",
    title: "Build Communities",
    color: "#2563EB",
    textColor: "#FFF5E4",
    tagline: "Connect people, spaces, and ideas.",
    desc: "Designing and leading creative projects that connect people, spaces, and ideas.\n\nI help organizations, communities, and initiatives create environments people genuinely want to be part of — through strong concepts, creative engagement, shared ownership, and experiences that build lasting connection and culture.",
    includes: [
      "Community Project Development",
      "Creative Workshops & Co-Creation",
      "Youth & Community Engagement",
      "Participatory Design Processes",
      "Event & Experience Development",
      "Creative Facilitation & Collaboration",
    ],
    best: "Brands, cultural orgs, creator collectives",
  },
  {
    num: "03",
    title: "Shape Stories",
    color: "#00D4FF",
    textColor: "#120228",
    tagline: "Clarity, emotion, purpose.",
    desc: "Helping brands, organizations, and initiatives communicate with clarity, emotion, and purpose. I find the story worth telling and build the words, visuals, and structure to make it land.",
    includes: [
      "Brand narrative & positioning",
      "Manifesto & founding story",
      "Campaign copywriting",
      "Pitch deck storytelling",
      "Website copy",
      "Documentary & video storytelling",
    ],
    best: "Founders, studios, cultural initiatives",
  },
  {
    num: "04",
    title: "Creative Workflow Consulting",
    color: "#0D9488",
    textColor: "#FFF5E4",
    tagline: "Work smarter, create better.",
    desc: "Helping businesses and organizations build smarter content workflows through AI tools, campaign systems, automation, and practical creative processes.",
    includes: [
      "AI Tool Integration",
      "Content Creation Pipelines",
      "Social Media Campaign Systems",
      "AI-Assisted Marketing Workflows",
      "Creative Process Optimization",
      "Team Onboarding & AI Training",
    ],
    best: "Creative teams, agencies, freelancers, organisations",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    desc: "We start with a deep-dive call. I want to understand your community, your goals, and the thing that keeps you up at night.",
    color: "#FFF5E4",
  },
  {
    step: "02",
    title: "Strategy",
    desc: "I map out a clear plan — what we're building, why it works, and how we'll know when it's working.",
    color: "#2563EB",
  },
  {
    step: "03",
    title: "Build",
    desc: "We execute. Collaboratively, iteratively, with total transparency. You're never out of the loop.",
    color: "#00D4FF",
  },
  {
    step: "04",
    title: "Grow",
    desc: "We launch, measure, learn, and double down on what's working. Then we do it again.",
    color: "#0D9488",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* HEADER */}
      <section className="pt-32 pb-16 bg-[#120228] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 bg-[#2563EB] rounded-full blur-[120px] opacity-20" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-[#FFF5E4] rounded-full blur-[100px] opacity-10" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-6">
            Services
          </p>
          <h1 className="font-display font-bold text-[clamp(3.5rem,9vw,9rem)] leading-[0.9] text-white mb-8">
            What I<br />
            <span className="text-[#FFF5E4]">Do Best.</span>
          </h1>
          <p className="font-body text-lg text-white/60 max-w-xl leading-relaxed">
            Four things I do best.
          </p>
        </div>
      </section>

      <Marquee
        items={["Community", "Content", "Storytelling", "Events", "Strategy"]}
        bg="#2563EB"
        textColor="#FFF5E4"
        speed={20}
      />

      {/* SERVICES */}
      <section className="bg-[#FFF5E4] py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {services.map((s) => (
            <div
              key={s.num}
              className="border-2 border-[#0A0A0A] overflow-hidden group"
            >
              {/* Top stripe */}
              <div
                className="px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
                style={{ backgroundColor: s.color }}
              >
                <div className="md:col-span-2">
                  <span
                    className="font-display font-bold text-[5rem] leading-none opacity-10 block"
                    style={{ color: s.textColor }}
                  >
                    {s.num}
                  </span>
                  <h2
                    className="font-display font-bold text-[clamp(2rem,4vw,3.5rem)] leading-tight mt-2"
                    style={{ color: s.textColor }}
                  >
                    {s.title}
                  </h2>
                </div>
                <div className="flex items-end">
                  <p
                    className="font-display font-bold text-xl italic opacity-70"
                    style={{ color: s.textColor }}
                  >
                    &ldquo;{s.tagline}&rdquo;
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="bg-white px-10 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-6 whitespace-pre-line">{s.desc}</p>
                  <p className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/40 mb-2">
                    Best for
                  </p>
                  <p className="font-body text-sm text-[#0A0A0A]/70">{s.best}</p>
                </div>
                <div>
                  <p className="font-display font-bold text-xs uppercase tracking-widest text-[#0A0A0A]/40 mb-4">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-2">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 font-body text-sm text-[#0A0A0A]/70">
                        <span className="text-[#2563EB] font-bold mt-0.5 shrink-0">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#0A0A0A] py-24 border-y-2 border-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-4">
            How It Works
          </p>
          <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-none text-white mb-16">
            The Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10">
            {process.map((p) => (
              <div key={p.step} className="bg-[#0A0A0A] p-8">
                <span
                  className="font-display font-bold text-5xl leading-none block mb-6"
                  style={{ color: p.color }}
                >
                  {p.step}
                </span>
                <h3 className="font-display font-bold text-2xl text-white mb-4">{p.title}</h3>
                <p className="font-body text-sm text-white/50 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING NOTE */}
      <section className="bg-[#FFF5E4] border-y-2 border-[#0A0A0A] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-display font-bold text-2xl md:text-3xl text-[#0A0A0A] mb-4">
            Engagements are entirely custom.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
            <div className="border-2 border-[#0A0A0A] bg-white px-8 py-5">
              <p className="font-display font-bold text-3xl text-[#0A0A0A]">€500</p>
              <p className="font-body text-xs text-[#0A0A0A]/60 uppercase tracking-widest mt-1">One-time jobs</p>
            </div>
            <div className="border-2 border-[#0A0A0A] bg-[#0A0A0A] px-8 py-5">
              <p className="font-display font-bold text-3xl text-[#FFF5E4]">€1,000</p>
              <p className="font-body text-xs text-white/60 uppercase tracking-widest mt-1">Projects start at</p>
            </div>
          </div>
          <p className="font-body text-sm text-[#0A0A0A]/60 mb-8">
            No cookie-cutter packages — every scope is built around what you actually need.
          </p>
          <Link
            href="/contact"
            className="inline-block font-display font-bold text-sm uppercase tracking-widest bg-[#0A0A0A] text-[#FFF5E4] px-10 py-5 border-2 border-[#0A0A0A] shadow-[5px_5px_0px_#2563EB] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
          >
            Get a Custom Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
