import type { Certification } from "@/lib/types";

export default function Certifications({ items }: { items: Certification[] }) {
  return (
    <section id="sertifikasi" className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section md:py-section-lg border-b border-outline-variant">
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
        <span className="font-label text-label-md text-cyan-accent">KREDENSIAL RESMI</span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Catatan Sertifikasi</h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          Sertifikasi profesional dan kompetensi di bidang keamanan jaringan, analitik data, serta kemahiran bahasa Inggris.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {items.map((c) => (
          <article key={c.id} className="flex flex-col justify-between gap-gutter-md p-gutter-lg card hover:border-cyan-accent transition-colors duration-state-change h-full">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 icon-box">
                  <span className="material-symbols-outlined text-headline-md text-cyan-accent" aria-hidden="true">{c.icon}</span>
                </span>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-success">TERVERIFIKASI</span>
              </div>
              <h3 className="font-headline text-title-lg text-on-surface">{c.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{c.description}</p>
            </div>
            <span className="font-label text-label-md text-outline pt-gutter-sm border-t border-outline-variant">{c.issuer}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
