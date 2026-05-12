import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const SPLIT_IMAGE =
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2000&q=80";

export function SplitImageSection() {
  return (
    <section className="bg-[#0a0a0a] py-32">
      <div className="grid min-h-[420px] lg:min-h-[560px] lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-0">
          <Image
            src={SPLIT_IMAGE}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div className="flex flex-col justify-center bg-[#0a0a0a] p-10 md:p-16">
          <p className="font-sans text-xs tracking-[0.3em] text-[#F5C400] uppercase">
            Ce que nous achetons
          </p>
          <h2 className="mt-4 font-heading text-5xl leading-none tracking-wide text-white uppercase">
            Tracteurs routiers, porteurs, flottes complètes.
          </h2>
          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-[#888888]">
            Volvo FH, Scania R et S, DAF XF, Mercedes Actros, MAN TGX.
            Véhicules de 2016 à 2023. Kilométrage jusqu&apos;à 1 million de km.
            Nous n&apos;avons pas peur de l&apos;usure — nous avons peur de
            perdre votre temps.
          </p>
          <div className="mt-10">
            <Button variant="cta" size="lg" nativeButton={false} render={<Link href="#contact" />}>
              Nous contacter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
