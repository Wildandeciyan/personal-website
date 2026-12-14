import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <span className="font-label text-label-md text-outline">© {new Date().getFullYear()} {site.name}</span>
        <span className="font-label text-label-sm text-outline">Dibangun dengan Next.js &amp; Supabase</span>
      </div>
    </footer>
  );
}
