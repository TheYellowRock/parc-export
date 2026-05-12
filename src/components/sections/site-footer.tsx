import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#0a0a0a] px-8 py-20 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="font-heading text-4xl tracking-wide text-white uppercase">
            Parc Export
          </p>
          <a
            href="mailto:contact@parc-export.com"
            className="font-sans text-[#888888] md:text-right"
          >
            contact@parc-export.com
          </a>
        </div>
        <div className="mt-10 border-t border-[#222222]" />
        <div className="mt-8 flex flex-col gap-4 font-sans text-sm text-[#888888] md:flex-row md:justify-between">
          <p>© 2026 Parc Export — Tous droits réservés</p>
          <Link href="#" className="hover:text-white">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
