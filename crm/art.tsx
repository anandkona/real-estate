// Light building illustrations used as quiet backdrops (login, page banners,
// empty states, project cards). Pure SVG, generated from a seed.
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hashSeed = (s: string) =>
  [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

export function Skyline({
  seed = 3,
  className = "",
  towers = 11,
  windows = true,
}: {
  seed?: number;
  className?: string;
  towers?: number;
  windows?: boolean;
}) {
  const r = rng(seed);
  const W = 600,
    H = 160;
  let x = 6;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < towers && x < W - 20; i++) {
    const w = 34 + Math.round(r() * 38),
      h = 40 + Math.round(r() * 100),
      roof = r();
    const y = H - h;
    out.push(
      <g key={i}>
        <rect x={x} y={y} width={w} height={h} rx="1.5" className="b" />
        {roof > 0.7 && (
          <rect
            x={x + w / 2 - 2}
            y={y - 14}
            width="4"
            height="14"
            className="b"
          />
        )}
        {roof < 0.25 && (
          <path
            d={`M${x} ${y} L${x + w / 2} ${y - 11} L${x + w} ${y}Z`}
            className="b"
          />
        )}
        {windows &&
          Array.from({ length: Math.floor((h - 10) / 12) }).flatMap((_, row) =>
            Array.from({ length: Math.max(2, Math.floor((w - 8) / 10)) }).map(
              (__, col) =>
                r() > 0.35 ? (
                  <rect
                    key={row + "-" + col}
                    x={x + 5 + col * 10}
                    y={y + 7 + row * 12}
                    width="5"
                    height="6"
                    rx="0.8"
                    className="w"
                  />
                ) : null,
            ),
          )}
      </g>,
    );
    x += w + 4 + Math.round(r() * 8);
  }
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={"crmSky " + className}
      aria-hidden="true"
      preserveAspectRatio="xMaxYMax slice"
    >
      <line x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} className="g" />
      {out}
    </svg>
  );
}

// A small generated building for project / property cards.
export function BuildingThumb({
  seed,
  label,
  kind = "tower",
}: {
  seed: string;
  label?: string;
  kind?: "tower" | "plots" | "villa";
}) {
  const r = rng(hashSeed(seed));
  const hue = 150 + Math.round(r() * 60);
  if (kind === "plots")
    return (
      <div className="crmThumb" style={{ "--h": hue } as React.CSSProperties}>
        <svg viewBox="0 0 120 70" aria-hidden="true">
          {Array.from({ length: 3 }).flatMap((_, row) =>
            Array.from({ length: 5 }).map((__, col) => (
              <rect
                key={row + "-" + col}
                x={8 + col * 21}
                y={10 + row * 19}
                width="18"
                height="15"
                rx="1.5"
                className={r() > 0.6 ? "w" : "b"}
              />
            )),
          )}
        </svg>
        {label && <span>{label}</span>}
      </div>
    );
  const n = kind === "villa" ? 3 : 4;
  return (
    <div className="crmThumb" style={{ "--h": hue } as React.CSSProperties}>
      <svg viewBox="0 0 120 70" aria-hidden="true">
        {Array.from({ length: n }).map((_, i) => {
          const w = 20 + Math.round(r() * 12),
            h =
              kind === "villa"
                ? 18 + Math.round(r() * 8)
                : 24 + Math.round(r() * 36);
          const x = 6 + i * (108 / n) + (i % 2) * 2;
          return (
            <g key={i}>
              <rect
                x={x}
                y={70 - h}
                width={w}
                height={h}
                rx="1.5"
                className="b"
              />
              {Array.from({ length: Math.floor((h - 6) / 8) }).map((__, k) => (
                <rect
                  key={k}
                  x={x + 4}
                  y={70 - h + 5 + k * 8}
                  width={w - 8}
                  height="3"
                  rx="0.6"
                  className="w"
                />
              ))}
            </g>
          );
        })}
        <line x1="0" x2="120" y1="69.5" y2="69.5" className="g" />
      </svg>
      {label && <span>{label}</span>}
    </div>
  );
}
