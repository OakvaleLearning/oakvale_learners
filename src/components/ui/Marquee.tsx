import { cn } from "@/lib/utils";

/**
 * Infinite horizontal ticker. `band` renders the lime strip
 * ("Top Class Company · Advanced Search · …") used between sections.
 */
export function Marquee({
  items,
  className,
  dark = false,
  band = false,
}: {
  items: string[];
  className?: string;
  dark?: boolean;
  band?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden",
        band && "bg-accent-500 py-3",
        className
      )}
    >
      <div className="flex shrink-0 animate-marquee items-center gap-6 pr-6 group-hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={cn(
              "flex items-center gap-6 whitespace-nowrap",
              band
                ? "font-heading text-lg text-primary-900 sm:text-xl"
                : "text-lg font-medium tracking-wide",
              !band && (dark ? "text-white/80" : "text-ink-500")
            )}
          >
            {item}
            <span
              className={cn(
                "size-1.5 rounded-full",
                band ? "bg-primary-900" : dark ? "bg-accent-400" : "bg-primary-700"
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
