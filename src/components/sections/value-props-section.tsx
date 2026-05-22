import Image from "next/image";
import type { ReactNode } from "react";

const ROAD_IMAGE =
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2000&q=80";

const reasons: { icon: string; title: string; desc: ReactNode }[] = [
  {
    icon: "⚡",
    title: "Rapidité d'exécution",
    desc: (
      <>
        Offre sous <strong className="text-white font-normal">72h</strong>, enlèvement sous{" "}
        <strong className="text-white font-normal">deux semaines</strong>. Beaucoup de
        transporteurs perdent des semaines à attendre des offres qui ne viennent pas. Nous avons
        un process rodé et des décisions rapides.
      </>
    ),
  },
  {
    icon: "◎",
    title: "Acheteur final — zéro intermédiaire",
    desc: (
      <>
        Nous n&apos;apportons pas votre flotte à un réseau de revendeurs.{" "}
        <strong className="text-white font-normal">Nous achetons directement.</strong> Cela
        signifie moins de friction, pas de commission cachée, et une offre nette que vous pouvez
        comparer.
      </>
    ),
  },
  {
    icon: "▣",
    title: "Opération propre et documentée",
    desc: (
      <>
        Chaque cession est documentée : bon de commande, contrat de vente, certificats de
        cession conformes.{" "}
        <strong className="text-white font-normal">Aucune zone grise.</strong> Vous gardez la
        main sur chaque étape jusqu&apos;au transfert de propriété.
      </>
    ),
  },
];

export function ValuePropsSection() {
  return (
    <section
      id="pourquoi"
      className="relative bg-[#0e0e0e] border-t border-[#222222] px-8 py-28 md:px-16 overflow-hidden"
    >
      <Image
        src={ROAD_IMAGE}
        alt=""
        fill
        className="object-cover opacity-[0.05]"
        sizes="100vw"
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        <p className="font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#777] mb-4">
          Pourquoi Parc Export
        </p>
        <h2 className="font-heading text-[clamp(2.5rem,4vw,3.8rem)] leading-none tracking-[0.02em] text-white mb-16">
          Acheteur direct.<br />Pas un courtier.
        </h2>
        <div className="grid md:grid-cols-3 gap-px bg-[#2a2a2a] border border-[#2a2a2a]">
          {reasons.map((r) => (
            <div key={r.title} className="bg-[#0e0e0e] p-10 md:p-12">
              <p className="text-2xl mb-6">{r.icon}</p>
              <h3 className="font-sans text-[1rem] font-medium text-white mb-4">{r.title}</h3>
              <p className="font-sans text-[0.88rem] leading-[1.7] text-[#999]">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
