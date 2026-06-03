import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";

const featuredWork = [
  {
    id: 1,
    title: "Reimagining a Youth Centre Through VR, AI, and Community Participation",
    category: "Community + Fundraising",
    year: "Ongoing",
    color: "#2563EB",
    textColor: "#FFF5E4",
    desc: "Reviving a local youth centre using VR to show the community what it could become — then funding and building it together. We're currently painting the walls.",
    tag: "Community",
    image: "/images/creative-process.png",
  },
  {
    id: 2,
    title: "Video Project — Erasmus+ Youth Worker Exchange, Portugal",
    category: "Film · Youth Work",
    year: "2025",
    color: "#120228",
    textColor: "#FFF5E4",
    desc: "A cinematic aftermovie and visual recap focused on community, collaboration, and intercultural connection — combining event storytelling, documentary filmmaking, and social impact communication.",
    tag: "Video",
    image: "/images/erasmus-exchange.png",
  },
  {
    id: 3,
    title: "The Piano Touch",
    category: "Digital Learning · E-Learning",
    year: "Ongoing",
    color: "#1a1a2e",
    textColor: "#FFF5E4",
    desc: "An ongoing e-learning project transforming a personal piano method into a modern online learning experience.",
    tag: "E-Learning",
    image: "/images/piano-touch-stock.png",
  },
];

