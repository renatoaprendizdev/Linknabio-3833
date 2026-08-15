import { useEffect, useState } from "react";
import { ArrowLeft, MousePointer2, X } from "lucide-react";
import { Link } from "wouter";
import {
  antiPatterns,
  principles,
  spacing,
  tokens,
  typeScale,
} from "../lib/design-spec";
import { Section } from "../components/design/section";
import { Swatch } from "../components/design/swatch";
import { LivePreview } from "../components/design/live-preview";
import { LinkButton } from "../components/link-button";
import { links } from "../lib/links";

const NAV = [
  { id: "direcao", label: "Direção" },
  { id: "cor", label: "Cor" },
  { id: "tipografia", label: "Tipografia" },
  { id: "ritmo", label: "Ritmo" },
  { id: "componentes", label: "Componentes" },
  { id: "movimento", label: "Movimento" },
  { id: "principios", label: "Princípios" },
  { id: "rejeitado", label: "Rejeitado" },
];

function StickyNav() {
  const [active, setActive] = useState(NAV[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-72px 0px -70% 0px", threshold: 0 },
    );

    for (const item of NAV) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Seções"
      className="sticky top-0 z-20 -mx-5 mb-2 border-b border-hairline bg-ink/85 px-5 backdrop-blur-md"
    >
      <ul className="flex snap-x gap-1 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NAV.map((item) => (
          <li key={item.id} className="flex-shrink-0 snap-start">
            <a
              href={`#${item.id}`}
              className={`block rounded-lg px-3 py-1.5 text-[13px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                active === item.id
                  ? "bg-violet/15 text-paper"
                  : "text-paper-dim hover:text-paper"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-hairline py-2.5 last:border-b-0">
      <span className="text-[14px] text-paper-dim">{label}</span>
      <code className="text-right font-mono text-[12px] text-paper">
        {value}
      </code>
    </div>
  );
}

export default function DesignPage() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="page-shell">
      <div className="mx-auto w-full max-w-[68rem] px-5 pb-24">
        {/* Masthead */}
        <header className="pt-12 md:pt-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] text-paper-dim transition-colors duration-200 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          >
            <ArrowLeft size={14} aria-hidden />
            Voltar para a página
          </Link>

          <p className="mt-10 font-mono text-[12px] uppercase tracking-[0.14em] text-violet">
            Especificação de design
          </p>
          <h1 className="mt-3 max-w-[24ch] text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-paper md:text-[56px]">
            renatostreaming — link in bio
          </h1>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-paper-dim md:text-[17px]">
            O sistema que define a página: tokens, escala tipográfica, ritmo
            vertical e movimento. Esta página consome os mesmos tokens que
            documenta — mude um valor no CSS e os swatches abaixo mudam com ele.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 font-mono text-[11px] text-paper-dim">
            {["Dark only", "Outfit", "Mobile-first 390px", "Violeta como acento"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-hairline px-2.5 py-1.5"
                >
                  {chip}
                </span>
              ),
            )}
          </div>
        </header>

        <div className="mt-12">
          <StickyNav />
        </div>

        {/* 01 — Direction */}
        <Section
          id="direcao"
          index="01"
          title="Direção"
          lede="Página única, mobile-first, escura e calma. Nada de decoração que compita com os links — tudo cabe acima da dobra num viewport de 390 × 844."
        >
          <div className="grid items-start gap-8 md:grid-cols-2 md:gap-14">
            <div className="space-y-6">
              <p className="text-[15px] leading-[1.7] text-paper-dim">
                Referência de estilo:{" "}
                <span className="text-paper">botões empilhados minimalistas</span>{" "}
                — bloco de perfil, bio de uma linha, quatro botões idênticos de
                largura total, rodapé. A profundidade vem de um glow radial
                violeta suave com ruído, não de gradientes em cards.
              </p>
              <div className="rounded-xl border border-violet/25 bg-violet/[0.07] p-5">
                <p className="text-[13px] uppercase tracking-[0.08em] text-violet">
                  Decisão central
                </p>
                <p className="mt-3 text-[15px] leading-[1.65] text-paper">
                  Quando todos os links têm peso igual, nenhum recebe destaque
                  visual. A hierarquia vem da ordem, não da cor.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-ink-raised/60 p-5">
              <SpecRow label="Viewport alvo" value="390 × 844" />
              <SpecRow label="Estrutura" value="Coluna única, 26rem" />
              <SpecRow label="Modo de cor" value="Dark only" />
              <SpecRow label="Família" value="Outfit 400 / 500 / 600" />
              <SpecRow label="Idioma" value="PT-BR, tom profissional" />
              <SpecRow label="Links" value="4 · redes sociais" />
            </div>
          </div>
        </Section>

        {/* 02 — Color */}
        <Section
          id="cor"
          index="02"
          title="Cor"
          lede="Somente dark. Base quase preta, violeta como acento em foco, hover e um único glow ambiente. Clique num swatch para copiar o token."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tokens.map((token) => (
              <Swatch key={token.name} token={token} />
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-violet/25 bg-violet/[0.07] p-5">
            <p className="text-[13px] uppercase tracking-[0.08em] text-violet">
              Regra do acento
            </p>
            <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.65] text-paper">
              Violeta aparece na interação e em exatamente um glow atrás do
              avatar. Nunca como preenchimento de botão em repouso — isso achata
              a hierarquia quando todos os botões importam igualmente.
            </p>
          </div>
        </Section>

        {/* 03 — Typography */}
        <Section
          id="tipografia"
          index="03"
          title="Tipografia"
          lede="Outfit, sans geométrica variável, pesos 400/500/600. Escolhida em vez de Inter ou Space Grotesk: mesma clareza geométrica, muito menos onipresente."
        >
          <div className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline">
            {typeScale.map((spec) => (
              <div
                key={spec.role}
                className="grid gap-4 p-5 md:grid-cols-[13rem_1fr] md:items-baseline md:gap-8"
              >
                <div>
                  <p className="text-[14px] text-paper">{spec.role}</p>
                  <code className="mt-1 block font-mono text-[11px] text-paper-dim">
                    {spec.size}px / {spec.weight} / {spec.tracking}
                    {spec.leading ? ` / lh ${spec.leading}` : ""}
                  </code>
                </div>
                <p
                  className={
                    spec.color === "paper" ? "text-paper" : "text-paper-dim"
                  }
                  style={{
                    fontSize: `${spec.size}px`,
                    fontWeight: spec.weight,
                    letterSpacing: spec.tracking,
                    lineHeight: spec.leading ?? 1.3,
                    textTransform: spec.transform,
                  }}
                >
                  {spec.sample}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 04 — Rhythm */}
        <Section
          id="ritmo"
          index="04"
          title="Ritmo vertical"
          lede="Base de 4px, coluna única de no máximo 26rem, ciente da safe-area do iOS. As barras abaixo estão na escala real."
        >
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div className="space-y-3">
              {spacing.map((step) => (
                <div key={step.label} className="flex items-center gap-4">
                  <span className="w-[11rem] flex-shrink-0 text-[14px] text-paper-dim">
                    {step.label}
                  </span>
                  <span
                    className="h-2.5 rounded-full bg-violet/45"
                    style={{ width: `${step.px}px` }}
                    aria-hidden
                  />
                  <code className="font-mono text-[12px] text-paper">
                    {step.px}px
                  </code>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-hairline bg-ink-raised/60 p-5">
              <SpecRow label="Largura máxima" value="26rem" />
              <SpecRow label="Padding lateral" value="1.25rem" />
              <SpecRow label="Raio do botão" value="14px" />
              <SpecRow label="Altura do botão" value="64px (min)" />
              <SpecRow label="Safe area" value="env(safe-area-inset-bottom)" />
            </div>
          </div>
        </Section>

        {/* 05 — Components */}
        <Section
          id="componentes"
          index="05"
          title="Componentes"
          lede="Os botões abaixo são os componentes reais importados da página, não capturas de tela. Passe o mouse ou navegue com Tab para ver os estados."
        >
          <div className="grid gap-10 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-14">
            <div>
              <div className="flex items-center gap-2 text-[12px] text-paper-dim">
                <MousePointer2 size={13} aria-hidden />
                Interativo
              </div>
              <div className="mt-4 flex flex-col gap-3">
                {links.slice(0, 2).map((link) => (
                  <LinkButton key={link.id} link={link} delay={0} />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-[16px] font-medium text-paper">
                  Botão de link
                </h3>
                <div className="mt-3 rounded-xl border border-hairline bg-ink-raised/60 p-5">
                  <SpecRow label="Superfície" value="--ink-raised" />
                  <SpecRow label="Borda" value="1px --hairline" />
                  <SpecRow
                    label="Hover"
                    value="lift -2px · borda violeta 45%"
                  />
                  <SpecRow label="Active" value="translateY(0) scale(0.99)" />
                  <SpecRow label="Focus" value="ring violeta 2px, offset 2px" />
                  <SpecRow label="Transição" value="180ms ease-out" />
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-medium text-paper">Avatar</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-paper-dim">
                  Círculo de 88px, ring hairline de 1px mais ring violet-soft de
                  3px. Atrás dele, um glow radial de 320px a 14% — a única cor
                  ambiente da página.
                </p>
              </div>

              <div>
                <h3 className="text-[16px] font-medium text-paper">
                  Copiar link
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-paper-dim">
                  Botão fantasma, só borda hairline. Troca o ícone por um check
                  por 1,6s. Sem toast — a troca de ícone é a confirmação.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* 06 — Motion */}
        <Section
          id="movimento"
          index="06"
          title="Movimento"
          lede="Uma carga orquestrada, e nada além disso. Depois do load a página fica quieta; o único movimento é resposta ao toque."
        >
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
            <div className="space-y-6">
              <ol className="space-y-0">
                {[
                  ["Avatar", "blur-in + scale 0.94→1", "0ms"],
                  ["Handle", "rise", "120ms"],
                  ["Bio", "rise", "180ms"],
                  ["Botões", "rise, cascata de 60ms", "260ms →"],
                  ["Copiar link", "rise", "540ms"],
                  ["Rodapé", "rise", "620ms"],
                ].map(([name, how, at]) => (
                  <li
                    key={name}
                    className="flex items-baseline justify-between gap-4 border-b border-hairline py-3 last:border-b-0"
                  >
                    <span className="text-[14px] text-paper">{name}</span>
                    <span className="flex-1 text-[13px] text-paper-dim">
                      {how}
                    </span>
                    <code className="font-mono text-[12px] text-violet">
                      {at}
                    </code>
                  </li>
                ))}
              </ol>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-hairline bg-ink-raised/60 p-5">
                  <SpecRow label="Deslocamento" value="translateY 12px → 0" />
                  <SpecRow label="Duração" value="500ms" />
                  <SpecRow label="Easing" value="cubic-bezier(.16,1,.3,1)" />
                  <SpecRow label="Stagger" value="60ms" />
                </div>

                <div
                className={`rounded-xl border p-5 ${
                  reduced
                    ? "border-violet/40 bg-violet/[0.07]"
                    : "border-hairline bg-ink-raised/60"
                }`}
              >
                <p className="text-[13px] uppercase tracking-[0.08em] text-violet">
                  prefers-reduced-motion
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-paper-dim">
                  {reduced
                    ? "Ativo neste dispositivo — os reveals colapsam para um fade de 1ms."
                    : "Inativo neste dispositivo. Quando ativo, os reveals colapsam para um fade de 1ms."}
                  </p>
                </div>
              </div>
            </div>

            <LivePreview />
          </div>
        </Section>

        {/* 07 — Principles */}
        <Section id="principios" index="07" title="Princípios">
          <div className="grid gap-4 md:grid-cols-2">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="rounded-xl border border-hairline bg-ink-raised/60 p-5"
              >
                <span className="font-mono text-[11px] text-violet">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[16px] font-medium text-paper">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-paper-dim">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 08 — Anti-patterns */}
        <Section
          id="rejeitado"
          index="08"
          title="Rejeitado"
          lede="O que foi descartado de propósito, e o que entrou no lugar."
        >
          <div className="overflow-hidden rounded-xl border border-hairline">
            {antiPatterns.map((item) => (
              <div
                key={item.rejected}
                className="grid gap-2 border-b border-hairline p-5 last:border-b-0 md:grid-cols-2 md:gap-8"
              >
                <p className="flex items-start gap-2.5 text-[15px] text-paper-dim">
                  <X
                    size={15}
                    className="mt-1 flex-shrink-0 text-destructive"
                    aria-hidden
                  />
                  <span className="line-through decoration-paper-dim/40">
                    {item.rejected}
                  </span>
                </p>
                <p className="text-[15px] leading-[1.6] text-paper md:pl-6">
                  {item.instead}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <footer className="border-t border-hairline pt-8 text-[12px] uppercase tracking-[0.06em] text-paper-dim/70">
          Fonte de verdade: design.md na raiz do projeto
        </footer>
      </div>
    </div>
  );
}
