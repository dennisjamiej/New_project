import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";

const chapters = [
  {
    num: 7,
    title: "The Beginning — Panama",
    body: `We rolled out of Panama City with overloaded bicycles and no real idea what long-distance bikepacking actually felt like.

Every hill seemed impossible. Every road felt endless. But little by little, we adapted to the rhythm of life on the road.

Instead of flying over countries, we experienced every kilometer physically — the heat, the smells, the conversations, the rain, the chaos.

And every evening we searched for a place to sleep.`,
    notes: ["Sometimes that was a beach.", "Sometimes a jungle.", "Sometimes a random field."],
  },
  {
    num: 6,
    title: "Costa Rica — Rivers, Heat & Crocodiles",
    body: `Costa Rica was beautiful and brutal at the same time.

We crossed roads that turned into rivers — and rivers we later discovered were apparently full of crocodiles.

At one point, after taking a boat from Puntarenas, we accidentally entered a national park and met an incredible one-legged chef known locally as "Brad Pitt," who invited us to stay while monkeys climbed through the trees around us.

Another day, halfway through a brutal ride, Dennis realized his money pouch was gone. Passport. Credit card. Cash.

He cycled 40 kilometers back through the heat hoping it was still there.`,
    notes: ["Sometimes the road gives.", "Sometimes it takes."],
  },
  {
    num: 5,
    title: "Nicaragua — Volcanoes & Recovery",
    body: `By the time we reached Nicaragua, the journey had started wearing us down physically.

Dennis got sick first and spent days bedridden near Ometepe Island. Shortly after, Gabi developed severe pain from a wisdom tooth infection, forcing an emergency detour to Managua in search of a surgeon.

But in the middle of all the chaos, we still found moments of peace.

We spent a week recovering on Ometepe Island — repairing bicycles, celebrating birthdays, swimming in volcanic lakes, and mentally preparing for the road ahead.`,
    notes: [],
  },
  {
    num: null,
    title: "El Salvador — Unexpected Hospitality",
    body: `El Salvador surprised us the most.

We arrived by what might have been the wettest boat ride imaginable and were immediately welcomed by incredible warmth, food, and hospitality.

A local friend named Renato showed us around and shared how much the country had changed in recent years. We explored local culture, ate endless Pupusa, and discovered that roadside motels built for very different clientele also happened to be surprisingly perfect bikepacking accommodation.

Which honestly worked perfectly for us.`,
    notes: [],
  },
  {
    num: 5,
    title: "Guatemala — The Final Climb",
    body: `Toward the end of the journey, we thought we were close.

Instead, the mountains began.

For days, we pushed our bicycles uphill through steep roads and thin mountain air, barely moving forward. Physical exhaustion slowly became mental exhaustion.

Then suddenly — hidden high in the mountains — we found a surreal sulfur lake where we camped, bathed, and recovered under the stars.

Eventually we descended again… only to discover another massive climb waiting for us.

At one point we finally accepted defeat and loaded the bikes into a truck.`,
    notes: ["And then finally:", "Guatemala City.", "The finish line."],
  },
];

const skills = [
  "Content Creation",
  "Video Series Storytelling",
  "Creative Campaigns",
  "Community Projects",
  "Cultural & Youth Work",
  "Social Media Concepts",
  "Creative Direction",
  "Experience Design",
];

