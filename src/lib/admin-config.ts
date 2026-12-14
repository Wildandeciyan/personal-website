export type FieldType = "text" | "textarea" | "number" | "checkbox" | "select" | "lines" | "image";

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  options?: { value: string; label: string }[];
  default?: string | number | boolean;
}

export interface TableConfig {
  table: string;
  label: string;
  singular: string;
  icon: string;
  titleField: string;
  subField?: string;
  fields: Field[];
}

export const adminTables: Record<string, TableConfig> = {
  projects: {
    table: "projects",
    label: "Projects",
    singular: "project",
    icon: "deployed_code",
    titleField: "title",
    subField: "category_label",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      {
        name: "category", label: "Category (used by the filter)", type: "select", required: true,
        options: [
          { value: "web", label: "Web Dev" },
          { value: "ai", label: "AI & ML" },
          { value: "data", label: "Data & Automation" },
        ],
      },
      { name: "category_label", label: "Category label", type: "text", required: true, help: "Example: WEB DEV · BRIN RI" },
      { name: "summary", label: "Summary (shown on the card)", type: "textarea", required: true },
      { name: "detail", label: "Detailed description (shown in the popup)", type: "textarea" },
      { name: "stack_short", label: "Short stack (shown on the card)", type: "text", help: "Example: Next.js · Tailwind · NextAuth" },
      { name: "stack_full", label: "Full stack (shown in the popup)", type: "text" },
      { name: "image_url", label: "Image", type: "image", help: "Paste a URL or upload a file (max 4 MB)." },
      { name: "sort_order", label: "Order", type: "number", default: 0, help: "Lower numbers appear first." },
      { name: "published", label: "Show on the website", type: "checkbox", default: true },
    ],
  },
  experiences: {
    table: "experiences",
    label: "Experience & Education",
    singular: "experience",
    icon: "work",
    titleField: "title",
    subField: "organization",
    fields: [
      {
        name: "kind", label: "Type", type: "select", required: true,
        options: [
          { value: "work", label: "Work / internship" },
          { value: "education", label: "Education" },
        ],
      },
      { name: "title", label: "Job title / Degree", type: "text", required: true },
      { name: "organization", label: "Organization / University", type: "text", required: true },
      { name: "period", label: "Period", type: "text", required: true, help: "Example: AUG 2025 – SEP 2025" },
      { name: "place", label: "Location", type: "text", help: "Example: BANDUNG" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "is_active", label: "Mark as \"Active\"", type: "checkbox", default: false },
      { name: "sort_order", label: "Order", type: "number", default: 0 },
    ],
  },
  certifications: {
    table: "certifications",
    label: "Certifications",
    singular: "certification",
    icon: "workspace_premium",
    titleField: "title",
    subField: "issuer",
    fields: [
      { name: "title", label: "Certification name", type: "text", required: true },
      { name: "issuer", label: "Issuer", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "icon", label: "Icon", type: "text", default: "verified", help: "A Material Symbols icon name, e.g. security, analytics, translate (fonts.google.com/icons)." },
      { name: "sort_order", label: "Order", type: "number", default: 0 },
      { name: "published", label: "Show on the website", type: "checkbox", default: true },
    ],
  },
  skill_groups: {
    table: "skill_groups",
    label: "Skills",
    singular: "skill group",
    icon: "neurology",
    titleField: "title",
    fields: [
      { name: "title", label: "Group name", type: "text", required: true },
      { name: "icon", label: "Icon", type: "text", default: "code", help: "A Material Symbols icon name, e.g. neurology, code_blocks." },
      { name: "items", label: "Skills", type: "lines", help: "One skill per line." },
      { name: "sort_order", label: "Order", type: "number", default: 0 },
    ],
  },
};

/** Site settings: a single record (not a list). */
export const settingsConfig: TableConfig = {
  table: "site_settings",
  label: "Site Settings",
  singular: "site settings",
  icon: "tune",
  titleField: "name",
  fields: [
    { name: "profile_image_url", label: "Profile photo", type: "image", help: "Upload a photo (square 1:1 works best, max 4 MB). Leave empty to use the default photo." },
    { name: "name", label: "Name", type: "text", required: true },
    { name: "role", label: "Headline / role", type: "text", required: true },
    { name: "intro", label: "Short intro", type: "textarea", required: true },
    { name: "availability", label: "Availability status", type: "text", help: "Example: Open to Full-Time & Freelance" },
    { name: "location", label: "Location", type: "text" },
    { name: "email", label: "Contact email", type: "text", required: true },
    { name: "linkedin", label: "LinkedIn link", type: "text" },
  ],
};
