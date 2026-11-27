"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/#experiences", label: "Experiences" },
  { href: "/banquet", label: "Banquet Hall" },
  { href: "/#location", label: "Location" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-ink/95 backdrop-blur border-b border-line py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex flex-col leading-none text-cream">
          <span className="font-serif text-2xl tracking-wide">
            Sketch<span className="text-gold">.</span>
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.35em] text-gold-soft/80">Restaurant · Bar · Banquets</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm tracking-wide transition-colors hover:text-gold ${
                pathname === n.href ? "text-gold" : "text-cream/85"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="rounded-full border border-gold px-5 py-2 text-sm text-gold transition hover:bg-gold hover:text-ink"
          >
            Book a Table
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span className={`h-px w-6 bg-cream transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-cream transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-6 bg-cream transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 pb-6 pt-4 lg:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 text-lg text-cream/90 hover:text-gold">
              {n.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="mt-3 rounded-full bg-gold px-5 py-3 text-center font-medium text-ink">
            Book a Table
          </a>
        </nav>
      )}
    </header>
  );
}
