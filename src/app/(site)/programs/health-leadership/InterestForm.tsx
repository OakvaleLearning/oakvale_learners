"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

/**
 * "Register interest" form shown while the Health Leadership programmes are not
 * yet open on the learner app. Submissions go to /api/contact, so they appear
 * under Admin → Leads with the programme in the subject.
 *
 * Links to `#register-<programme id>` preselect that programme.
 */
export function InterestForm({ programmes }: { programmes: { id: string; title: string }[] }) {
  const [programme, setProgramme] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.replace(/^#register-/, "");
      if (programmes.some((p) => p.id === id)) setProgramme(id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [programmes]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = new FormData(form);
    const chosen = programmes.find((p) => p.id === data.get("programme"));
    const lines = [
      `Programme: ${chosen?.title ?? "Not sure yet"}`,
      `WhatsApp: ${data.get("phone") || "Not given"}`,
      `Role / institution: ${data.get("role") || "Not given"}`,
    ];
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: `Health Leadership interest: ${chosen?.title ?? "Not sure yet"}`,
          message: lines.join("\n"),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "done") {
    return (
      <div className="flex items-center gap-3 rounded-3xl bg-white/10 px-6 py-5 text-white">
        <CheckCircle2 className="size-6 shrink-0 text-accent-500" />
        <p className="font-medium">
          Thank you. You&apos;re on the list, and we&apos;ll email you as soon as enrolment opens.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/45 focus:ring-2 focus:ring-accent-500";

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <input name="name" required minLength={2} placeholder="Full name" autoComplete="name" className={field} />
      <input name="email" type="email" required placeholder="Email address" autoComplete="email" className={field} />
      <input name="phone" type="tel" placeholder="WhatsApp number (optional)" autoComplete="tel" className={field} />
      <input name="role" placeholder="Role or institution (optional)" className={field} />
      <select
        name="programme"
        value={programme}
        onChange={(e) => setProgramme(e.target.value)}
        className={`${field} sm:col-span-2 [&>option]:text-primary-900`}
      >
        <option value="">Which programme? (not sure yet)</option>
        {programmes.map((p) => (
          <option key={p.id} value={p.id}>
            {p.title}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-6 py-3.5 text-sm font-semibold text-primary-900 transition-colors hover:bg-accent-400 disabled:opacity-70 sm:col-span-2"
      >
        {status === "loading" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <>
            Register my interest
            <ArrowRight className="size-4" />
          </>
        )}
      </button>
      {status === "error" && <p className="text-sm text-accent-300 sm:col-span-2">{error}</p>}
    </form>
  );
}
