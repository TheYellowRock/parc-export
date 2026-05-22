import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=2400&q=85";

const STATS = [
  { number: "72h", label: "Offre ferme" },
  { number: "3+", label: "Unités min." },
  { number: "0", label: "Intermédiaire" },
  { number: "2 sem.", label: "Enlèvement" },
] as const;

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Image */}
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Bottom-weighted gradient — image breathes at top, text sits cleanly at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />

      {/* All content sits directly on the gradient — one unified piece */}
      <div className="relative z-10 mt-auto px-8 pb-14 md:px-16 md:pb-18">
        <div className="max-w-2xl">
          <p
            className="font-sans text-[0.7rem] font-medium tracking-[0.22em] uppercase text-white/65 mb-6"
            style={{ animation: "fadeUp 0.6s ease 0.1s both" }}
          >
            Acheteur direct — Flotte poids lourds
          </p>

          <h1
            className="font-heading text-[clamp(3.2rem,6vw,6.5rem)] leading-[0.93] tracking-[0.02em] text-white mb-7"
            style={{ animation: "fadeUp 0.6s ease 0.2s both" }}
          >
            Vous cédez.<br />
            Nous achetons.<br />
            <em className="font-serif italic text-white/60">Vite.</em>
          </h1>

          <p
            className="font-sans text-[0.95rem] leading-[1.72] text-white/78 mb-10 max-w-[460px]"
            style={{ animation: "fadeUp 0.6s ease 0.3s both" }}
          >
            Parc Export rachète les flottes de poids lourds directement aux
            transporteurs français.{" "}
            <strong className="font-medium text-white/90">
              Offre ferme sous 72h. Enlèvement sous deux semaines.
            </strong>{" "}
            Sans intermédiaire, sans dossier complexe.
          </p>

          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-12"
            style={{ animation: "fadeUp 0.6s ease 0.4s both" }}
          >
            <Link
              href="#contact"
              className="inline-block bg-[#f5f2ec] text-[#0e0e0e] font-sans text-[0.78rem] font-medium tracking-[0.15em] uppercase py-[1rem] px-8 hover:bg-white transition-colors"
            >
              Demander une offre
            </Link>
            <p className="font-sans text-[0.74rem] text-white/55 tracking-[0.04em]">
              Réponse sous 72h — aucun engagement
            </p>
          </div>

          {/* Stats — part of the composition, separated by a hairline */}
          <div
            className="border-t border-white/15 pt-6 grid grid-cols-2 sm:grid-cols-4 gap-y-5"
            style={{ animation: "fadeUp 0.6s ease 0.5s both" }}
          >
            {STATS.map((stat) => (
              <div key={stat.number}>
                <p className="font-heading text-[1.85rem] tracking-[0.04em] text-white leading-none mb-1">
                  {stat.number}
                </p>
                <p className="font-sans text-[0.63rem] text-white/58 uppercase tracking-[0.08em]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
