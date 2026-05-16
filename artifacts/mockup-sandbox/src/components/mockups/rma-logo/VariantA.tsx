export function VariantA() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-10 p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Variant A — Shield + Wordmark</p>
      {[
        { bg: "white", border: true },
        { bg: "#0A2463", border: false },
        { bg: "#F0F4FF", border: false },
      ].map((theme, idx) => (
        <div
          key={idx}
          style={{ background: theme.bg, border: theme.border ? "1px solid #e5e7eb" : "none" }}
          className="rounded-2xl px-10 py-8 flex items-center gap-5 shadow-md"
        >
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <path d="M26 4L6 13v13c0 12 8.7 23.2 20 26 11.3-2.8 20-14 20-26V13L26 4z"
              fill={theme.bg === "#0A2463" ? "#3B82F6" : "#0A2463"} />
            <path d="M18 27l5 5 11-11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div style={{ color: theme.bg === "#0A2463" ? "white" : "#0A2463" }}
              className="font-extrabold text-2xl tracking-tight leading-none">
              RASTOGI
            </div>
            <div style={{ color: theme.bg === "#0A2463" ? "#93C5FD" : "#3B82F6" }}
              className="font-semibold text-sm tracking-[0.2em] uppercase mt-0.5">
              Medical Agency
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
