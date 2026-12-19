/**
 * Data website masih dibuat kosongan (hanya nama + slot siap isi).
 * Edit semua isi bio, proyek flip-card, dan link sosmed dari file ini kapan saja.
 */

export interface ProjectSlot {
  id: string;
  number: string;
  title: string;
  tagline: string;
  backDetails: string;
  accent: "amber" | "sky" | "violet";
  url?: string;
}

export interface SocialLinkSlot {
  id: string;
  label: string;
  handle: string;
  color: "red" | "indigo" | "blue" | "teal" | "orange" | "purple";
  icon: "instagram" | "twitter" | "github" | "medium" | "linkedin" | "mail";
  url?: string;
}

export const PROFILE = {
  name: "Bagas Aryo Dananjoyo",
  subtitle: "",
  bio: "",
};

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: "project-1",
    number: "01",
    title: "Project 01",
    tagline: "Slot kosong",
    backDetails:
      "Belum diisi. Tambahkan ringkasan proyek dan link repository kamu di src/data/profile.ts.",
    accent: "amber",
  },
  {
    id: "project-2",
    number: "02",
    title: "Project 02",
    tagline: "Slot kosong",
    backDetails:
      "Belum diisi. Kamu bisa klik atau drag kartu ini untuk membalik sisi depan dan belakang.",
    accent: "sky",
  },
  {
    id: "project-3",
    number: "03",
    title: "Project 03",
    tagline: "Slot kosong",
    backDetails:
      "Belum diisi. Siap ditambahkan proyek pilihanmu kapan saja.",
    accent: "violet",
  },
];

export const SOCIAL_LINK_SLOTS: SocialLinkSlot[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "Belum diisi",
    color: "red",
    icon: "instagram",
  },
  {
    id: "twitter",
    label: "Twitter / X",
    handle: "Belum diisi",
    color: "blue",
    icon: "twitter",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "Belum diisi",
    color: "indigo",
    icon: "github",
  },
  {
    id: "medium",
    label: "Medium",
    handle: "Belum diisi",
    color: "teal",
    icon: "medium",
  },
  {
    id: "linkedin",
    label: "Other Link",
    handle: "Belum diisi",
    color: "purple",
    icon: "linkedin",
  },
  {
    id: "mail",
    label: "Email",
    handle: "Belum diisi",
    color: "orange",
    icon: "mail",
  },
];
