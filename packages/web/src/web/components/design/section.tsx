import type { ReactNode } from "react";

type Props = {
  id: string;
  index: string;
  title: string;
  lede?: string;
  children: ReactNode;
};

export function Section({ id, index, title, lede, children }: Props) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-hairline py-14 first:border-t-0 md:py-20"
    >
      <div className="mb-8 flex items-baseline gap-4">
        <span
          className="font-mono text-[12px] text-violet"
          aria-hidden
        >
          {index}
        </span>
        <div>
          <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-paper md:text-[32px]">
            {title}
          </h2>
          {lede ? (
            <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.6] text-paper-dim">
              {lede}
            </p>
          ) : null}
        </div>
      </div>
      {children}
    </section>
  );
}
