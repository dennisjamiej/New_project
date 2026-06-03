import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";

export default function YouthCentrePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex flex-col justify-end bg-[#0A0A0A] overflow-hidden pt-24">
        <div className="absolute inset-0">
          <Image
            src="/images/creative-process.png"
            alt="Youth Centre VR Project"
            fill
            className="object-cover opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-16 w-full">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-display font-bold text-xs uppercase tracking-widest text-white/40 hover:text-[#2563EB] transition-colors mb-10"
          >
            ← Back to Work
          </Link>
          <div className="flex flex-wrap gap-3 mb-6">
            {["Community", "VR", "Fundraising", "AI", "Youth Work"].map((t) => (
              <span key={t} className="font-display font-bold text-[10px] uppercase tracking-widest border border-white/20 text-white/60 px-3 py-1">
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] text-white max-w-4xl">
            Reimagining a Youth Centre Through VR, AI, and Community Participation
          </h1>
          <div className="flex items-center gap-6 mt-6">
            <span className="font-display font-bold text-xs uppercase tracking-widest text-[#2563EB]">Ongoing</span>
            <span className="font-display font-bold text-xs uppercase tracking-widest text-white/30">·</span>
            <span className="font-display font-bold text-xs uppercase tracking-widest text-white/40">Community + Fundraising</span>
            <span className="font-display font-bold text-xs uppercase tracking-widest text-white/30">·</span>
            <span className="font-display font-bold text-xs uppercase tracking-widest text-[#FFF5E4]">€12,500 funded</span>
          </div>
        </div>
      </section>

      <Marquee
        items={["VR", "Community", "AI", "Youth Work", "Participation", "Design"]}
        bg="#2563EB"
        textColor="#FFF5E4"
        speed={25}
      />

      {/* ARTICLE */}
      <article className="bg-[#FFF5E4] py-24">
        <div className="max-w-3xl mx-auto px-6">

          {/* Lead */}
          <p className="font-display font-bold text-2xl md:text-3xl text-[#0A0A0A] leading-snug mb-16 border-l-4 border-[#2563EB] pl-6">
            When our youth centre moved into a temporary new building where we will be based for the next five years, we quickly realized the space had a problem: it did not inspire people.
          </p>

          <div className="prose-styles space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed">
            <p>
              The building was functional, but outdated and somewhat decrepit. Most young people in town had never entered the space before, making it difficult to create excitement or a sense of ownership around the move.
            </p>
            <p>
              Instead of simply renovating the building internally and hoping young people would eventually connect with it, we decided to approach the challenge differently:
            </p>
          </div>

          {/* Pull quote */}
          <blockquote className="my-16 py-10 border-y-2 border-[#0A0A0A] text-center">
            <p className="font-display font-bold text-3xl md:text-4xl text-[#0A0A0A] leading-tight">
              We brought the youth centre to them first.
            </p>
          </blockquote>

          <div className="space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed">
            <p>
              Using VR cameras, we filmed the building and created immersive walkthroughs that allowed young people to experience the space before the transformation had even begun. We visited five different schools and brought VR headsets directly into classrooms, allowing students to virtually walk through the future youth centre for the very first time.
            </p>
            <p>
              This immediately made the project more tangible and engaging. Young people were no longer hearing about "a new building" — they could already step inside it.
            </p>
            <p>
              In total, around 60 young people between the ages of 10 and 23 participated in brainstorm sessions about the future of the centre.
            </p>
          </div>

          {/* Image */}
          <div className="my-16 border-2 border-[#0A0A0A] overflow-hidden shadow-[8px_8px_0px_#0A0A0A]">
            <Image
              src="/images/creative-process.png"
              alt="Creative process at the youth centre"
              width={1200}
              height={700}
              className="w-full object-cover"
            />
            <p className="font-body text-xs text-[#0A0A0A]/40 uppercase tracking-widest px-4 py-3 bg-white border-t-2 border-[#0A0A0A]">
              The creative process in action
            </p>
          </div>

          <div className="space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed">
            <p>
              To help generate ideas and stimulate imagination, we also used AI-generated visual concepts showing how different types of spaces could potentially look inside the youth centre. These included ideas for:
            </p>
          </div>

          {/* Space ideas grid */}
          <div className="my-10 grid grid-cols-2 md:grid-cols-3 gap-3">
            {["Gaming spaces", "Movie spaces", "Dance areas", "Makeup & creative spaces", "Social hangout areas", "Lighting & atmosphere"].map((s) => (
              <div key={s} className="bg-white border-2 border-[#0A0A0A] px-4 py-3 flex items-center gap-2">
                <span className="text-[#2563EB] font-bold">✦</span>
                <span className="font-display font-bold text-sm text-[#0A0A0A]">{s}</span>
              </div>
            ))}
          </div>

          <div className="space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed">
            <p>
              These AI visualisations were not final designs, but creative conversation starters. By showing different possibilities visually, young people found it easier to think creatively and contribute their own ideas, preferences, and additions.
            </p>
            <p>
              From all of these conversations, brainstorms, and collected ideas, we created a larger vision and development plan for the youth centre.
            </p>
            <p>
              The gathered input was then bundled into a subsidy proposal submitted to a local community fund supported by the regional airport, with additional support from the municipality.
            </p>
          </div>

          {/* Result callout */}
          <div className="my-16 bg-[#120228] border-2 border-[#0A0A0A] p-10 shadow-[8px_8px_0px_#2563EB]">
            <p className="font-display font-bold text-xs uppercase tracking-[0.3em] text-[#2563EB] mb-4">The Result</p>
            <p className="font-display font-bold text-4xl md:text-5xl text-[#FFF5E4] leading-tight mb-4">
              €12,500 in funding secured.
            </p>
            <p className="font-body text-sm text-white/60 leading-relaxed">
              The proposal was successful — allowing us to purchase new furniture, redesign spaces, improve atmosphere, and begin physically transforming the centre together with the community.
            </p>
          </div>

          <div className="space-y-6 font-body text-base text-[#0A0A0A]/70 leading-relaxed">
            <p>
              Currently, the project is still ongoing. Together with volunteers, young people, and local supporters, we are repainting, rebuilding, and redesigning parts of the youth centre to create a space that reflects the creativity, identity, and ownership of the people using it.
            </p>
            <p>
              What started as a challenge around an uninspiring temporary building evolved into a community-driven transformation project powered by immersive storytelling, AI-assisted ideation, participation, and collective imagination.
            </p>
            <p>
              The project combines youth work, creative technology, community engagement, and participatory design to explore how immersive experiences and visual storytelling can help communities emotionally connect to physical spaces before they are fully transformed.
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
            Start a Similar Project →
          </Link>
        </div>
      </section>
    </>
  );
}
