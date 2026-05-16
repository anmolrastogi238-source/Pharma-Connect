export function VariantC() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-10 p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Variant C — Monogram Crest</p>
      {[
        { bg: "white", border: true, primary: "#1E3A8A", accent: "#F59E0B" },
        { bg: "#1E3A8A", border: false, primary: "white", accent: "#F59E0B" },
        { bg: "#FEF3C7", border: false, primary: "#1E3A8A", accent: "#D97706" },
      ].map((theme, idx) => (
        <div
          key={idx}
          style={{ background: theme.bg, border: theme.border ? "1px solid #e5e7eb" : "none" }}
          className="rounded-2xl px-10 py-8 flex items-center gap-6 shadow-md"
        >
          <div style={{ border: `2.5px solid ${theme.accent}`, borderRadius: "50%" }}
            className="w-14 h-14 flex items-center justify-center relative">
            <div style={{ color: theme.primary, fontFamily: "serif" }}
              className="text-3xl font-black leading-none select-none tracking-tighter">
              RM
            </div>
            <div style={{ background: theme.accent }}
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full" />
          </div>
          <div>
            <div style={{ color: theme.primary }}
              className="font-bold text-xl tracking-wide leading-tight">
              RASTOGI MEDICAL
            </div>
            <div style={{ color: theme.accent }}
              className="font-semibold text-[10px] tracking-[0.3em] uppercase mt-1">
              Agency Est. 1990
            </div>
            <div style={{ background: theme.accent, opacity: 0.4 }}
              className="h-px w-full mt-1.5" />
            <div style={{ color: theme.primary, opacity: 0.6 }}
              className="text-[9px] tracking-widest uppercase mt-1">
              Pharmaceutical Distribution
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
