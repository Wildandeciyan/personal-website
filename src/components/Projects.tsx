"use client";
import { useEffect, useState } from "react";
import { CATEGORY_LABELS, type Project, type ProjectCategory } from "@/lib/types";

type Filter = "all" | ProjectCategory;
const filters: Filter[] = ["all", "web", "ai", "data"];

export default function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="proyek" className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section md:py-section-lg border-b border-outline-variant">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-primary">PORTOFOLIO DINAMIS</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Proyek Pilihan</h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Karya lintas pengembangan web, pemrosesan data spasial, dan kecerdasan buatan.
          </p>
        </div>

        <div role="tablist" aria-label="Filter kategori proyek" className="inline-flex flex-wrap gap-gutter-xs p-gutter-xs rounded-full bg-surface-container-low border border-outline-variant self-start">
          {filters.map((f) => {
            const on = f === filter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f)}
                className={`px-gutter-md py-gutter-xs rounded-full font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                  on
                    ? "bg-gradient-to-r from-secondary-container via-indigo-deep to-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                {f === "all" ? "Semua" : CATEGORY_LABELS[f]}
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="font-body text-body-md text-on-surface-variant">Belum ada proyek di kategori ini.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {visible.map((p) => (
            <article key={p.id} className="flex flex-col justify-between gap-gutter-md p-gutter-lg card hover:border-cyan-accent hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="aspect-video w-full overflow-hidden rounded-md bg-surface-container-lowest border border-outline-variant">
                  {p.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image_url} alt={`Pratinjau ${p.title}`} loading="lazy" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-indigo-deep/30 flex items-end p-gutter-lg">
                      <span className="font-label text-label-sm text-cyan-accent">{p.category_label}</span>
                    </div>
                  )}
                </div>
                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-cyan-accent">{p.category_label}</span>
                  <h3 className="font-headline text-title-lg text-on-surface">{p.title}</h3>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">{p.summary}</p>
              </div>
              <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                <span className="font-label text-label-sm text-outline">{p.stack_short}</span>
                <button type="button" onClick={() => setActive(p)} className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-secondary-container/60 text-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change cursor-pointer">
                  <span className="font-body text-label-lg">Detail</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}

      {active && (
        <div className="fixed inset-0 z-40 bg-surface-container-lowest/80 backdrop-blur-sm flex items-center justify-center p-gutter-md" onClick={(e) => e.target === e.currentTarget && setActive(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="w-full max-w-lg max-h-[90vh] overflow-y-auto p-gutter-lg card border-primary/30 flex flex-col gap-gutter-md animate-enter">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-cyan-accent">{active.category_label}</span>
                <h3 id="modal-title" className="font-headline text-headline-md text-on-surface">{active.title}</h3>
              </div>
              <button type="button" aria-label="Tutup detail proyek" onClick={() => setActive(null)} className="shrink-0 w-10 h-10 inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant border border-outline-variant hover:text-primary cursor-pointer">
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>
            <p className="font-body text-body-lg text-on-surface-variant">{active.detail}</p>
            <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline-variant">
              <span className="font-label text-label-sm text-outline">STACK &amp; METODOLOGI</span>
              <span className="font-label text-label-md text-on-surface">{active.stack_full}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
