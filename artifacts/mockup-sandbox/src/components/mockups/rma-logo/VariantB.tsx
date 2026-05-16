export function VariantB() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-10 p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Variant B — Capsule + Wordmark</p>
      {[
        { bg: "white", border: true, accent: "#16A34A", text: "#111827" },
        { bg: "#16A34A", border: false, accent: "white", text: "white" },
        { bg: "#F0FDF4", border: false, accent: "#16A34A", text: "#111827" },
      ].map((theme, idx) => (
        <div
          key={idx}
          style={{ background: theme.bg, border: theme.border ? "1px solid #e5e7eb" : "none" }}
          className="rounded-2xl px-10 py-8 flex items-center gap-5 shadow-md"
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <rect x="6" y="18" width="32" height="8" rx="4" fill={theme.accent} opacity="0.25" />
            <ellipse cx="16" cy="22" rx="10" ry="10" fill={theme.accent} />
            <ellipse cx="28" cy="22" rx="10" ry="10" fill={theme.accent} opacity="0.5" />
            <line x1="22" y1="12" x2="22" y2="32" stroke={theme.bg === "white" || theme.bg === "#F0FDF4" ? "white" : "#16A34A"} strokeWidth="2" />
          </svg>
          <div>
            <div style={{ color: theme.text }}
              className="font-extrabold text-2xl tracking-tight leading-none">
              Rastogi Medical
            </div>
            <div style={{ color: theme.accent, opacity: theme.bg === "#16A34A" ? 0.85 : 1 }}
              className="font-medium text-xs tracking-[0.18em] uppercase mt-1">
              Agency · Pharmaceutical Distribution
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
