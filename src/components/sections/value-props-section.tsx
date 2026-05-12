const cards = [
  {
    n: "01",
    title: "Achat direct",
    body: "Vous traitez avec l'acheteur final. Aucun courtier entre vous et la transaction.",
  },
  {
    n: "02",
    title: "Volume accepté",
    body: "De 10 à 50 véhicules par opération. Flottes homogènes ou mixtes, kilométrage élevé accepté.",
  },
  {
    n: "03",
    title: "Offre sous 48h",
    body: "Envoyez votre liste. Nous analysons, nous revenons avec une offre ferme. Pas de négociation interminable.",
  },
] as const;

export function ValuePropsSection() {
  return (
    <section className="bg-[#0a0a0a] px-8 py-32 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-16 font-sans text-xs tracking-[0.3em] text-[#F5C400] uppercase">
          Pourquoi Parc Export
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.n}
              className="border border-[#222222] bg-transparent p-10"
            >
              <p className="font-heading text-6xl text-[#F5C400]">{card.n}</p>
              <h3 className="mt-4 font-sans text-xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-[#888888]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
