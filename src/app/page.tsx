import Image from "next/image";

import { OfferForm } from "@/components/offer-form";
import { EMAIL, PHONE, WHATSAPP } from "@/lib/contact";

const HERO =
  "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=2400&q=80";

const BRANDS = ["Volvo", "Scania", "DAF", "MAN", "Mercedes-Benz", "Renault Trucks"];

const SPEC = [
  { k: "Year", v: "2018+" },
  { k: "Power", v: "480 hp+" },
  { k: "Emission", v: "Euro 6" },
  { k: "Retarder", v: "Yes" },
  { k: "Type", v: "4x2 · 6x2" },
  { k: "Quantity", v: "1 to 100+" },
];

const STEPS = [
  { n: "01", t: "Send the list", d: "Brand, model, year, km, hp. One email or WhatsApp is enough." },
  { n: "02", t: "Get an offer", d: "A written price per truck. No inspection report to order." },
  { n: "03", t: "Get paid", d: "Bank transfer, before the trucks leave your yard." },
  { n: "04", t: "We collect", d: "We pick up and handle the export paperwork." },
];

const SELLERS = [
  { t: "Fleet owners", d: "Renewing tractors or downsizing." },
  { t: "Lessors & finance", d: "End-of-lease returns, sold in lots." },
  { t: "Liquidators & trustees", d: "Fast, documented sale of a whole fleet." },
  { t: "Owner-operators", d: "Retiring, or selling the business." },
];

const SHOWROOMS = [
  { c: "Jordan", x: 459, y: 264, lx: 18, ly: 4 },
  { c: "Syria", x: 463, y: 246, lx: 18, ly: -6 },
  { c: "Saudi Arabia", x: 567, y: 322, lx: -92, ly: 28 },
  { c: "Egypt", x: 412, y: 284, lx: -62, ly: 20 },
];

const ORIGINS = [
  { x: 123, y: 129 },
  { x: 207, y: 41 },
  { x: 310, y: 102 },
  { x: 63, y: 197 },
  { x: 250, y: 120 },
  { x: 170, y: 95 },
];