const services = [
  { num: "01", name: "Community Strategy", color: "#FFF5E4" },
  { num: "02", name: "Content Creation", color: "#2563EB" },
  { num: "03", name: "Brand Storytelling", color: "#00D4FF" },
  { num: "04", name: "Event Production", color: "#0D9488" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen bg-[#FFF5E4] flex flex-col justify-end pt-32 pb-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-[#2563EB] rounded-full blur-[120px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-[#FFF5E4] rounded-full blur-[100px] opacity-30 pointer-events-none" />

        <div className="absolute top-32 right-12 hidden lg:block animate-wobble">
          <div className="bg-[#FFF5E4] border-2 border-[#0A0A0A] px-4 py-2 rotate-6 shadow-[4px_4px_0px_#0A0A0A]">
            <span className="font-display font-bold text-sm uppercase tracking-wide">✦ Available for projects</span>
          </div>
        </div>
        <div className="absolute top-60 left-8 hidden lg:block animate-float" style={{ animationDelay: "1.5s" }}>
          <div className="bg-[#2563EB] text-white border-2 border-[#0A0A0A] px-3 py-1 -rotate-3 shadow-[3px_3px_0px_#0A0A0A]">
            <span className="font-display font-bold text-xs uppercase tracking-wider">Eindhoven</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full pb-16">
          <p className="font-display font-medium text-sm uppercase tracking-[0.3em] text-[#2563EB] mb-6">
            Freelance Creative · Est. 2017
          </p>

          <h1 className="font-display font-bold leading-[0.9] mb-8">
            <span className="block text-[clamp(2.5rem,8vw,7rem)] text-[#0A0A0A]">Community</span>
            <span className="block text-[clamp(2.5rem,8vw,7rem)] text-outline">Builder</span>
            <span className="block text-[clamp(2.5rem,8vw,7rem)] text-[#2563EB]">&amp; Content</span>
            <span className="block text-[clamp(2.5rem,8vw,7rem)] text-[#0A0A0A]">Maker.</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end gap-8 mt-4">
            <p className="font-body text-base md:text-lg text-[#0A0A0A]/70 max-w-sm leading-relaxed">
              I create communities, content, and experiences — and manage projects — that feel human in an increasingly digital world.
            </p>
            <div className="flex gap-4 md:ml-auto">
              <Link
                href="/work"
                className="font-display font-bold text-sm uppercase tracking-widest bg-[#0A0A0A] text-[#FFF5E4] px-7 py-4 border-2 border-[#0A0A0A] shadow-[4px_4px_0px_#2563EB] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                See My Work
              </Link>
              <Link
                href="/contact"
                className="font-display font-bold text-sm uppercase tracking-widest bg-transparent text-[#0A0A0A] px-7 py-4 border-2 border-[#0A0A0A] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-all"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#120228] border-t-2 border-[#0A0A0A] flex justify-center">
          {[
            { num: "25+", label: "Projects Delivered" },
            { num: "7", label: "Years in the Game" },
          ].map((s, i) => (
            <div key={i} className="py-8 px-16 border-r-2 last:border-r-0 border-white/10 text-center">
              <p className="font-display font-bold text-3xl md:text-4xl text-[#FFF5E4]">{s.num}</p>
              <p className="font-body text-xs text-white/50 uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee
        items={["Community", "Content", "Culture", "Connection", "Creativity"]}
        bg="#2563EB"
        textColor="#FFF5E4"
      />

      {/* FEATURED WORK */}
      <section className="bg-[#FFF5E4] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-3">
                Selected Work
              </p>
              <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-none text-[#0A0A0A]">
                Things I&apos;ve<br />
                <span className="text-outline">Made &amp; Built</span>
              </h2>
            </div>
            <Link
              href="/work"
              className="font-display font-bold text-sm uppercase tracking-widest text-[#0A0A0A] border-b-2 border-[#2563EB] pb-1 hover:text-[#2563EB] transition-colors self-start md:self-auto"
            >
              View All Work →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWork.map((w, i) => (
              <Link
                key={w.id}
                href="/work"
                className="group flex flex-col border-2 border-[#0A0A0A] overflow-hidden hover:shadow-[8px_8px_0px_#0A0A0A] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1"
              >
                <div
                  className="h-56 relative flex items-end p-6"
                  style={{ backgroundColor: w.color }}
                >
                  {w.image && (
                    <Image
                      src={w.image}
                      alt={w.title}
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/30" />
                  <span
                    className="font-display font-bold text-[7rem] leading-none absolute top-2 right-4 opacity-10 select-none"
                    style={{ color: w.textColor }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="relative font-display font-bold text-xs uppercase tracking-widest border px-3 py-1"
                    style={{ color: w.textColor, borderColor: w.textColor + "60" }}
                  >
                    {w.tag}
                  </span>
                </div>
                <div className="p-6 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-display font-medium text-xs uppercase tracking-widest text-[#0A0A0A]/40">
                        {w.category}
                      </p>
                      <p className="font-display font-medium text-xs text-[#0A0A0A]/40">{w.year}</p>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[#0A0A0A] mb-2 group-hover:text-[#2563EB] transition-colors">
                      {w.title}
                    </h3>
                    <p className="font-body text-sm text-[#0A0A0A]/60 leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="bg-[#120228] py-24 border-y-2 border-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-4">
                What I Do
              </p>
              <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-none text-white">
                What I Do<br />
                <span className="text-[#FFF5E4]">Best</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="font-display font-bold text-sm uppercase tracking-widest text-[#FFF5E4] border-b-2 border-[#FFF5E4] pb-1 hover:text-white hover:border-white transition-colors self-start md:self-auto"
            >
              See All Services →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              {
                title: "Create Fast",
                desc: "AI-assisted content, visuals, and storytelling workflows that move ideas from concept to creation quickly.",
                color: "#FFF5E4",
              },
              {
                title: "Build Communities",
                desc: "Designing and leading creative projects that connect people, spaces, and ideas.",
                color: "#2563EB",
              },
              {
                title: "Shape Stories",
                desc: "Helping brands, organizations, and initiatives communicate with clarity, emotion, and purpose.",
                color: "#00D4FF",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="bg-[#120228] p-10 flex flex-col gap-4 group hover:bg-white/5 transition-colors cursor-pointer"
              >
                <h3
                  className="font-display font-bold text-2xl md:text-3xl text-white group-hover:transition-colors"
                  style={{ color: "white" }}
                >
                  <span className="group-hover:text-[#FFF5E4] transition-colors">{s.title}</span>
                </h3>
                <p className="font-body text-sm text-white/50 leading-relaxed">{s.desc}</p>
                <span className="text-white/20 group-hover:text-[#FFF5E4] transition-colors text-xl mt-auto">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE 2 */}
      <Marquee
        items={["Strategy", "Storytelling", "Events", "Campaigns", "Workshops"]}
        bg="#FFF5E4"
        textColor="#0A0A0A"
        reverse
        speed={30}
      />

      {/* ABOUT STRIP */}
      <section className="bg-[#FFF5E4] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="w-full aspect-[4/5] border-2 border-[#0A0A0A] shadow-[12px_12px_0px_#0A0A0A] relative overflow-hidden">
                <Image
                  src="/images/portfolio-picture-2.png"
                  alt="Dennis Jamie"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 border-2 border-[#0A0A0A] p-4">
                    <p className="font-display font-bold text-sm text-[#0A0A0A]">Dennis Jamie</p>
                    <p className="font-body text-xs text-[#0A0A0A]/60">Community Builder & Content Maker.</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-1/2 h-1/2 bg-[#FFF5E4] border-2 border-[#0A0A0A] -z-10" />
            </div>

            <div>
              <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-6">
                About Me
              </p>
              <h2 className="font-display font-bold text-[clamp(1.2rem,2.5vw,2rem)] leading-[1.4] text-[#0A0A0A] mb-8">
                I&apos;m Dennis — a Dutch community builder and multidisciplinary content creator focused on bringing people, ideas, and culture together through <span className="text-[#2563EB]">storytelling, participation, and emerging technology.</span>
              </h2>
              <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-6">
                Over the past years, I&apos;ve worked at the intersection of community projects, content creation, and emerging technology — building youth spaces, leading creative initiatives, producing documentary-style media, and helping organizations tell stories that actually connect with people.
              </p>
              <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-6">
                My work ranges from filming bicycle documentaries across Central America and creating cinematic Erasmus+ aftermovies, to designing VR-powered youth participation projects and consulting small businesses on faster, smarter creative workflows using AI tools and digital media.
              </p>
              <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-6">
                What ties everything together is the same core idea: creating experiences that make people feel involved.
              </p>
              <p className="font-body text-base text-[#0A0A0A]/70 leading-relaxed mb-10">
                Whether I&apos;m developing a community space, producing visual content, facilitating workshops, or building storytelling systems for brands and organizations — I&apos;m always looking for ways to turn ideas into something human, engaging, and memorable.
              </p>
              <Link
                href="/contact"
                className="inline-block font-display font-bold text-sm uppercase tracking-widest bg-[#2563EB] text-white px-8 py-4 border-2 border-[#0A0A0A] shadow-[5px_5px_0px_#0A0A0A] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
              >
                Work With Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-[#0D9488] border-y-2 border-[#0A0A0A] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-display font-bold text-6xl text-[#0A0A0A] opacity-20 mb-4">&ldquo;</p>
          <blockquote className="font-display font-bold text-[clamp(1.5rem,3.5vw,2.5rem)] text-[#0A0A0A] leading-tight mb-8">
            Dennis didn&apos;t just grow our community — he gave it a soul. The engagement rates we saw were unlike anything we&apos;d experienced before.
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#120228] border-2 border-[#0A0A0A] flex items-center justify-center">
              <span className="font-display font-bold text-white text-sm">JK</span>
            </div>
            <div className="text-left">
              <p className="font-display font-bold text-sm text-[#0A0A0A]">Jordan Kim</p>
              <p className="font-body text-xs text-[#0A0A0A]/60 uppercase tracking-widest">Founder, Studio Drift</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0A0A0A] py-32 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB] rounded-full blur-[150px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFF5E4] rounded-full blur-[150px] opacity-10 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6">
          <p className="font-display font-medium text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-6">
            Ready?
          </p>
          <h2 className="font-display font-bold text-[clamp(3rem,9vw,8rem)] leading-none text-white mb-10">
            Let&apos;s make<br />
            <span className="text-[#2563EB]">something</span><br />
            <span className="text-outline-pink">unforgettable.</span>
          </h2>
          <Link
            href="/contact"
            className="inline-block font-display font-bold text-base uppercase tracking-widest bg-[#FFF5E4] text-[#0A0A0A] px-12 py-5 border-2 border-[#FFF5E4] shadow-[6px_6px_0px_#2563EB] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] transition-all"
          >
            Start a Project →
          </Link>
        </div>
      </section>
    </>
  );
}
