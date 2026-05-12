import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2400&q=80";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-8 py-20 md:px-16"
    >
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-[rgba(0,0,0,0.72)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <h1 className="font-heading leading-[0.9] tracking-wide text-white uppercase">
          <span className="block text-8xl md:text-[120px] lg:text-[160px]">
            Vous vendez
          </span>
          <span className="mt-2 block text-8xl text-[#F5C400] md:text-[120px] lg:text-[160px]">
            Votre parc ?
          </span>
        </h1>
        <p className="mt-8 max-w-2xl font-sans text-xl font-light text-white md:text-2xl">
          Reprise directe de flottes de véhicules utilitaires et tracteurs
          routiers. Sans courtier. Offre ferme sous 48h.
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button variant="cta" size="lg" nativeButton={false} render={<Link href="#contact" />}>
            Demander une offre
          </Button>
          <Button
            variant="ctaOutline"
            size="lg"
            nativeButton={false}
            render={<Link href="#processus" />}
          >
            Comment ça marche
          </Button>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-center gap-4 font-sans text-xs tracking-[0.25em] text-[#888888] uppercase sm:gap-0">
          <span>Acheteurs directs</span>
          <span className="hidden h-3 w-px bg-[#222222] sm:inline" aria-hidden />
          <span>10 à 50 unités</span>
          <span className="hidden h-3 w-px bg-[#222222] sm:inline" aria-hidden />
          <span>Paiement sécurisé</span>
        </div>
      </div>
    </section>
  );
}
