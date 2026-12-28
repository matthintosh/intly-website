"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "./brand";

const LINKS = [
  { href: "/intly#comment", label: "Comment ça marche" },
  { href: "/intly#lecture", label: "La lecture" },
  { href: "/intly#livres", label: "Les livres" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-lg-line bg-lg-bg" : "border-transparent bg-lg-bg"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Brand />

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] font-medium text-lg-muted hover:text-lg-ink">
              {l.label}
            </a>
          ))}
          <a
            href="/intly#telecharger"
            className="rounded-full bg-lg-primary px-5 py-2.5 text-[15px] font-semibold text-lg-on-primary hover:opacity-90"
          >
            Télécharger
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation principale" className="border-t border-lg-line px-5 pb-5 md:hidden">
          <ul className="flex flex-col py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block py-3 text-base font-medium" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/intly#telecharger"
            className="block rounded-full bg-lg-primary py-3.5 text-center font-semibold text-lg-on-primary"
            onClick={() => setOpen(false)}
          >
            Télécharger
          </a>
        </nav>
      )}
    </header>
  );
}
