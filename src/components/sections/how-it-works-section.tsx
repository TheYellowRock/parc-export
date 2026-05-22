import type { ReactNode } from "react";

const steps: { n: string; title: string; body: ReactNode }[] = [
  {
    n: "01",
    title: "Vous nous envoyez la liste",
    body: "Modèle, année, kilométrage, état général. Un email suffit. Pas besoin de photos dans un premier temps — on travaille sur la base de vos informations.",
  },
  {
    n: "02",
    title: "Nous faisons une offre ferme",
    body: (
      <>
        Sous{" "}
        <mark className="bg-[#e8c84a] px-1 font-medium not-italic" style={{ background: "#e8c84a" }}>
          72 heures ouvrées
        </mark>
        , vous recevez une offre chiffrée, par unité. Prix du marché — parfois au-dessus selon
        l&apos;état. L&apos;offre est ferme : pas de renégociation après acceptation.
      </>
    ),
  },
  {
    n: "03",
    title: "On organise l'enlèvement",
    body: (
      <>
        Vous acceptez, nous coordonnons. Enlèvement à vos dépôts sous{" "}
        <mark className="bg-[#e8c84a] px-1 font-medium not-italic" style={{ background: "#e8c84a" }}>
          deux semaines
        </mark>
        , à notre charge. Paiement à la livraison selon les modalités convenues.
      </>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section id="processus" className="bg-[#f5f2ec] border-t border-[#d4cfc5] px-8 py-28 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-[520px] mb-20">
          <p className="font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#6b6b6b] mb-4">
            Comment ça marche
          </p>
          <h2 className="font-heading text-[clamp(2.5rem,4vw,3.8rem)] leading-none tracking-[0.02em] text-[#0e0e0e] mb-6">
            Trois étapes.<br />C&apos;est tout.
          </h2>
          <p className="font-sans text-[1rem] leading-[1.75] text-[#3a3a3a]">
            Nous avons conçu notre process pour que la cession de flotte soit aussi simple que
            possible pour vous. Pas de visite surprise, pas de rapport d&apos;expertise
            interminable, pas de délai qui s&apos;étire.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[#d4cfc5] border border-[#d4cfc5]">
          {steps.map((step) => (
            <div key={step.n} className="bg-[#f5f2ec] p-10 md:p-12">
              <p className="font-heading text-8xl leading-none text-[#d4cfc5] mb-6">{step.n}</p>
              <h3 className="font-sans text-[1rem] font-medium text-[#0e0e0e] mb-3">{step.title}</h3>
              <p className="font-sans text-[0.9rem] leading-[1.65] text-[#4a4a4a]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
