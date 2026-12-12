import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Clock, Heart, Baby, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/motion";
import { ADULT_CARE, CHILD_CARE, type Program } from "@/content/site";
import { programmes as leadershipProgrammes } from "./health-leadership/content";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore Oakvale Learning's programmes: certified caregiving tracks in Adult & Elderly Care and Childcare & Early Years, and UK CPD-accredited health leadership programmes.",
};

const cardMeta = {
  "adult-care": {
    Icon: Heart,
    iconBg: "bg-primary-700 text-white",
    accentText: "text-primary-700",
    btn: "bg-primary-700 text-white hover:bg-primary-800 shadow-primary-700/20",
    border: "hover:border-primary-300",
  },
  "child-care": {
    Icon: Baby,
    iconBg: "bg-accent-500 text-primary-900",
    accentText: "text-accent-700",
    btn: "bg-accent-500 text-primary-900 hover:bg-accent-400 shadow-accent-500/20",
    border: "hover:border-accent-300",
  },
} as const;

function ProgramCard({ program, delay }: { program: Program; delay: number }) {
  const m = cardMeta[program.slug];
  const Icon = m.Icon;
  const highlights = [
    ...program.phases.map((p) => p.title),
    "UK CPD Certificate on completing the full pathway",
  ];
  return (
    <Reveal delay={delay} className="h-full">
      <div
        className={`group flex h-full flex-col overflow-hidden rounded-4xl border border-ink-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink-900/10 ${m.border}`}
      >
        <div className="flex items-start justify-between gap-4 p-8 pb-0">
          <span className={`grid size-14 place-items-center rounded-2xl ${m.iconBg} shadow-lg`}>
            <Icon className="size-7" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-100 px-3 py-1.5 text-xs font-semibold text-ink-600">
            <Clock className="size-3.5" />
            Self-paced
          </span>
        </div>
        <div className="flex flex-1 flex-col p-8 pt-6">
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${m.accentText}`}>
            {program.kicker}
          </p>
          <h3 className="mt-2 text-2xl font-medium text-primary-900">
            {program.name}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            {program.homeBody}
          </p>

          <ul className="mt-6 space-y-2.5">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-ink-700">
                <Check className={`mt-0.5 size-4 shrink-0 ${m.accentText}`} strokeWidth={3} />
                {h}
              </li>
            ))}
          </ul>

          <Link
            href={`/programs/${program.slug}`}
            className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-lg transition-all group-hover:gap-3 ${m.btn}`}
          >
            Explore {program.shortName}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

function HealthLeadershipBand() {
  return (
    <section className="pb-20 sm:pb-24">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-4xl bg-primary-900 p-8 sm:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-3 py-1.5 text-xs font-semibold text-primary-900">
                  <Award className="size-3.5" />
                  UK CPD-accredited · 8 weeks
                </span>
                <h2 className="mt-5 text-3xl font-medium leading-tight text-white sm:text-4xl">
                  Health leadership programmes
                </h2>
                <p className="mt-3 leading-relaxed text-white/75">
                  For health sciences students and qualified health professionals: practical training in clinical
                  enterprise, health systems leadership and digital health innovation.
                </p>
              </div>
              <Link
                href="/programs/health-leadership"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent-500 px-6 py-3.5 text-sm font-semibold text-primary-900 transition-all hover:gap-3 hover:bg-accent-400"
              >
                Explore Health Leadership
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {leadershipProgrammes.map((p) => (
                <Link
                  key={p.id}
                  href={`/programs/health-leadership#${p.id}`}
                  className="group flex flex-col rounded-3xl bg-white p-6 transition-colors hover:bg-accent-100"
                >
                  <span className="font-heading text-3xl text-primary-300 transition-colors group-hover:text-primary-700">
                    {p.number}
                  </span>
                  <h3 className="mt-3 text-xl font-medium leading-snug text-primary-900">{p.short}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{p.tagline}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
                    View modules
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        bgImage={{
          src: "/why-oakvale-bg1.png",
          alt: "About us"
        }}
        kicker="Our Programmes"
        title="Pick your discipline."
        description="Certified caregiving tracks for new care professionals, and UK CPD-accredited leadership programmes for health sciences students and practitioners. Pick the one that fits your goals and start immediately."
      />

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-medium text-primary-900 sm:text-4xl">Certified caregiving tracks</h2>
            <p className="mt-2 max-w-2xl text-ink-500">
              Self-paced training to become a verified, confident care professional.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            <ProgramCard program={ADULT_CARE} delay={0} />
            <ProgramCard program={CHILD_CARE} delay={0.12} />
          </div>
        </Container>
      </section>

      <HealthLeadershipBand />

      <CTABand />
    </>
  );
}
