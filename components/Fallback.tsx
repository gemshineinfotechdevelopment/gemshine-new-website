/** Lightweight CSS/SVG visual: shown while 3D loads, and permanently without WebGL. */
export default function Fallback({ variant }: { variant: "hero" | "protect" | "cta" | "orbit" | "icon" }) {
  if (variant === "cta") return <div aria-hidden className="absolute inset-0 grid-bg" />;
  if (variant === "icon") return <div aria-hidden className="absolute inset-0 m-auto h-12 w-12 rotate-45 border border-cyan/70 shadow-[0_0_24px_#0066ff]" />;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
      <g stroke="#00a3ff" strokeOpacity=".35">
        <circle cx="200" cy="200" r="150" />
        {[30, 70, 115].map((r) => <ellipse key={r} cx="200" cy="200" rx={r} ry="150" />)}
        {[40, 95].map((r) => <ellipse key={r} cx="200" cy="200" rx="150" ry={r} />)}
        <circle cx="200" cy="200" r="185" strokeDasharray="2 9" stroke="#00e5ff" />
      </g>
      {variant !== "orbit" && (
        <g stroke="#00e5ff" strokeWidth="3" strokeLinejoin="round">
          <path d="M200 108l72 28v58c0 48-29 80-72 100-43-20-72-52-72-100v-58z" fill="#0066ff" fillOpacity=".22" />
          <path d="M170 199l22 22 40-44" />
        </g>
      )}
    </svg>
  );
}
