"use client";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#proyek", label: "Proyek" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#sertifikasi", label: "Sertifikasi" },
  { href: "#keahlian", label: "Keahlian" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg h-14 md:h-16 flex items-center justify-between gap-gutter-lg">
        <a href="#beranda" className="inline-flex items-center gap-gutter-sm group">
          <span className="w-8 h-8 md:w-9 md:h-9 rounded-md bg-gradient-to-br from-secondary-container via-indigo-deep to-primary-container text-on-primary-container inline-flex items-center justify-center font-headline text-title-md">
            W
          </span>
          <span className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
            {site.brand}
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a href="#kontak" className="hidden md:inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-gradient-to-r from-secondary-container via-indigo-deep to-primary-container text-on-primary-container border border-primary/30 hover:-translate-y-0.5 transition-transform duration-state-change">
            <span className="font-body text-label-lg">Hubungi Saya</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface-variant border border-outline-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{open ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Navigasi mobile" className="md:hidden px-gutter-md py-gutter-md bg-surface-container-low border-t border-outline-variant flex flex-col gap-gutter-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-gutter-xs font-body text-label-lg text-on-surface hover:text-primary">
              {l.label}
            </a>
          ))}
          <a href="#kontak" onClick={() => setOpen(false)} className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-gradient-to-r from-secondary-container via-indigo-deep to-primary-container text-on-primary-container font-body text-label-lg">
            Hubungi Saya
          </a>
        </nav>
      )}
    </header>
  );
}
