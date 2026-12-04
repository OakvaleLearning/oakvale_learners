"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Heart, Baby } from "lucide-react";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const pathways = [
  { label: "Adult & Elderly Care", href: "/programs/adult-care", Icon: Heart },
  { label: "Child Care & Early Years", href: "/programs/child-care", Icon: Baby },
];

const quickLinks = [
  { label: "Elderly care", href: "/programs/adult-care" },
  { label: "Early years", href: "/programs/child-care" },
  { label: "All programs", href: "/programs" },
  { label: "For employers", href: "/employers" },
  { label: "About Oakvale", href: "/about" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-primary-900">
      <video
        className="absolute inset-0 -z-10 size-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/media/hero-poster.jpg"
      >
        <source src="/media/hero.webm" type="video/webm" />
        <source src="/home-bg.mp4" type="video/mp4" />
      </video>
      {/* Solid deep-green wash for legibility (brand: no gradients) */}
      <div className="absolute inset-0 -z-10 bg-primary-900/65" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-20 sm:px-8">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="text-[2.6rem] font-medium leading-[1.08] text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Build a <span className="text-accent-500">certified care career</span>{" "}
            on your own schedule.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.12 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            No medical background needed. Oakvale trains you to become a
            verified, confident care professional — ready for premium clinics,
            employer families, or your own care service.
          </motion.p>

          {/* Pathway bar (search-bar style) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.22 }}
            className="mt-9 flex max-w-2xl flex-col gap-2 rounded-3xl bg-white p-2 shadow-2xl shadow-primary-950/30 sm:flex-row sm:items-stretch sm:rounded-full"
          >
            {pathways.map(({ label, href, Icon }, i) => (
              <Link
                key={href}
                href={href}
                className={`group flex flex-1 items-center gap-3 rounded-full px-4 py-3 text-sm text-primary-900 transition-colors hover:bg-accent-100 ${
                  i > 0 ? "sm:border-l sm:border-ink-200 sm:rounded-l-none" : ""
                }`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-100 text-primary-700 transition-colors group-hover:bg-accent-500">
                  <Icon className="size-4" />
                </span>
                {label}
              </Link>
            ))}
            <Link
              href="#tracks"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-7 py-3 text-sm font-semibold text-primary-900 transition-colors hover:bg-accent-400"
            >
              Explore
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-7"
          >
            <p className="text-sm text-white/70">Popular pathways</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {quickLinks.map((q) => (
                <Link
                  key={q.label}
                  href={q.href}
                  className="rounded-full border border-white/30 px-4 py-1.5 text-xs text-white transition-colors hover:border-accent-500 hover:bg-accent-500 hover:text-primary-900"
                >
                  {q.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
