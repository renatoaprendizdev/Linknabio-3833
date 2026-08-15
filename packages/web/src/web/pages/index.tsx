import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { CSSProperties } from "react";
import { links, profile } from "../lib/links";
import { LinkButton } from "../components/link-button";

const BUTTONS_START = 260;
const BUTTON_STAGGER = 60;

function CopyLinkButton({ delay }: { delay: number }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="reveal mx-auto mt-4 flex items-center justify-center gap-2 rounded-xl border border-hairline px-4 py-2.5 text-[13px] text-paper-dim transition-colors duration-200 hover:border-violet/45 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      aria-live="polite"
    >
      {copied ? (
        <Check size={14} className="text-violet" aria-hidden />
      ) : (
        <Link2 size={14} aria-hidden />
      )}
      {copied ? "Link copiado" : "Copiar link da página"}
    </button>
  );
}

function Index() {
  return (
    <main className="page-shell flex flex-col items-center justify-center px-5 py-14">
      <div
        className="w-full max-w-[26rem]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {/* Profile */}
        <header className="flex flex-col items-center text-center">
          <img
            src={profile.avatar}
            alt={`Avatar de ${profile.name}`}
            width={88}
            height={88}
            className="reveal-avatar size-[88px] rounded-full object-cover ring-1 ring-hairline ring-offset-[3px] ring-offset-violet/25"
          />

          <h1
            className="reveal mt-5 text-[24px] font-semibold tracking-[-0.02em] text-paper"
            style={{ "--delay": "120ms" } as CSSProperties}
          >
            {profile.handle}
          </h1>

          <p
            className="reveal mt-2.5 max-w-[21rem] text-[15px] leading-[1.55] text-paper-dim"
            style={{ "--delay": "180ms" } as CSSProperties}
          >
            {profile.bio}
          </p>
        </header>

        {/* Links */}
        <nav aria-label="Canais oficiais" className="mt-8 flex flex-col gap-3">
          {links.map((link, index) => (
            <LinkButton
              key={link.id}
              link={link}
              delay={BUTTONS_START + index * BUTTON_STAGGER}
            />
          ))}
        </nav>

        <CopyLinkButton
          delay={BUTTONS_START + links.length * BUTTON_STAGGER + 40}
        />

        {/* Footer */}
        <footer
          className="reveal mt-10 text-center text-[12px] uppercase tracking-[0.04em] text-paper-dim/70"
          style={
            {
              "--delay": `${BUTTONS_START + links.length * BUTTON_STAGGER + 120}ms`,
            } as CSSProperties
          }
        >
          {profile.footerNote}
        </footer>
      </div>
    </main>
  );
}

export default Index;
