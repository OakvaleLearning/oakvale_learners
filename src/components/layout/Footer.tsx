import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import {
  InstagramIcon,
  LinkedinIcon,
  FacebookIcon,
  XIcon,
} from "@/components/ui/BrandIcons";
import { SITE } from "@/content/site";
import { Logo } from "./Logo";

const programLinks = [
  { label: "Adult & Elderly Care", href: "/programs/adult-care" },
  { label: "Child Care & Early Years", href: "/programs/child-care" },
  { label: "For Employers", href: "/employers" },
  { label: "Blog", href: "/blog" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-900 text-primary-100/70">
      <div className="relative">
        {/* Sign-up CTA */}
        <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
          <div className="grid gap-8 rounded-4xl bg-accent-500 px-8 py-10 sm:px-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="heading-em text-3xl font-normal leading-tight text-primary-900 sm:text-4xl">
                Start Learning <strong>Today.</strong>
              </h3>
              <p className="mt-3 max-w-md text-primary-800/80">
                Choose your pathway and begin your caregiving training straight
                away, entirely at your own pace.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/programs"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-900 px-6 py-3.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-primary-800"
              >
                Explore Programs
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-900/30 px-6 py-3.5 text-sm font-medium text-primary-900 transition-all hover:bg-primary-900/5"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>

        {/* Main footer */}
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-100/60">
              Training aspiring caregivers to become verified, confident care
              professionals, entirely at their own pace.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: InstagramIcon, href: SITE.socials.instagram, label: "Instagram" },
                { Icon: LinkedinIcon, href: SITE.socials.linkedin, label: "LinkedIn" },
                { Icon: FacebookIcon, href: SITE.socials.facebook, label: "Facebook" },
                { Icon: XIcon, href: SITE.socials.twitter, label: "X" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full bg-white/5 text-primary-100/80 ring-1 ring-white/10 transition-colors hover:bg-accent-500 hover:text-primary-900"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Programs" links={programLinks} />
          <FooterCol title="Company" links={companyLinks} />

          <div>
            <h4 className="font-heading text-lg text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 text-accent-400" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 text-accent-400" />
                <span>{SITE.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 text-accent-400" />
                <span>{SITE.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-primary-100/50 sm:flex-row sm:px-8">
            <p>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <p>
              Developed by{" "}
              <a
                href="https://www.circleofthreetech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary-100/80 hover:text-accent-500"
              >
                co3
              </a>
            </p>
            <p className="flex gap-4">
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="font-heading text-lg text-white">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-primary-100/60 transition-colors hover:text-accent-500">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
