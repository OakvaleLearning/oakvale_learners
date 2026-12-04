import { Hero } from "@/components/sections/Hero";
import { TrackBlocks } from "@/components/sections/TrackBlocks";
import { WhyOakvale } from "@/components/sections/WhyOakvale";
import { CareerPaths } from "@/components/sections/CareerPaths";
import { GlobalDemand } from "@/components/sections/GlobalDemand";
// import { CTABand } from "@/components/sections/CTABand";
import { Marquee } from "@/components/ui/Marquee";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { Smartphone, Route, CalendarClock } from "lucide-react";

const alignment = [
  "EYFS (UK)",
  "CDA (USA)",
  "ECE (Canada)",
  "UNCRC",
  "Globally Aligned",
  "Job-Ready Certification",
];

const realityPoints = [
  {
    Icon: CalendarClock,
    title: "Your schedule, not ours",
    body: "We teach you everything you need to know, but we let you choose when to learn it.",
  },
  {
    Icon: Smartphone,
    title: "Learn on the Oakvale app",
    body: "Watch practical masterclasses and complete your modules whenever you have the time.",
  },
  {
    Icon: Route,
    title: "You set the pace",
    body: "Oakvale gives you the roadmap, the mentorship, and the certification.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* How it works — dark band with soft-lime cards */}
      <section className="bg-primary-700 py-20 sm:py-24">
        <Container>
          <SectionHeading
            dark
            title={
              <>
                Training built around <strong>your actual</strong> life.
              </>
            }
            description="You're busy. We know. Your education should fit into your schedule, not the other way around."
          />
          <Stagger className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {realityPoints.map((o, i) => (
              <StaggerItem key={o.title} className="h-full">
                <div className="group flex h-full flex-col items-center rounded-3xl bg-accent-100 px-7 py-9 text-center transition-transform duration-500 hover:-translate-y-1.5">
                  <span className="relative grid size-16 place-items-center rounded-2xl bg-primary-700 text-accent-500 transition-colors group-hover:bg-accent-500 group-hover:text-primary-900">
                    <o.Icon className="size-7" />
                    <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-accent-500 text-[11px] font-semibold text-primary-900 ring-2 ring-accent-100">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 text-xl font-medium text-primary-900">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {o.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Lime ticker band */}
      <Marquee band items={alignment} />

      <TrackBlocks />

      <GlobalDemand />

      <CareerPaths />

      <WhyOakvale />

      {/* <CTABand /> */}
    </>
  );
}
