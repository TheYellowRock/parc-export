"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY >= window.innerHeight - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 px-8 transition-colors duration-300 md:px-16 ${
        solid ? "bg-[#0a0a0a]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1920px] items-center justify-between">
        <Link
          href="/"
          className="font-heading text-2xl tracking-[0.35em] text-white uppercase"
        >
          Parc Export
        </Link>
        <Link
          href="#contact"
          className={cn(
            buttonVariants({ variant: "cta", size: "sm" }),
            "font-sans font-semibold tracking-wide uppercase"
          )}
        >
          Obtenir une offre
        </Link>
      </div>
    </header>
  );
}
