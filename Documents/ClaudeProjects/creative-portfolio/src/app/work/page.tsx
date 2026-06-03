import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";

const projects = [
  {
    id: 1,
    title: "Reimagining a Youth Centre Through VR, AI, and Community Participation",
    category: "Community + Fundraising",
    year: "Ongoing",
    client: "Local Community",
    color: "#2563EB",
    textColor: "#FFF5E4",
    span: "lg:col-span-2",
    height: "h-72",
    desc: "Reviving a local youth centre from the ground up. Used VR to let the community experience the vision before a single wall was painted — then launched a funding campaign that got the neighbourhood to back it. Currently in the building phase: we're painting the place together with the community.",
    tags: ["Community", "VR", "Fundraising", "Events"],
    result: "Ongoing · Community-funded",
    image: "/images/youth-centre-space.png",
  },
  {
    id: 2,
    title: "Video Project — Erasmus+ Youth Worker Exchange, Portugal",
    category: "Film · Youth Work",
    year: "2025",
    client: "Erasmus+ Programme",
    color: "#120228",
    textColor: "#FFF5E4",
    span: "",
    height: "h-72",
    desc: "Directed and edited a cinematic recap of an Erasmus+ youth worker exchange in Portugal, focused on authentic storytelling, intercultural connection, and the energy of international community building.",
    tags: ["Video", "Documentary", "Youth Work"],
    result: "Erasmus+ · EU Exchange",
    image: "/images/erasmus-exchange.png",
  },
  {
    id: 3,
    title: "The Piano Touch",
    category: "Digital Learning · E-Learning",
    year: "Ongoing",
    client: "The Piano Touch",
    color: "#1a1a2e",
    textColor: "#FFF5E4",
    span: "",
    height: "h-72",
    desc: "An ongoing e-learning project transforming a personal piano method into a modern online learning experience. I help design the platform, streamline the production workflow, advise on branding and content strategy, and coach the client on recording and content delivery — making high-quality educational content fast and affordable to produce.",
    tags: ["E-Learning", "Video", "Branding", "Consulting"],
    result: "Ongoing",
    image: "/images/piano-touch-stock.png",
  },
  {
    id: 4,
    title: "Trail Tribe",
    category: "Video Series",
    year: "2024",
    client: "Self-initiated",
    color: "#3D6B4F",
    textColor: "#FFF5E4",
    span: "",
    height: "h-60",
    desc: "A raw, self-made bikepacking series documenting our 1,500 km ride through Central America with just a budget camera and a sense of adventure.",
    tags: ["Video", "Video Series", "Travel"],
    result: "1,500 km · Self-funded",
    image: "/images/trail-tribe-stock.png",
  },
];

export default function WorkPage() {
  return (
    <>
      {/* HEADER */}
      <section className="pt-32 pb-16 bg-[#FFF5E4] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-[#FFF5E4] rounded-full blur-[150px] opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-6">
            Portfolio
          </p>
          <div className="flex flex-col md:flex-row md:items-end gap-8">
            <h1 className="font-display font-bold text-[clamp(3.5rem,9vw,9rem)] leading-[0.9] text-[#0A0A0A]">
              The<br />
              <span className="text-outline">Work.</span>
            </h1>
            <p className="font-body text-lg text-[#0A0A0A]/60 max-w-md leading-relaxed md:mb-4">
              A selection of community builds, content campaigns, and events that moved people — literally and figuratively.
            </p>
          </div>
        </div>
      </section>

      <Marquee
        items={["Community", "Content", "Events", "Brand", "Strategy", "Culture"]}
        bg="#0A0A0A"
        textColor="#FFF5E4"
        speed={22}
      />

      {/* GRID */}
      <section className="bg-[#FFF5E4] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <Link
                key={p.id}
                href={p.id === 1 ? "/work/youth-centre" : p.id === 2 ? "https://www.linkedin.com/feed/update/urn:li:activity:7398431359381291008/" : p.id === 4 ? "/work/trail-tribe" : "/work"}
                target={p.id === 2 ? "_blank" : undefined}
                rel={p.id === 2 ? "noopener noreferrer" : undefined}
                className={`group border-2 border-[#0A0A0A] overflow-hidden hover:shadow-[8px_8px_0px_#0A0A0A] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 ${p.span} ${p.image ? "relative" : ""}`}
              >
                {p.image ? (
                  /* Full-bleed image card */
                  <div className="relative h-[420px] flex flex-col justify-between">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover"
                    />
                    {/* Top: category + year */}
                    <div className="relative z-10 flex items-center justify-between p-6">
                      <span className="font-display font-bold text-xs uppercase tracking-widest border border-white/60 px-3 py-1 text-white">
                        {p.category}
                      </span>
                      <span className="font-display font-bold text-xs text-white/70">{p.year}</span>
                    </div>
                    {/* Bottom: frosted glass text area */}
                    <div className="relative z-10 p-6 bg-black/30 backdrop-blur-sm">
                      <p className="font-display font-bold text-xs uppercase tracking-widest mb-1 text-white/60">
                        {p.client}
                      </p>
                      <h3 className="font-display font-bold text-2xl leading-tight text-white mb-3">
                        {p.title}
                      </h3>
                      <p className="font-body text-sm text-white/70 leading-relaxed mb-4">{p.desc}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2 flex-wrap">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="font-display font-bold text-[10px] uppercase tracking-widest bg-white/10 border border-white/20 px-2 py-1 text-white"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <span className="font-display font-bold text-xs text-[#FFF5E4] ml-4 shrink-0">{p.result}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Color block */}
                    <div
                      className={`${p.height} relative flex flex-col justify-between p-6`}
                      style={{ backgroundColor: p.color }}
                    >
                      <div className="relative flex items-center justify-between">
                        <span
                          className="font-display font-bold text-xs uppercase tracking-widest border px-3 py-1"
                          style={{ color: p.textColor, borderColor: p.textColor + "60" }}
                        >
                          {p.category}
                        </span>
                        <span className="font-display font-bold text-xs" style={{ color: p.textColor + "80" }}>
                          {p.year}
                        </span>
                      </div>
                      <div className="relative">
                        <p
                          className="font-display font-bold text-xs uppercase tracking-widest mb-2"
                          style={{ color: p.textColor + "60" }}
                        >
                          {p.client}
                        </p>
                        <h3
                          className="font-display font-bold text-3xl leading-tight"
                          style={{ color: p.textColor }}
                        >
                          {p.title}
                        </h3>
                      </div>
                    </div>
                    {/* Card body */}
                    <div className="p-6 bg-white">
                      <p className="font-body text-sm text-[#0A0A0A]/60 leading-relaxed mb-4">{p.desc}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2 flex-wrap">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="font-display font-bold text-[10px] uppercase tracking-widest bg-[#FFF5E4] border border-[#0A0A0A]/20 px-2 py-1"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <span className="font-display font-bold text-xs text-[#2563EB] ml-4 shrink-0">{p.result}</span>
                      </div>
                    </div>
                  </>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2563EB] border-t-2 border-[#0A0A0A] py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] text-white leading-tight mb-6">
            Want to be next on this list?
          </h2>
          <Link
            href="/contact"
            className="inline-block font-display font-bold text-sm uppercase tracking-widest bg-[#FFF5E4] text-[#0A0A0A] px-10 py-5 border-2 border-[#0A0A0A] shadow-[5px_5px_0px_#0A0A0A] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
          >
            Start a Conversation →
          </Link>
        </div>
      </section>
    </>
  );
}
