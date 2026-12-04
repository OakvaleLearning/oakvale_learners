import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Baby } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/motion";
import { ADULT_CARE, CHILD_CARE, type Program } from "@/content/site";
import { formatNairaPlain } from "@/lib/utils";

const meta = {
  "adult-care": { Icon: Heart, iconBg: "bg-primary-700 text-accent-500" },
  "child-care": { Icon: Baby, iconBg: "bg-accent-500 text-primary-900" },
} as const;

const tags = ["Self-paced", "Certified", "Online"];

function TrackCard({ program, delay }: { program: Program; delay: number }) {
  const { Icon, iconBg } = meta[program.slug];
  const from = Math.min(...program.tiers.map((t) => t.price));

  return (
    <Reveal delay={delay} className="h-full">
      {/* Soft-lime frame holding a white card, with a footer row underneath */}
      <div className="group flex h-full flex-col rounded-4xl bg-accent-200/70 p-2 transition-transform duration-500 hover:-translate-y-1.5">
        <div className="flex flex-1 flex-col overflow-hidden rounded-[1.6rem] bg-white">
          {program.heroImage && (
          <div className="relative aspect-[16/8] overflow-hidden">
            <Image
              src={program.heroImage.src}
              alt={program.heroImage.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          )}
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className={`grid size-12 shrink-0 place-items-center rounded-full ${iconBg}`}>
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-2xl font-medium leading-tight text-primary-900">
                  {program.homeHeadline}
                </h3>
                <p className="mt-1 text-xs text-ink-500">
                  {program.kicker} · {program.tiers.length} entry stages
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-accent-100 px-3 py-1 text-xs text-primary-800"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-ink-500">
              {program.homeBody}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-4">
          <p className="text-sm text-primary-900">
            <span className="text-ink-500">From </span>
            <span className="font-semibold">{formatNairaPlain(from)}</span>
          </p>
          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-primary-900/80 px-4 py-2 text-xs font-medium text-primary-900 transition-colors hover:bg-primary-900 hover:text-white"
          >
            {program.homeCta}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

export function TrackBlocks() {
  return (
    <section id="tracks" className="relative bg-accent-100 py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="heading-em max-w-xl text-3xl font-normal leading-[1.15] text-primary-900 sm:text-4xl md:text-[2.85rem]">
            Pick your discipline. <strong>Start in minutes.</strong>
          </h2>
          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-ink-500">
              Two specialised tracks. Pick the one that fits your goals, choose
              the entry stage that fits your budget, and begin.
            </p>
            <Link
              href="/programs"
              className="mt-3 inline-block text-sm font-medium text-primary-900 underline underline-offset-4 hover:text-primary-600"
            >
              Explore all programs
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <TrackCard program={ADULT_CARE} delay={0} />
          <TrackCard program={CHILD_CARE} delay={0.12} />
        </div>
      </Container>
    </section>
  );
}
