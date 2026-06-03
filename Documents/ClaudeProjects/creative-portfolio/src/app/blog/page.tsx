import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";

const posts = [
  {
    id: 1,
    title: "Reimagining a Youth Centre Through VR, AI, and Community Participation",
    category: "Community · VR · Fundraising",
    date: "2026 · Ongoing",
    excerpt: "Using VR to show the community what their youth centre could become — then funding and building it together. We're currently painting the walls.",
    image: "/images/youth-centre-space.png",
    href: "/work/youth-centre",
    tags: ["Community", "VR", "AI", "Youth Work"],
    result: "€12,500 funded",
  },
  {
    id: 2,
    title: "Trail Tribe — Panama to Guatemala by Bicycle",
    category: "Video Series · Travel",
    date: "2024",
    excerpt: "One budget camera. Two bicycles. 1,500 kilometers across Central America. A raw, self-made video series about people, places, and the road in between.",
    image: "/images/trail-tribe-stock.png",
    href: "/work/trail-tribe",
    tags: ["Video Series", "Bikepacking", "Storytelling"],
    result: "1,500 km · 6 episodes",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* HEADER */}
      <section className="pt-32 pb-16 bg-[#FFF5E4] relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#00D4FF] rounded-full blur-[160px] opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-6">
            The Blog
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h1 className="font-display font-bold text-[clamp(3.5rem,9vw,9rem)] leading-[0.9] text-[#0A0A0A]">
              Thoughts<br />
              <span className="text-outline">&amp; Takes.</span>
            </h1>
            <p className="font-body text-lg text-[#0A0A0A]/60 max-w-lg leading-relaxed">
              Project stories, field notes, and creative work — written from Eindhoven.
            </p>
          </div>
        </div>
      </section>

      <Marquee
        items={["Community", "VR", "Video Series", "Youth Work", "Bikepacking", "Storytelling"]}
        bg="#0A0A0A"
        textColor="#FFF5E4"
        speed={25}
      />

      {/* TWO POSTS */}
      <section className="bg-[#FFF5E4] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((p) => (
              <Link
                key={p.id}
                href={p.href}
                className="group block border-2 border-[#0A0A0A] overflow-hidden hover:shadow-[8px_8px_0px_#0A0A0A] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="font-display font-bold text-[10px] uppercase tracking-widest border border-white/60 text-white px-3 py-1">
                      {p.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="font-display font-bold text-xs text-[#FFF5E4]">{p.result}</span>
                  </div>
                </div>

                {/* Text */}
                <div className="p-8 bg-white">
                  <p className="font-display font-medium text-xs uppercase tracking-widest text-[#0A0A0A]/40 mb-3">{p.date}</p>
                  <h2 className="font-display font-bold text-2xl text-[#0A0A0A] group-hover:text-[#2563EB] transition-colors leading-tight mb-4">
                    {p.title}
                  </h2>
                  <p className="font-body text-sm text-[#0A0A0A]/60 leading-relaxed mb-6">{p.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2 flex-wrap">
                      {p.tags.map((t) => (
                        <span key={t} className="font-display font-bold text-[10px] uppercase tracking-widest bg-[#FFF5E4] border border-[#0A0A0A]/20 px-2 py-1">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="font-display font-bold text-sm text-[#2563EB] group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#120228] border-t-2 border-[#0A0A0A] py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-block bg-[#2563EB] text-white font-display font-bold text-xs uppercase tracking-widest px-4 py-2 mb-6 -rotate-1">
            Newsletter
          </div>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] text-white leading-tight mb-4">
            Stay in the loop
          </h2>
          <p className="font-body text-white/60 text-base mb-10">
            New projects, thoughts, and updates — straight to your inbox. No noise.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 font-body bg-white/10 text-white placeholder:text-white/40 border-2 border-white/20 px-5 py-4 focus:outline-none focus:border-[#FFF5E4] transition-colors"
            />
            <button
              type="submit"
              className="font-display font-bold text-sm uppercase tracking-widest bg-[#FFF5E4] text-[#0A0A0A] px-8 py-4 border-2 border-[#FFF5E4] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-all shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
