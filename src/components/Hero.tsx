import Image from "next/image";
import type { SiteSettings } from "@/lib/types";
import CopyEmailButton from "./CopyEmailButton";

interface Stat { value: number; label: string; tone: string }

export default function Hero({ stats, settings }: { stats: Stat[]; settings: SiteSettings }) {
  return (
    <section id="beranda" className="relative overflow-hidden border-b border-outline-variant">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-primary-container/25 via-accent/15 to-transparent blur-3xl animate-orb" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-gradient-to-tl from-cyan-accent/20 via-primary-container/15 to-transparent blur-3xl animate-orb delay-2" />

      <div className="relative max-w-6xl mx-auto px-gutter-md md:px-gutter-lg pt-section md:pt-section-lg pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg animate-enter">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-gradient-to-r from-secondary-container to-surface-container text-on-secondary-container border border-primary/30">
                <span className="material-symbols-outlined text-body-md text-success" aria-hidden="true">check_circle</span>
                <span className="font-label text-label-md">{settings.availability}</span>
              </span>
              <span className="font-label text-label-md text-outline">{settings.location}</span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">{settings.name}</h1>
              <p className="font-headline text-title-lg md:text-headline-md text-cyan-accent">{settings.role}</p>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">{settings.intro}</p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a href="#proyek" className="btn-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">deployed_code</span>
                <span className="font-body text-label-lg">Jelajahi Proyek</span>
              </a>
              <CopyEmailButton email={settings.email} />
            </div>
          </div>

          <div className="lg:col-span-4 animate-enter delay-1">
            <div className="p-gutter-xs rounded-xl bg-gradient-to-br from-primary-container/60 via-cyan-accent/40 to-outline-variant">
              <div className="p-gutter-lg rounded-lg bg-gradient-to-b from-surface-container to-surface-container-lowest flex flex-col gap-gutter-md">
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant relative">
                  <Image src={settings.profile_image_url || "/profile.jpg"} alt={`Foto ${settings.name}`} fill sizes="(min-width:1024px) 340px, 90vw" className="object-cover object-top" priority />
                </div>
                <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                  {stats.map((s) => (
                    <div key={s.label} className="flex flex-col">
                      <span className={`font-headline text-title-lg tabular-nums ${s.tone}`}>{s.value}</span>
                      <span className="font-label text-label-sm text-outline">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
