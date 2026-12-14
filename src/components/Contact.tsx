import type { SiteSettings } from "@/lib/types";

export default function Contact({ settings }: { settings: SiteSettings }) {
  return (
    <section id="kontak" className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section md:py-section-lg">
      <div className="p-gutter-lg md:p-gutter-xl rounded-xl bg-gradient-to-br from-indigo-deep/40 via-surface-container to-surface-container-low border border-primary/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <span className="font-label text-label-md text-cyan-accent">KOLABORASI &amp; REKRUTMEN</span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">Mari diskusikan proyek atau peluang kerja.</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Siap berkontribusi di bidang Data Analytics, AI Engineering, atau Web Development. Hubungi langsung via email atau LinkedIn.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <a href={`mailto:${settings.email}`} className="btn-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">mail</span>
            <span className="font-body text-label-lg">Kirim Email</span>
          </a>
          <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <span className="font-body text-label-lg">LinkedIn</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">north_east</span>
          </a>
        </div>
      </div>
    </section>
  );
}