const wa = `https://wa.me/${WHATSAPP}`;

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#" className="flex items-center gap-2 text-[1.05rem] font-semibold tracking-tight">
            <span className="grid size-6 place-items-center rounded-md bg-signal text-[0.7rem] font-bold text-ink">P</span>
            Parc Export
          </a>
          <nav className="hidden items-center gap-8 text-sm text-mute md:flex">
            <a href="#buy" className="transition hover:text-white">What we buy</a>
            <a href="#how" className="transition hover:text-white">How it works</a>
            <a href="#export" className="transition hover:text-white">Export</a>
          </nav>
          <a
            href="#offer"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-signal"
          >
            Get an offer
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end">
        <Image src={HERO} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            <span className="pulse-dot size-1.5 rounded-full bg-signal" />
            Buying now · Europe → Middle East
          </p>
          <h1
            className="rise max-w-4xl text-[clamp(2.8rem,7.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
            style={{ animationDelay: "0.08s" }}
          >
            We buy your trucks.
            <br />
            <span className="text-white/45">We ship them east.</span>
          </h1>
          <p
            className="rise mt-7 max-w-xl text-[1.05rem] leading-relaxed text-white/75"
            style={{ animationDelay: "0.16s" }}
          >
            Direct buyer of used tractor units from European fleets, lessors and liquidators.
            Exported to our own showrooms in Jordan, Syria, Saudi Arabia and Egypt.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
            <a
              href="#offer"
              className="rounded-full bg-signal px-7 py-3.5 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              Send your truck list
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold backdrop-blur transition hover:border-white"
            >
              WhatsApp {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Brands */}
      <div className="border-y border-line bg-panel">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-3 px-5 py-6 md:px-8">
          {BRANDS.map((b) => (
            <span key={b} className="text-[1.05rem] font-semibold tracking-tight text-white/50">
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* What we buy */}
      <section id="buy" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Eyebrow>What we buy</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
              Modern tractor units.
              <br />
              <span className="text-mute">Single trucks or whole fleets.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-mute">
              Tractors come first. Rigid trucks are considered too. Trucks the European market
              marks down still have years of work ahead in the Middle East, so we can make serious
              offers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {SPEC.map((s) => (
              <div key={s.k} className="bg-ink p-6 md:p-8">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">{s.k}</p>
                <p className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-16 border-t border-line bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Four steps. No middlemen.
          </h2>
          <ol className="mt-14 grid gap-4 md:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="group rounded-2xl border border-line bg-ink p-7 transition hover:border-signal/60">
                <span className="font-mono text-sm text-signal">{s.n}</span>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-mute">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Export */}
      <section id="export" className="relative scroll-mt-16 border-t border-line">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2">
          <div>
            <Eyebrow>Export</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
              Our own showrooms.
              <br />
              <span className="text-mute">Not a broker.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-mute">
              Every truck we buy leaves the EU and is sold through our own showrooms. We are the
              end buyer, so the price you agree is the price you get.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Entity name="Land Trucks" place="Jordan" note="Showrooms in Jordan, Syria, Saudi Arabia and Egypt" />
              <Entity name="Johny Trucks" place="Poland" note="Our base inside the EU" />
            </div>
          </div>
          <RouteMap />
        </div>
      </section>

      {/* Who we buy from */}
      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
          <Eyebrow>Who we buy from</Eyebrow>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {SELLERS.map((s) => (
              <div key={s.t} className="bg-ink p-7">
                <h3 className="text-lg font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-[0.95rem] text-mute">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer */}
      <section id="offer" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Get an offer</Eyebrow>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
              Have trucks to sell?
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-mute">
              Send a short list and we reply with a price per truck. No commitment.
            </p>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              <Contact label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
              <Contact label="Phone / WhatsApp" value={PHONE} href={wa} />
            </dl>
          </div>
          <div className="rounded-3xl border border-line bg-panel p-6 md:p-10">
            <OfferForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-10 text-sm text-mute md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} Parc Export · Land Trucks (Jordan) · Johny Trucks (Poland)</p>
          <a href={`mailto:${EMAIL}`} className="transition hover:text-white">{EMAIL}</a>
        </div>
      </footer>

      {/* Mobile WhatsApp */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-ink shadow-2xl shadow-black/50 transition hover:scale-105 md:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5 0-1.2.1-3.8-1-3.2-1.4-5.2-4.6-5.4-4.8-.1-.2-1.3-1.7-1.3-3.3s.8-2.3 1.1-2.7c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.8 1.8.3.1.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
        </svg>
      </a>
    </main>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">{children}</p>
  );
}

function Entity({ name, place, note }: { name: string; place: string; note: string }) {
  return (
    <div className="rounded-2xl border border-line bg-panel/80 p-6 backdrop-blur">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">{place}</p>
      <p className="mt-2 text-xl font-semibold tracking-tight">{name}</p>
      <p className="mt-2 text-sm text-mute">{note}</p>
    </div>
  );
}

function Contact({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
      <dt className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">{label}</dt>
      <dd className="text-[1.05rem]">
        {href ? (
          <a href={href} className="transition hover:text-signal">{value}</a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

function RouteMap() {
  const from = { x: 200, y: 120 };
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-line bg-panel/60 backdrop-blur">
      <svg viewBox="30 15 600 360" className="size-full" role="img" aria-label="Trucks sourced across Europe, exported to Jordan, Syria, Saudi Arabia and Egypt">
        {ORIGINS.map((o, i) => (
          <circle key={i} cx={o.x} cy={o.y} r="3" fill="#8b8b94" />
        ))}
        <text x="50" y="235" fill="#8b8b94" fontSize="13" fontFamily="var(--font-geist-mono)" letterSpacing="2">
          SOURCED IN EUROPE
        </text>
        {SHOWROOMS.map((s) => (
          <path
            key={s.c}
            d={`M ${from.x} ${from.y} Q ${(from.x + s.x) / 2 + 40} ${Math.min(from.y, s.y) - 60} ${s.x} ${s.y}`}
            fill="none"
            stroke="#f5c400"
            strokeWidth="1.5"
            strokeOpacity="0.7"
            className="route-draw"
          />
        ))}
        <circle cx={from.x} cy={from.y} r="6" fill="#fafafa" />
        {SHOWROOMS.map((s) => (
          <g key={s.c}>
            <circle cx={s.x} cy={s.y} r="12" fill="#f5c400" opacity="0.15" className="pulse-dot" />
            <circle cx={s.x} cy={s.y} r="5" fill="#f5c400" />
            <text x={s.x + s.lx} y={s.y + s.ly} fill="#fafafa" fontSize="14" fontWeight="600" fontFamily="var(--font-geist)">
              {s.c}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
