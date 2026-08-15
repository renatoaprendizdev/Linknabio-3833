import { Instagram, Youtube } from "lucide-react";
import type { SocialLink } from "../lib/links";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const;

function TikTokGlyph() {
  return (
    <svg {...iconProps}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.85-2.48V9.78a5.68 5.68 0 1 0 4.94 5.63V8.87a7.35 7.35 0 0 0 4.3 1.38V7.16a4.29 4.29 0 0 1-3.24-1.34Z" />
    </svg>
  );
}

function XGlyph() {
  return (
    <svg {...iconProps}>
      <path d="M18.9 2.5h3.37l-7.36 8.41 8.66 11.45h-6.79l-5.31-6.95-6.08 6.95H1.99l7.87-8.99L1.55 2.5h6.96l4.96 6.56L18.9 2.5Zm-1.18 17.84h1.87L6.44 4.42H4.43l13.29 15.92Z" />
    </svg>
  );
}

export function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  if (icon === "youtube") return <Youtube size={20} aria-hidden />;
  if (icon === "instagram") return <Instagram size={20} aria-hidden />;
  if (icon === "tiktok") return <TikTokGlyph />;
  return <XGlyph />;
}