export default function TrailTribePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[80vh] flex flex-col justify-end bg-[#0A0A0A] overflow-hidden pt-24">
        <div className="absolute inset-0">
          <Image
            src="/images/trail-tribe.png"
            alt="Trail Tribe — Panama to Guatemala by Bicycle"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-16 w-full">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-display font-bold text-xs uppercase tracking-widest text-white/40 hover:text-[#2563EB] transition-colors mb-10"
          >
            ← Back to Work
          </Link>

          <p className="font-display font-bold text-xs uppercase tracking-[0.3em] text-[#FFF5E4] mb-4">
            Self-initiated · 2024 · Video Series
          </p>
          <h1 className="font-display font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-white mb-4">
            Trail Tribe
          </h1>
          <p className="font-display font-bold text-[clamp(1.2rem,3vw,2.2rem)] text-white/60 mb-8">
            Panama to Guatemala by Bicycle
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            {["Video", "Video Series", "Travel", "Bikepacking"].map((t) => (
              <span key={t} className="font-display font-bold text-[10px] uppercase tracking-widest border border-white/20 text-white/60 px-3 py-1">
                {t}
              </span>
            ))}
            <span className="font-display font-bold text-sm text-[#2563EB] ml-2">1,500 km · Self-funded</span>
          </div>
          <div className="flex gap-4 mt-6">
            <a
              href="https://www.instagram.com/trailtribe.adventures/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-xs uppercase tracking-widest bg-white/10 border border-white/20 text-white px-5 py-3 hover:bg-[#2563EB] hover:border-[#2563EB] transition-all duration-300 flex items-center gap-2"
            >
              ↗ Instagram
            </a>
            <a
              href="https://www.youtube.com/@TrailTribe-c2j"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-xs uppercase tracking-widest bg-white/10 border border-white/20 text-white px-5 py-3 hover:bg-[#FFF5E4] hover:border-[#FFF5E4] hover:text-[#0A0A0A] transition-all duration-300 flex items-center gap-2"
            >
              ↗ YouTube
            </a>
          </div>
        </div>
      </section>

      <Marquee
        items={["Panama", "Costa Rica", "Nicaragua", "El Salvador", "Guatemala", "1,500 km"]}
        bg="#0A0A0A"
        textColor="#FFF5E4"
        speed={28}
      />

      {/* INTRO */}
      <article className="bg-[#FFF5E4] py-24">
        <div className="max-w-3xl mx-auto px-6">

          {/* Opening */}
          <div className="flex items-start gap-6 mb-16">
            <div className="shrink-0 text-center">
              <p className="font-display font-bold text-[5rem] leading-none text-[#2563EB]/20">6</p>
              <p className="font-body text-[9px] uppercase tracking-widest text-[#0A0A0A]/30">episodes</p>
            </div>
            <p className="font-display font-bold text-2xl md:text-3xl text-[#0A0A0A] leading-snug border-l-4 border-[#2563EB] pl-6">
              One budget camera. Two bicycles. 1,500 kilometers across Central America.
            </p>
          </div>

          <div className="space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-12">
            <p>What started as a random meeting at a festival slowly turned into one of the most intense creative projects of our lives.</p>
            <p>A few months after meeting each other, we loaded two bicycles with camping gear, a cheap camera, and just enough confidence to believe cycling from Panama to Guatemala was somehow a good idea.</p>
            <p className="font-display font-bold text-xl text-[#0A0A0A] italic">It wasn&apos;t always.</p>
            <p>Trail Tribe became a raw documentary project about crossing Central America by bicycle — through jungles, mountains, beaches, border crossings, volcano islands, tropical storms, sickness, mechanical failures, and complete exhaustion.</p>
          </div>

          <blockquote className="my-16 py-10 border-y-2 border-[#0A0A0A] text-center">
            <p className="font-display font-bold text-3xl md:text-4xl text-[#0A0A0A] leading-tight">
              But more than anything, it became a story about people.
            </p>
          </blockquote>

          {/* Why This Project Matters */}
          <div className="mb-16">
            <h2 className="font-display font-bold text-3xl text-[#0A0A0A] mb-8">Why This Project Matters</h2>
            <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-8">
              Trail Tribe captures almost everything that defines the way I work creatively today:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
              {[
                "Storytelling through real human experiences",
                "Building connection through authenticity",
                "Creating content with limited resources",
                "Adapting fast in unpredictable environments",
                "Turning chaos into compelling narratives",
                "Community-driven travel and cultural exchange",
                "Independent production from concept to final edit",
              ].map((s) => (
                <div key={s} className="flex items-start gap-3 bg-white border-2 border-[#0A0A0A] px-4 py-3">
                  <span className="text-[#2563EB] font-bold shrink-0 mt-0.5">✦</span>
                  <span className="font-body text-sm text-[#0A0A0A]">{s}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#120228] border-2 border-[#0A0A0A] p-8 shadow-[6px_6px_0px_#2563EB]">
              <p className="font-display font-bold text-xs uppercase tracking-widest text-[#2563EB] mb-6">The Setup</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "No crew", icon: "✗" },
                  { label: "No sponsors", icon: "✗" },
                  { label: "No production budget", icon: "✗" },
                ].map((i) => (
                  <div key={i.label}>
                    <p className="font-display font-bold text-3xl text-[#FFF5E4] mb-2">{i.icon}</p>
                    <p className="font-body text-xs text-white/60 uppercase tracking-widest">{i.label}</p>
                  </div>
                ))}
              </div>
              <p className="font-body text-sm text-white/50 text-center mt-8 leading-relaxed">
                Just curiosity, creativity, and the willingness to figure things out along the way.
              </p>
            </div>
          </div>

          {/* Hero image */}
          <div className="my-16 border-2 border-[#0A0A0A] overflow-hidden shadow-[8px_8px_0px_#0A0A0A]">
            <Image
              src="/images/trail-tribe-yt.png"
              alt="Trail Tribe on the road"
              width={1200}
              height={700}
              className="w-full object-cover"
            />
          </div>

          {/* Chapters */}
          <div className="space-y-20">
            {chapters.map((c) => (
              <div key={c.title} className="border-t-2 border-[#0A0A0A] pt-10">
                <div className="flex items-start gap-6 mb-6">
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-[#0A0A0A] leading-tight pt-2">
                    {c.title}
                  </h2>
                </div>
                <div className="space-y-4 font-body text-base text-[#0A0A0A]/70 leading-relaxed whitespace-pre-line">
                  <p>{c.body}</p>
                </div>
                {c.notes.length > 0 && (
                  <div className="mt-8 border-l-4 border-[#FFF5E4] pl-6 space-y-1">
                    {c.notes.map((n) => (
                      <p key={n} className="font-display font-bold text-lg text-[#0A0A0A] italic">{n}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* What Trail Tribe Represents */}
          <div className="mt-24 border-t-2 border-[#0A0A0A] pt-16">
            <h2 className="font-display font-bold text-3xl text-[#0A0A0A] mb-8">What Trail Tribe Represents</h2>
            <div className="space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-12">
              <div className="grid grid-cols-1 gap-4">
                {[
                  { title: "Human stories over polished marketing.", body: "Real experiences that people genuinely connect with." },
                  { title: "Creative production with minimal resources.", body: "Knowing how to create compelling content without needing massive budgets." },
                  { title: "Community and cultural storytelling.", body: "Finding connection across languages, cultures, and places." },
                  { title: "Adaptability and experimentation.", body: "Improvising constantly while still building a coherent story." },
                ].map((item) => (
                  <div key={item.title} className="bg-white border-2 border-[#0A0A0A] p-6">
                    <p className="font-display font-bold text-lg text-[#0A0A0A] mb-1">{item.title}</p>
                    <p className="font-body text-sm text-[#0A0A0A]/60">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-8">
              Today, that same approach influences my freelance work across:
            </p>
            <div className="flex flex-wrap gap-3 mb-12">
              {skills.map((s) => (
                <span key={s} className="font-display font-bold text-xs uppercase tracking-widest bg-[#120228] text-[#FFF5E4] px-4 py-2 border-2 border-[#0A0A0A]">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Closing */}
          <div className="bg-[#2563EB] border-2 border-[#0A0A0A] p-10 shadow-[8px_8px_0px_#0A0A0A] text-center">
            <p className="font-display font-bold text-2xl text-white mb-2">Trail Tribe started as a bicycle trip.</p>
            <p className="font-display font-bold text-xl text-white/80 italic">
              It ended up becoming the foundation for how I think about storytelling, creativity, and human connection altogether.
            </p>
          </div>

        </div>
      </article>

      {/* BOTTOM NAV */}
      <section className="bg-[#FFF5E4] border-t-2 border-[#0A0A0A] py-16">
        <div className="max-w-3xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link
            href="/work"
            className="font-display font-bold text-sm uppercase tracking-widest text-[#0A0A0A] border-b-2 border-[#2563EB] pb-1 hover:text-[#2563EB] transition-colors"
          >
            ← All Work
          </Link>
          <Link
            href="/contact"
            className="font-display font-bold text-sm uppercase tracking-widest bg-[#2563EB] text-white px-8 py-4 border-2 border-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
          >
            Start a Project →
          </Link>
        </div>
      </section>
    </>
  );
}
