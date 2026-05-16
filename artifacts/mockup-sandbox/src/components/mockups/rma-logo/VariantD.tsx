export function VariantD() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-10 p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Variant D — Medical Cross + Bold Stack</p>
      {[
        { bg: "white", border: true, cross: "#DC2626", text: "#111827", sub: "#6B7280" },
        { bg: "#DC2626", border: false, cross: "white", text: "white", sub: "rgba(255,255,255,0.75)" },
        { bg: "#FFF1F1", border: false, cross: "#DC2626", text: "#111827", sub: "#6B7280" },
      ].map((theme, idx) => (
        <div
          key={idx}
          style={{ background: theme.bg, border: theme.border ? "1px solid #e5e7eb" : "none" }}
          className="rounded-2xl px-10 py-8 flex items-center gap-5 shadow-md"
        >
          <div className="relative w-12 h-12 flex items-center justify-center">
            <div style={{ background: theme.cross }}
              className="absolute w-4 h-12 rounded-sm" />
            <div style={{ background: theme.cross }}
              className="absolute w-12 h-4 rounded-sm" />
          </div>
          <div className="flex flex-col">
            <div style={{ color: theme.text }}
              className="text-3xl font-black tracking-tight leading-none uppercase">
              Rastogi
            </div>
            <div style={{ color: theme.text }}
              className="text-lg font-bold tracking-widest leading-tight uppercase">
              Medical Agency
            </div>
            <div style={{ color: theme.sub }}
              className="text-[10px] tracking-[0.2em] uppercase mt-1">
              Pharmaceutical Distribution
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
