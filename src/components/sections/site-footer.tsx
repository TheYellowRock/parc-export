export function SiteFooter() {
  return (
    <footer className="bg-[#f5f2ec] border-t border-[#d4cfc5] px-8 py-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-heading text-[1.5rem] tracking-[0.05em] text-[#0e0e0e] leading-none">
        Parc<span className="text-[#e8c84a]">.</span>Export
      </p>
      <p className="font-sans text-[0.75rem] text-[#6b6b6b]">
        © 2026 Parc Export — Rachat de flottes poids lourds — France métropolitaine
      </p>
    </footer>
  );
}
