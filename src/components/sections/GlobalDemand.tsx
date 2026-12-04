import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { GLOBAL_DEMAND } from "@/content/site";

export function GlobalDemand() {
  return (
    <section className="relative bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          kicker={GLOBAL_DEMAND.kicker}
          title={GLOBAL_DEMAND.title}
          description={GLOBAL_DEMAND.description}
        />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 sm:mt-16 lg:grid-cols-4">
          {GLOBAL_DEMAND.stats.map((stat) => (
            <StaggerItem key={stat.region} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl bg-accent-100 p-7 transition-all duration-500 hover:-translate-y-1 hover:bg-accent-500">
                <span className="w-fit rounded-full bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-primary-800">
                  {stat.region}
                </span>
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  className="mt-5 font-heading text-4xl font-medium text-primary-900 tabular-nums sm:text-5xl"
                />
                <p className="mt-3 text-sm leading-relaxed text-ink-500 transition-colors group-hover:text-primary-900">
                  {stat.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
