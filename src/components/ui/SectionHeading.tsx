import { cn } from "@/lib/utils";
import { Reveal } from "./motion";

export function Kicker({
  children,
  className,
  dark,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em]",
        dark
          ? "border-white/25 text-accent-300"
          : "border-primary-900/60 text-primary-900",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Serif heading in the "regular words, **bold emphasis**" style.
 * Wrap the emphasised words in <strong> inside `title`.
 */
export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: {
  kicker?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {kicker && <Kicker dark={dark}>{kicker}</Kicker>}
      <h2
        className={cn(
          "heading-em max-w-3xl text-3xl font-normal leading-[1.15] sm:text-4xl md:text-[2.85rem]",
          dark ? "text-white" : "text-primary-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-[17px]",
            dark ? "text-primary-100/80" : "text-ink-500"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
