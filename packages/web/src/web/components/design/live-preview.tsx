import { useState } from "react";
import { RotateCcw } from "lucide-react";

const VIEWPORT_W = 390;
const VIEWPORT_H = 844;
const SCALE = 0.74;

/**
 * Embeds the real link page at its true target viewport (390x844) and scales it
 * down visually, so nothing reflows. Replay remounts the iframe so the load
 * orchestration plays again — the motion spec demonstrating itself rather than
 * being described. `?embed=1` hides the platform badge inside the mock only.
 */
export function LivePreview() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative overflow-hidden rounded-[2rem] border border-hairline bg-ink p-2 shadow-[0_30px_80px_-40px_oklch(0.62_0.24_296_/_0.4)]"
        style={{
          width: VIEWPORT_W * SCALE + 16,
          height: VIEWPORT_H * SCALE + 16,
        }}
      >
        <div
          className="overflow-hidden rounded-[1.6rem]"
          style={{ width: VIEWPORT_W * SCALE, height: VIEWPORT_H * SCALE }}
        >
          <iframe
            key={run}
            src="/?embed=1"
            title="Prévia ao vivo da link page"
            width={VIEWPORT_W}
            height={VIEWPORT_H}
            loading="lazy"
            className="block border-0 bg-ink"
            style={{
              transform: `scale(${SCALE})`,
              transformOrigin: "top left",
            }}
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="font-mono text-[11px] text-paper-dim">
          {VIEWPORT_W} × {VIEWPORT_H} · escala {SCALE}
        </span>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="flex items-center gap-2 rounded-xl border border-hairline px-4 py-2.5 text-[13px] text-paper-dim transition-colors duration-200 hover:border-violet/45 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
        >
          <RotateCcw size={14} aria-hidden />
          Rodar a sequência de entrada
        </button>
      </div>
    </div>
  );
}
