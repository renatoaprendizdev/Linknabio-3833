import { ChevronRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { SocialLink } from "../lib/links";
import { SocialIcon } from "./social-icon";

type Props = {
  link: SocialLink;
  delay: number;
};

export function LinkButton({ link, delay }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer me"
      className="link-row reveal"
      style={
        { "--brand": link.brand, "--delay": `${delay}ms` } as CSSProperties
      }
    >
      <span className="link-icon">
        <SocialIcon icon={link.icon} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-[16px] font-medium tracking-[-0.01em] text-paper">
          {link.label}
        </span>
        <span className="block truncate text-[13px] text-paper-dim">
          {link.handle}
        </span>
      </span>

      <ChevronRight
        size={16}
        className="chevron flex-shrink-0 text-paper-dim"
        aria-hidden
      />
    </a>
  );
}
