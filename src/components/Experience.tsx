import type { Experience } from "@/lib/types";

export default function ExperienceSection({ items }: { items: Experience[] }) {
  return (
    <section id="pengalaman" className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section md:py-section-lg border-b border-outline-variant">
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
        <span className="font-label text-label-md text-primary">REKAM JEJAK</span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Pengalaman &amp; Pendidikan</h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          Kontribusi langsung di instansi pemerintah dan lembaga riset nasional dalam pengembangan web serta otomasi data spasial.
        </p>
      </div>

      <div className="relative flex flex-col gap-gutter-xl pl-gutter-xl">
        <div aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-primary-container via-cyan-accent/60 to-outline-variant" />
        {items.map((x) => (
          <article key={x.id} className="relative flex flex-col gap-gutter-sm">
            <span aria-hidden="true" className="absolute -left-[32px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-accent to-primary-container border-2 border-surface" />
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-cyan-accent">
                  {x.period}{x.place ? ` · ${x.place}` : ""}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{x.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{x.organization}</p>
              </div>
              {x.is_active && (
                <span className="self-start px-gutter-md py-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-success">Aktif</span>
              )}
            </header>
            {x.description && <p className="font-body text-body-md text-on-surface-variant max-w-prose">{x.description}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
