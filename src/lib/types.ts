export type ProjectCategory = "web" | "ai" | "data";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: "Web Dev",
  ai: "AI & ML",
  data: "Data & Otomasi",
};

export interface Project {
  id: string;
  slug: string | null;
  category: ProjectCategory;
  category_label: string;
  title: string;
  summary: string;
  detail: string;
  stack_short: string;
  stack_full: string;
  image_url: string | null;
  sort_order: number;
  published: boolean;
}

export interface Experience {
  id: string;
  kind: "work" | "education";
  period: string;
  place: string | null;
  title: string;
  organization: string;
  description: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  icon: string;
  sort_order: number;
  published: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  items: string[];
  sort_order: number;
}

export interface SiteSettings {
  name: string;
  role: string;
  location: string;
  availability: string;
  intro: string;
  email: string;
  linkedin: string;
  profile_image_url: string | null;
}

export interface PortfolioData {
  settings: SiteSettings;
  projects: Project[];
  experiences: Experience[];
  certifications: Certification[];
  skillGroups: SkillGroup[];
}
