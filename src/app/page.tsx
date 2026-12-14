import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import ExperienceSection from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getPortfolioData } from "@/lib/data";

// Dibangun ulang tiap 60 detik, dan langsung saat admin menyimpan perubahan (revalidatePath).
export const revalidate = 60;

export default async function Home() {
  const { settings, projects, experiences, certifications, skillGroups } = await getPortfolioData();
  const institutions = new Set(experiences.filter((e) => e.kind === "work").map((e) => e.organization)).size;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero
          settings={settings}
          stats={[
            { value: projects.length, label: "Proyek Inti", tone: "text-cyan-accent" },
            { value: certifications.length, label: "Sertifikasi", tone: "text-primary" },
            { value: institutions, label: "Instansi", tone: "text-primary" },
          ]}
        />
        <Projects projects={projects} />
        <ExperienceSection items={experiences} />
        <Certifications items={certifications} />
        <Skills groups={skillGroups} />
        <Contact settings={settings} />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
