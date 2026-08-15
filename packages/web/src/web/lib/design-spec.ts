export type Token = {
  name: string;
  /** Author-declared value from styles.css */
  declared: string;
  use: string;
  /** Render as a translucent swatch over a checker so alpha is visible */
  alpha?: boolean;
};

export const tokens: Token[] = [
  {
    name: "--ink",
    declared: "oklch(0.145 0.012 285)",
    use: "Fundo da página",
  },
  {
    name: "--ink-raised",
    declared: "oklch(0.205 0.014 285)",
    use: "Superfície do botão",
  },
  {
    name: "--ink-raised-hover",
    declared: "oklch(0.255 0.02 288)",
    use: "Superfície no hover",
  },
  {
    name: "--paper",
    declared: "oklch(0.97 0.004 285)",
    use: "Texto primário",
  },
  {
    name: "--paper-dim",
    declared: "oklch(0.72 0.012 285)",
    use: "Bio, labels, rodapé",
  },
  {
    name: "--violet",
    declared: "oklch(0.62 0.24 296)",
    use: "Acento — ring, borda no hover, glow",
  },
  {
    name: "--violet-soft",
    declared: "oklch(0.62 0.24 296 / 0.14)",
    use: "Glow ambiente, wash no hover",
    alpha: true,
  },
  {
    name: "--hairline",
    declared: "oklch(1 0 0 / 0.09)",
    use: "Borda do botão, divisores",
    alpha: true,
  },
];

export type TypeSpec = {
  role: string;
  size: number;
  weight: 400 | 500 | 600;
  tracking: string;
  leading?: string;
  color: "paper" | "dim";
  sample: string;
  transform?: "uppercase";
};

export const typeScale: TypeSpec[] = [
  {
    role: "Handle",
    size: 24,
    weight: 600,
    tracking: "-0.02em",
    color: "paper",
    sample: "@renatostreaming",
  },
  {
    role: "Bio",
    size: 15,
    weight: 400,
    tracking: "0",
    leading: "1.55",
    color: "dim",
    sample: "Conteúdo sobre streaming, tecnologia e análises de equipamentos.",
  },
  {
    role: "Label do botão",
    size: 16,
    weight: 500,
    tracking: "-0.01em",
    color: "paper",
    sample: "YouTube",
  },
  {
    role: "Meta do botão",
    size: 13,
    weight: 400,
    tracking: "0",
    color: "dim",
    sample: "@renatostreaming",
  },
  {
    role: "Rodapé",
    size: 12,
    weight: 400,
    tracking: "0.04em",
    color: "dim",
    sample: "Todos os canais oficiais em um só lugar.",
    transform: "uppercase",
  },
];

export type SpacingStep = {
  label: string;
  px: number;
};

export const spacing: SpacingStep[] = [
  { label: "Avatar → handle", px: 20 },
  { label: "Handle → bio", px: 10 },
  { label: "Bio → botões", px: 32 },
  { label: "Entre botões", px: 12 },
  { label: "Botões → rodapé", px: 40 },
];

export const antiPatterns = [
  {
    rejected: "Botões com gradiente roxo",
    instead: "Violeta fica só como acento e estado de interação",
  },
  {
    rejected: "Grid de cards",
    instead:
      "Uma link page é uma lista de decisão — permanece em coluna única",
  },
  {
    rejected: "Inter / Space Grotesk / Roboto",
    instead: "Outfit — mesma clareza geométrica, menos onipresente",
  },
  {
    rejected: "Mídia com autoplay, fundo animado",
    instead: "Nada compete com os links nesta variante",
  },
];

export const principles = [
  {
    title: "Regra do acento",
    body: "Violeta aparece na interação e em exatamente um glow ambiente atrás do avatar. Nunca como preenchimento de botão em repouso — isso achata a hierarquia quando todos os botões importam igualmente.",
  },
  {
    title: "Uma carga orquestrada",
    body: "Uma sequência de entrada bem coreografada vale mais que micro-interações espalhadas. Depois do load, a página fica quieta e o único movimento é resposta ao toque.",
  },
  {
    title: "Paridade de teclado",
    body: "Todo estado de hover tem equivalente em focus-visible, com ring violeta de 2px e offset de 2px. Não é opcional.",
  },
  {
    title: "Profundidade sem gradiente",
    body: "A profundidade vem de um glow radial suave e de uma camada de ruído a 3.5% — não de gradientes em cards. O ruído também mata o banding em telas OLED.",
  },
];
