"use client";

import { useState } from "react";

import { EMAIL, WHATSAPP } from "@/lib/contact";

const field =
  "w-full rounded-lg border border-line bg-ink px-4 py-3 text-[0.95rem] text-white placeholder:text-mute/70 outline-none transition focus:border-signal";

export function OfferForm() {
  const [v, setV] = useState({ name: "", company: "", country: "", trucks: "" });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV({ ...v, [k]: e.target.value });

  const ready = v.name.trim() && v.company.trim() && v.trucks.trim();
  const text = [
    `Trucks for sale: ${v.company}${v.country ? ` (${v.country})` : ""}`,
    "",
    v.trucks,
    "",
    v.name,
  ].join("\n");

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Trucks for sale: ${v.company}`)}&body=${encodeURIComponent(text)}`;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} placeholder="Your name" autoComplete="name" value={v.name} onChange={set("name")} />
        <input className={field} placeholder="Company" autoComplete="organization" value={v.company} onChange={set("company")} />
      </div>
      <input className={field} placeholder="Country" autoComplete="country-name" value={v.country} onChange={set("country")} />
      <textarea
        className={`${field} min-h-36 resize-y font-mono text-[0.85rem]`}
        placeholder={"Brand / model / year / km / hp, one line per truck\ne.g. 4x Volvo FH 500, 2019, 620,000 km, retarder"}
        value={v.trucks}
        onChange={set("trucks")}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={ready ? mailto : undefined}
          aria-disabled={!ready}
          className="rounded-lg bg-signal px-6 py-3.5 text-center text-sm font-semibold text-ink transition hover:brightness-110 aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          Send by email
        </a>
        <a
          href={ready ? wa : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!ready}
          className="rounded-lg border border-line px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:border-white aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          Send on WhatsApp
        </a>
      </div>
      <p className="text-xs text-mute">
        Opens your email app or WhatsApp with the list filled in. Nothing is stored on this site.
      </p>
    </form>
  );
}
