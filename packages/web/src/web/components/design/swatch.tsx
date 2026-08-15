import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Token } from "../../lib/design-spec";

/**
 * Reads the token's *computed* value off the live document, so the page always
 * reports what the browser actually resolved — not a hand-copied string.
 */
function useComputedToken(name: string) {
  const [value, setValue] = useState<string | null>(null);

  useEffect(() => {
    const resolved = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    setValue(resolved || null);
  }, [name]);

  return value;
}

export function Swatch({ token }: { token: Token }) {
  const computed = useComputedToken(token.name);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`var(${token.name})`);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group flex w-full items-center gap-4 rounded-xl border border-hairline bg-ink-raised/60 p-3 text-left transition-colors duration-200 hover:border-violet/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
      title={`Copiar var(${token.name})`}
    >
      <span
        className="relative size-12 flex-shrink-0 overflow-hidden rounded-lg border border-hairline"
        style={
          token.alpha
            ? {
                backgroundImage:
                  "linear-gradient(45deg, oklch(0.30 0 0) 25%, transparent 25%, transparent 75%, oklch(0.30 0 0) 75%), linear-gradient(45deg, oklch(0.30 0 0) 25%, transparent 25%, transparent 75%, oklch(0.30 0 0) 75%)",
                backgroundSize: "10px 10px",
                backgroundPosition: "0 0, 5px 5px",
              }
            : undefined
        }
      >
        <span
          className="absolute inset-0"
          style={{ backgroundColor: `var(${token.name})` }}
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <code className="truncate font-mono text-[13px] text-paper">
            {token.name}
          </code>
          {copied ? (
            <Check size={12} className="flex-shrink-0 text-violet" aria-hidden />
          ) : (
            <Copy
              size={12}
              className="flex-shrink-0 text-paper-dim/0 transition-colors duration-200 group-hover:text-paper-dim"
              aria-hidden
            />
          )}
        </span>
        <span className="mt-0.5 block truncate font-mono text-[11px] text-paper-dim">
          {computed ?? token.declared}
        </span>
        <span className="mt-1 block text-[12px] text-paper-dim/80">
          {token.use}
        </span>
      </span>
    </button>
  );
}
