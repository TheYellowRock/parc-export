export function StatementSection() {
  return (
    <section className="bg-white px-8 py-32 md:px-16 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
        <p className="font-heading max-w-5xl text-6xl leading-none tracking-wide text-[#0a0a0a] uppercase md:text-8xl">
          Nous achetons là où les autres font des promesses.
        </p>
        <div className="max-w-xl lg:justify-self-end lg:text-right">
          <p className="font-sans text-lg leading-relaxed text-[#444444]">
            Parc Export est un acheteur direct de flottes de transport.
            Pas d&apos;agence, pas d&apos;intermédiaire, pas de commission
            cachée. Vous nous présentez votre parc, nous faisons une offre.
            C&apos;est tout.
          </p>
        </div>
      </div>
    </section>
  );
}
