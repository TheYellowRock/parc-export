const steps = [
  {
    n: "01",
    title: "Envoyez votre parc",
    body: "Modèles, années, kilométrage, état général. Un email ou ce formulaire suffit.",
  },
  {
    n: "02",
    title: "Recevez une offre ferme",
    body: "Sous 48 heures ouvrées, sans engagement de votre côté.",
  },
  {
    n: "03",
    title: "Transaction & enlèvement",
    body: "Signature, virement, reprise logistique. Nous gérons tout.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="processus"
      className="bg-white px-8 py-32 md:px-16 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-16 font-sans text-xs tracking-[0.3em] text-[#0a0a0a] uppercase">
          Processus
        </p>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-heading max-w-sm text-6xl leading-none tracking-wide text-[#0a0a0a] uppercase md:text-7xl">
              Trois étapes. Pas une de plus.
            </h2>
          </div>
          <div>
            {steps.map((step, i) => (
              <div
                key={step.n}
                className={`relative border-[#e5e5e5] pt-10 pb-14 ${i > 0 ? "border-t" : ""}`}
              >
                <div className="relative min-h-[7rem]">
                  <span className="font-heading pointer-events-none absolute -top-2 left-0 text-8xl leading-none text-[#e5e5e5] select-none">
                    {step.n}
                  </span>
                  <div className="relative z-10 pl-4 pt-10 md:pl-8">
                    <h3 className="font-sans text-2xl font-semibold text-[#0a0a0a]">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-[#444444]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
