import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between bg-[#f5f2ec] border-b border-[#d4cfc5] px-8 md:px-16">
      <Link href="/" className="font-heading text-[2.1rem] tracking-[0.05em] text-[#0e0e0e] leading-none">
        Parc<span className="text-[#e8c84a]">.</span>Export
      </Link>
      <Link
        href="#contact"
        className="font-sans text-[0.8rem] font-medium tracking-[0.12em] text-[#0e0e0e] uppercase border-b border-[#0e0e0e] pb-0.5 hover:text-[#6b6b6b] hover:border-[#6b6b6b] transition-colors"
      >
        Nous contacter
      </Link>
    </header>
  );
}
