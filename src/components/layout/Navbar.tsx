"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ShieldCheck, LogOut, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";

interface SessionUser {
  name: string;
  role: "LEARNER" | "ADMIN";
}

export function Navbar({ user }: { user: SessionUser | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset menus when the route changes (adjust state during render).
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const linkClass = (active: boolean) =>
    cn(
      "rounded-full px-3.5 py-2 text-sm transition-colors",
      active ? "text-accent-500" : "text-white/80 hover:text-white"
    );

  const isAdmin = user?.role === "ADMIN";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-primary-700/95 shadow-lg shadow-primary-950/20 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20">
        <Logo dark scrolled={scrolled} />

        {/* Desktop nav */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            if ("children" in link && link.children) {
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn("flex items-center gap-1", linkClass(active))}
                  >
                    {link.label}
                    <ChevronDown className="size-3.5" />
                  </Link>
                  <AnimatePresence>
                    {openDropdown === link.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full w-64 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl bg-accent-100 p-2 shadow-xl shadow-primary-950/20">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-primary-900 transition-colors hover:bg-white"
                            >
                              {child.label}
                              <ArrowUpRight className="size-4 opacity-50" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }
            return (
              <li key={link.href}>
                <Link href={link.href} className={linkClass(active)}>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-accent-500"
            >
              <ShieldCheck className="size-4" />
              Admin
            </Link>
          )}
          {user && !isAdmin && (
            <form action="/api/auth/logout" method="post">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-accent-500"
              >
                <LogOut className="size-4" />
                Log out
              </button>
            </form>
          )}
          <ButtonLink href="/programs" variant="accent" size="sm" className="px-5">
            Enroll Now
          </ButtonLink>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-xl text-white hover:bg-white/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-primary-700 lg:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base",
                      isActive(link.href)
                        ? "text-accent-500"
                        : "text-white/85 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                  {"children" in link && link.children && (
                    <div className="ml-4 border-l border-white/15 pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-4 py-2.5 text-sm text-white/65 hover:text-accent-500"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2 pt-3">
                {isAdmin && (
                  <ButtonLink
                    href="/admin"
                    variant="outline"
                    size="sm"
                    className="border-white/25 text-white"
                  >
                    <ShieldCheck className="size-4" />
                    Admin
                  </ButtonLink>
                )}
                {user && !isAdmin && (
                  <form action="/api/auth/logout" method="post">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white"
                    >
                      <LogOut className="size-4" />
                      Log out
                    </button>
                  </form>
                )}
                <ButtonLink href="/programs" variant="accent" size="sm">
                  Enroll Now
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
