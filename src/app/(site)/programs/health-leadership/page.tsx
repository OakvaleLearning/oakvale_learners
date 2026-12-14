import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  PlayCircle,
  Quote,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Kicker, SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { InterestForm } from "./InterestForm";
import {
  LINKS,
  differentiators,
  enrolmentOpen,
  facultyEndorsement,
  faqs,
  journey,
  participantVoices,
  partnerOffers,
  pathways,
  pilotInstitutions,
  pilotOutcomes,
  programmes,
  proofStrip,
} from "./content";

export const metadata: Metadata = {
  title: "UK CPD-Accredited Health Leadership Programmes",
  description:
    "Build practical capabilities in clinical enterprise, health systems leadership and digital health innovation. Explore three 8-week UK CPD-accredited programmes from Oakvale Learning.",
  openGraph: {
    title: "UK CPD-Accredited Health Leadership Programmes | Oakvale Learning",
    description:
      "Three 8-week UK CPD-accredited programmes in clinical enterprise, health systems leadership and digital health innovation.",
    type: "website",
  },
};

const differentiatorIcons = [Award, MapPin, Globe2, BookOpen];
const partnerIcons = [GraduationCap, Building2, Handshake];

export default function HealthLeadershipPage() {
  return (
    <>
      <HeroSection />
      <ProofStrip />
      <WhyOakvaleSection />
      <ProgrammesSection />
      {!enrolmentOpen && <RegisterInterestSection />}
      <PathwaysSection />
      <JourneySection />
      <PilotSection />
      <PartnerSection />
      <FaqSection />
      <ClosingBanner />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  1. Hero                                                            */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-900">
      <Image
        src="/health-leadership-hero.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-[65%_center] lg:object-center"
      />
      {/* Solid deep-green wash for legibility (brand: no gradients) */}
      <div className="absolute inset-0 -z-10 bg-primary-900/75" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-36 pb-20 sm:px-8 lg:pt-40 lg:pb-28">
        <Reveal className="max-w-3xl">
          <Kicker dark>UK CPD-Accredited Health Leadership Programmes</Kicker>
          <h1 className="mt-6 text-[2.5rem] font-medium leading-[1.08] text-white sm:text-[3.4rem] lg:text-[4rem]">
            Build the capacity to <span className="text-accent-500">lead, strengthen and innovate</span> in
            healthcare.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Oakvale Learning equips health sciences students and qualified health professionals with practical
            training in clinical enterprise, health systems leadership and digital health innovation.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
            Delivered online over eight weeks, each programme combines global frameworks, live practitioner
            masterclasses and applied African healthcare projects.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={LINKS.programmes} variant="accent" size="lg">
              Explore the Programmes
              <ArrowRight className="size-4" />
            </ButtonLink>
            {LINKS.sampleLesson && (
                <ButtonLink
                href={LINKS.sampleLesson}
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:border-white hover:bg-white hover:text-primary-900"
              >
                <PlayCircle className="size-4" />
                Preview a Sample Lesson
              </ButtonLink>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link
              href={LINKS.institutional}
              className="inline-flex items-center gap-1.5 text-accent-300 underline-offset-4 hover:underline"
            >
              Partner with Oakvale
              <ArrowRight className="size-3.5" />
            </Link>
            {enrolmentOpen && (
              <a href={LINKS.login} className="text-white/70 underline-offset-4 hover:text-white hover:underline">
                Already enrolled? Log in
              </a>
            )}
          </div>

          <p className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/55">
            <Award className="size-4 text-accent-500" />
            Certified by the CPD Certification Service (UK)
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Proof strip                                                        */
/* ------------------------------------------------------------------ */
function ProofStrip() {
  return (
    <section aria-label="Institutional proof" className="bg-accent-500">
      <Container size="wide">
        <Stagger className="grid grid-cols-2 divide-primary-900/15 py-8 lg:grid-cols-4 lg:divide-x">
          {proofStrip.map((item) => (
            <StaggerItem key={item.label} className="px-4 py-4 lg:px-8">
              <p className="font-heading text-4xl font-medium text-primary-900 sm:text-5xl">
                {typeof item.value === "number" ? (
                  <CountUp value={item.value} suffix={"suffix" in item ? item.suffix : ""} />
                ) : (
                  item.value
                )}
              </p>
              <p className="mt-1 text-sm font-semibold text-primary-900">{item.label}</p>
              <p className="mt-1 text-sm leading-snug text-primary-900/70">{item.detail}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  2. Why Oakvale                                                     */
/* ------------------------------------------------------------------ */
function WhyOakvaleSection() {
  return (
    <section className="bg-ink-50 py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              kicker="Why Oakvale"
              title={
                <>
                  Practical leadership and innovation for <strong>modern healthcare.</strong>
                </>
              }
            />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-600">
              <p>
                Advancing healthcare requires more than clinical practice alone. It requires professionals who
                understand how health services are designed, financed, governed and improved.
              </p>
              <p>
                Oakvale&rsquo;s professionally accredited programmes introduce health students and practitioners to
                the leadership, enterprise and digital dimensions of healthcare, combining international standards
                with real-world application across Nigeria and Africa.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <h3 className="text-2xl font-medium text-primary-900">What sets Oakvale apart</h3>
            </Reveal>
            <Stagger className="mt-6 grid gap-4 sm:grid-cols-2">
              {differentiators.map((d, i) => {
                const Icon = differentiatorIcons[i];
                return (
                  <StaggerItem key={d.title} className="h-full">
                    <div className="h-full rounded-3xl border border-ink-200 bg-white p-6">
                      <span className="grid size-11 place-items-center rounded-2xl bg-primary-700 text-accent-500">
                        <Icon className="size-5" />
                      </span>
                      <h4 className="mt-5 text-lg font-semibold leading-snug text-primary-900">{d.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500">{d.body}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  3. Programmes                                                      */
/* ------------------------------------------------------------------ */
function ProgrammesSection() {
  return (
    <section id="programmes" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          kicker="Choose your programme"
          title={
            <>
              Three programmes. <strong>Three pathways</strong> in healthcare leadership.
            </>
          }
          description={
            <>
              Each programme runs for <strong className="text-primary-900">8 weeks</strong> across{" "}
              <strong className="text-primary-900">4 structured modules</strong> (released every two weeks), live
              cross-programme masterclasses, and a practical applied project.
            </>
          }
        />

        <div className="mt-14 flex flex-col gap-8">
          {programmes.map((p) => (
            <Reveal key={p.id}>
              <article
                id={p.id}
                className="grid scroll-mt-24 overflow-hidden rounded-4xl border border-ink-200 lg:grid-cols-[1fr_1.15fr]"
              >
                {/* Summary */}
                <div className="flex flex-col bg-primary-700 p-8 text-white sm:p-10">
                  <p className="text-xs uppercase tracking-[0.18em] text-accent-300">Programme {p.number}</p>
                  <h3 className="mt-3 text-3xl font-medium leading-tight sm:text-[2.1rem]">{p.title}</h3>
                  <p className="mt-4 font-heading text-xl italic text-accent-400">{p.tagline}</p>
                  <p className="mt-4 leading-relaxed text-primary-100/85">{p.description}</p>

                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 text-sm">
                    <Detail label="Duration" value="8 weeks (2–3 hours/week, online & self-paced)" wide />
                    <Detail label="Live learning" value="Cross-programme practitioner masterclasses" wide />
                    <Detail label="CPD hours" value={p.cpdHours} />
                    <Detail label="Programme fee" value={p.fee} />
                  </dl>

                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <ButtonLink href={LINKS.enrol(p.id)} variant="accent">
                      {enrolmentOpen ? "Enrol in" : "Register interest in"} {p.short}
                      <ArrowRight className="size-4" />
                    </ButtonLink>
                    {LINKS.sampleLesson && (
                        <ButtonLink
                        href={LINKS.sampleLesson}
                        variant="outline"
                        className="border-white/30 text-white hover:border-white hover:bg-white hover:text-primary-900"
                      >
                        Preview a Sample Lesson
                      </ButtonLink>
                    )}
                  </div>
                </div>

                {/* Modules */}
                <div className="bg-white p-8 sm:p-10">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-500">Core modules</p>
                  <ol className="mt-6 flex flex-col">
                    {p.modules.map((m, i) => (
                      <li key={m.title} className="flex gap-5 border-b border-ink-200 py-5 first:pt-0 last:border-0">
                        <span className="font-heading text-2xl text-primary-400">0{i + 1}</span>
                        <div>
                          <h4 className="text-lg font-semibold leading-snug text-primary-900">{m.title}</h4>
                          <p className="mt-1 text-[15px] leading-relaxed text-ink-500">{m.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Register interest (until enrolment opens on the learner app)       */
/* ------------------------------------------------------------------ */
function RegisterInterestSection() {
  return (
    <section id="register" className="scroll-mt-20 bg-primary-700 py-20 sm:py-24">
      {/* Targets for the per-programme "Register interest" buttons */}
      {programmes.map((p) => (
        <span key={p.id} id={`register-${p.id}`} className="block scroll-mt-20" aria-hidden />
      ))}
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <Kicker dark>Enrolment opens soon</Kicker>
            <h2 className="mt-5 text-3xl font-medium leading-tight text-white sm:text-4xl">
              Be first in line for the <span className="text-accent-500">next intake.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">
              Enrolment for our Health Leadership programmes isn&apos;t open yet. Tell us which programme
              interests you and we&apos;ll email you as soon as places, fees and start dates are confirmed.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <InterestForm programmes={programmes.map((p) => ({ id: p.id, title: p.title }))} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Detail({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2 sm:col-span-1" : undefined}>
      <dt className="text-xs uppercase tracking-[0.14em] text-white/50">{label}</dt>
      <dd className="mt-1 text-white/90">{value}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4. Career pathways                                                 */
/* ------------------------------------------------------------------ */
function PathwaysSection() {
  return (
    <section className="bg-primary-900 py-20 sm:py-28">
      <Container>
        <SectionHeading
          dark
          kicker="Where these capabilities lead"
          title={
            <>
              Build influence inside clinical practice or <strong>step beyond it.</strong>
            </>
          }
          description="Each programme equips health sciences students and qualified professionals with the foundational frameworks, industry vocabulary and applied project portfolio to take on leadership within clinical settings, explore non-clinical healthcare roles, or strengthen applications for fellowships and postgraduate study."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {pathways.map((p) => (
            <StaggerItem key={p.title} className="h-full">
              <div className="flex h-full flex-col rounded-3xl bg-accent-100 p-7">
                <h3 className="text-2xl font-medium leading-tight text-primary-900">{p.title}</h3>
                <p className="mt-2 text-sm italic text-ink-600">{p.audience}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {p.roles.map((r) => (
                    <li key={r} className="flex gap-3 text-[15px] text-primary-900">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary-600" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  5. How it works                                                    */
/* ------------------------------------------------------------------ */
function JourneySection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              kicker="Your learning journey"
              title={
                <>
                  Structured development designed around <strong>your schedule.</strong>
                </>
              }
            />
            <Reveal delay={0.1} className="mt-8 rounded-3xl bg-cream p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-700">
                Institutional cohorts
              </p>
              <p className="mt-2 leading-relaxed text-primary-900">
                Universities and healthcare employers can enrol group cohorts with collaborative team projects and
                the <strong>Oakvale Health Innovation Challenge</strong>.
              </p>
              <Link
                href={LINKS.institutional}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline"
              >
                Explore institutional partnerships
                <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>

          <Stagger className="relative flex flex-col gap-2 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:w-px before:bg-ink-200">
              {journey.map((step, i) => (
                <StaggerItem key={step.title}>
                  <div className="relative flex gap-5 rounded-3xl p-3 transition-colors hover:bg-ink-50">
                    <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-primary-700 text-sm font-semibold text-accent-500 ring-4 ring-white">
                      {i + 1}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="text-xl font-medium text-primary-900">{step.title}</h3>
                      <p className="mt-1 leading-relaxed text-ink-500">{step.body}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  6. 2026 Lagos pilot                                                */
/* ------------------------------------------------------------------ */
function PilotSection() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          kicker="2026 Inaugural University Pilot | Lagos State"
          title={
            <>
              Tested with students. <strong>Endorsed by faculty.</strong>
            </>
          }
          description={
            <>
              In 2026, Oakvale piloted its health leadership programmes with students across{" "}
              <strong className="text-primary-900">7 health sciences degree programmes</strong> from three Lagos
              institutions.
            </>
          }
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {pilotInstitutions.map((inst) => (
            <span
              key={inst}
              className="rounded-full border border-primary-700/20 bg-white px-4 py-2 text-sm text-primary-900"
            >
              {inst}
            </span>
          ))}
        </Reveal>

        {/* Outcomes */}
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pilotOutcomes.map((o) => (
            <StaggerItem key={o.value} className="h-full">
              <div className="h-full rounded-3xl bg-white p-7">
                <p className="font-heading text-5xl font-medium text-primary-700">{o.value}</p>
                <p className="mt-3 leading-relaxed text-ink-600">{o.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Faculty endorsement */}
        <Reveal className="mt-10">
          <figure className="relative overflow-hidden rounded-4xl bg-primary-700 px-8 py-12 text-center sm:px-16">
            <Quote className="mx-auto size-10 text-accent-500" />
            <blockquote className="mx-auto mt-6 max-w-3xl font-heading text-2xl leading-snug text-white sm:text-[1.9rem]">
              &ldquo;{facultyEndorsement.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8">
              <p className="font-semibold text-accent-400">{facultyEndorsement.name}</p>
              <p className="mt-1 text-sm text-primary-100/75">{facultyEndorsement.role}</p>
            </figcaption>
          </figure>
        </Reveal>

        {/* Participant voices */}
        <Reveal className="mt-16">
          <h3 className="text-center text-2xl font-medium text-primary-900 sm:text-3xl">Participant voices</h3>
        </Reveal>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {participantVoices.map((group) => (
            <Reveal key={group.programme} className="flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-700">{group.programme}</p>
              {group.quotes.map((q) => (
                <figure key={q.name} className="flex flex-1 flex-col rounded-3xl bg-white p-6">
                  <blockquote className="flex-1 leading-relaxed text-ink-700">&ldquo;{q.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-primary-900">{q.name}</span>
                    <span className="text-ink-500"> · {q.detail}</span>
                  </figcaption>
                </figure>
              ))}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  7. Partner with Oakvale                                            */
/* ------------------------------------------------------------------ */
function PartnerSection() {
  return (
    <section id="partner" className="scroll-mt-20 bg-primary-700 py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              dark
              align="left"
              kicker="For universities & healthcare employers"
              title={
                <>
                  Institutional capacity building <strong>at scale.</strong>
                </>
              }
              description="Oakvale partners with medical schools, universities, hospital groups, HMOs and health organisations to embed leadership, enterprise and digital capabilities across student cohorts and clinical teams."
            />
            <Reveal delay={0.1} className="mt-8">
              <ButtonLink href={LINKS.partner} variant="accent" size="lg">
                Partner with Oakvale
                <ArrowRight className="size-4" />
              </ButtonLink>
            </Reveal>
          </div>

          <Stagger className="flex flex-col gap-4">
            {partnerOffers.map((o, i) => {
              const Icon = partnerIcons[i];
              return (
                <StaggerItem key={o.title}>
                  <div className="flex gap-5 rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/10">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-500 text-primary-900">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-medium text-white">{o.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-primary-100/80">{o.body}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  8. FAQ                                                             */
/* ------------------------------------------------------------------ */
function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container size="narrow">
        <SectionHeading
          kicker="FAQ"
          title={
            <>
              Frequently asked <strong>questions</strong>
            </>
          }
        />
        <Reveal className="mt-12 divide-y divide-ink-200 border-y border-ink-200">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium text-primary-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-primary-600 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="pb-6 pr-10 leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  9. Closing banner                                                  */
/* ------------------------------------------------------------------ */
function ClosingBanner() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <Container size="wide">
        <Reveal>
          <div className="rounded-5xl bg-primary-900 px-6 py-16 text-center sm:px-12 sm:py-20">
            <h2 className="mx-auto max-w-3xl text-3xl font-medium leading-tight text-white sm:text-5xl">
              Ready to take the next step in <span className="text-accent-500">healthcare leadership?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Choose your programme, learn from practitioners shaping African healthcare and earn a UK CPD
              certificate.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href={LINKS.programmes} variant="accent" size="lg">
                Explore the Programmes
                <ArrowRight className="size-4" />
              </ButtonLink>
              {LINKS.sampleLesson && (
                  <ButtonLink
                  href={LINKS.sampleLesson}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:border-white hover:bg-white hover:text-primary-900"
                >
                  <PlayCircle className="size-4" />
                  Preview a Sample Lesson
                </ButtonLink>
              )}
            </div>
            <Link
              href={LINKS.partner}
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent-300 underline-offset-4 hover:underline"
            >
              Partner with Oakvale
              <ArrowRight className="size-3.5" />
            </Link>

            <div className="mx-auto mt-12 max-w-xl border-t border-white/15 pt-8">
              <p className="text-xs uppercase tracking-[0.16em] text-white/55">Admissions & enquiries</p>
              <div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white">
                {LINKS.whatsapp && (
                  <a
                    href={LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-accent-400"
                  >
                    <MessageCircle className="size-4 text-accent-500" />
                    Admissions Desk (WhatsApp)
                  </a>
                )}
                <a href={`mailto:${LINKS.email}`} className="inline-flex items-center gap-2 hover:text-accent-400">
                  <Mail className="size-4 text-accent-500" />
                  {LINKS.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
