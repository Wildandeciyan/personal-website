import type { SkillGroup } from "@/lib/types";

export default function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="keahlian" className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section md:py-section-lg border-b border-outline-variant">
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
        <span className="font-label text-label-md text-cyan-accent">TECH STACK</span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Keahlian &amp; Teknologi</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {groups.map((g) => (
          <div key={g.id} className="p-gutter-lg card flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 icon-box">
                <span className="material-symbols-outlined text-cyan-accent" aria-hidden="true">{g.icon}</span>
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {g.items.map((s) => (
                <span key={s} className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-cyan-accent transition-colors duration-state-change font-label text-label-md">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
