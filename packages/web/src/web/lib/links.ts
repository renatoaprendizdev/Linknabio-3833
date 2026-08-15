export type SocialLink = {
  id: string;
  /** Platform name shown as the button label */
  label: string;
  /** Handle / secondary line under the label */
  handle: string;
  /** Destination — replace the placeholder with the real profile URL */
  url: string;
  /** Platform brand color, used as a tinted icon chip */
  brand: string;
  icon: "youtube" | "instagram" | "tiktok" | "x";
};

/**
 * Edit this array to change the page.
 * Order = priority on screen. First item is the primary destination.
 */
export const profile = {
  name: "renatostreaming",
  handle: "@renatostreaming",
  bio: "Conteúdo sobre streaming, tecnologia e análises de equipamentos.",
  avatar: "/images/avatar.png",
  footerNote: "Todos os canais oficiais em um só lugar.",
};

export const links: SocialLink[] = [
  {
    id: "youtube",
    label: "YouTube",
    handle: "@renatostreaming",
    url: "https://youtube.com/@renatostreaming",
    brand: "oklch(0.62 0.24 22)",
    icon: "youtube",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@renatostreaming",
    url: "https://instagram.com/renatostreaming",
    brand: "oklch(0.66 0.23 350)",
    icon: "instagram",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@renatostreaming",
    url: "https://tiktok.com/@renatostreaming",
    brand: "oklch(0.78 0.16 195)",
    icon: "tiktok",
  },
  {
    id: "x",
    label: "X",
    handle: "@renatostreaming",
    url: "https://x.com/renatostreaming",
    brand: "oklch(0.85 0.005 285)",
    icon: "x",
  },
];
