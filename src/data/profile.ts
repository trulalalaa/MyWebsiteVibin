/**
 * Data website masih dibuat kosongan dulu (hanya nama).
 * Nanti kamu bisa isi bio, daftar projects, dan links di file ini kapan saja.
 */

export interface ProjectSlot {
  id: string;
  label: string;
  title: string;
  description: string;
  url?: string;
}

export interface LinkSlot {
  id: string;
  label: string;
  placeholder: string;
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
    label: "Project 01",
    title: "Coming soon",
    description: "Slot kosong — siap diisi proyek nanti.",
  },
  {
    id: "project-2",
    label: "Project 02",
    title: "Coming soon",
    description: "Slot kosong — siap diisi proyek nanti.",
  },
  {
    id: "project-3",
    label: "Project 03",
    title: "Coming soon",
    description: "Slot kosong — siap diisi proyek nanti.",
  },
];

export const LINK_SLOTS: LinkSlot[] = [
  {
    id: "link-1",
    label: "Link 01",
    placeholder: "Belum diisi",
  },
  {
    id: "link-2",
    label: "Link 02",
    placeholder: "Belum diisi",
  },
  {
    id: "link-3",
    label: "Link 03",
    placeholder: "Belum diisi",
  },
  {
    id: "link-4",
    label: "Link 04",
    placeholder: "Belum diisi",
  },
];
