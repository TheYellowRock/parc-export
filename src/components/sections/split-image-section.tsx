const vehicleTypes = [
  "Tracteurs routiers (semi-remorques)",
  "Porteurs frigorifiques et bâchés",
  "Camions-bennes et amplirolls",
  "Véhicules spéciaux sur étude",
  "Lots mixtes acceptés",
] as const;

const eligibilityCriteria = [
  "À partir de 3 unités par opération",
  "Véhicules de 2 à 10 ans (selon état)",
  "Tout kilométrage — étude au cas par cas",
  "En état roulant ou panne mécanique",
  "Partout en France métropolitaine",
] as const;

export function SplitImageSection() {
  return (
    <section id="vehicules" className="bg-[#ede9e1] border-t border-[#d4cfc5] px-8 py-28 md:px-16">
      <div className="max-w-7xl mx-auto">
        <p className="font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#6b6b6b] mb-4">
          Véhicules recherchés
        </p>
        <h2 className="font-heading text-[clamp(2.5rem,4vw,3.8rem)] leading-none tracking-[0.02em] text-[#0e0e0e] mb-16">
          Ce que nous achetons
        </h2>
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#6b6b6b] mb-6 pb-4 border-b border-[#d4cfc5]">
              Types de véhicules
            </h3>
            <ul>
              {vehicleTypes.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-sans text-[0.95rem] text-[#2a2a2a] py-3 border-b border-[#d4cfc5] leading-[1.6]"
                >
                  <span className="w-[5px] h-[5px] bg-[#e8c84a] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#6b6b6b] mb-6 pb-4 border-b border-[#d4cfc5]">
              Critères d&apos;éligibilité
            </h3>
            <ul>
              {eligibilityCriteria.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-sans text-[0.95rem] text-[#2a2a2a] py-3 border-b border-[#d4cfc5] leading-[1.6]"
                >
                  <span className="w-[5px] h-[5px] bg-[#e8c84a] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
