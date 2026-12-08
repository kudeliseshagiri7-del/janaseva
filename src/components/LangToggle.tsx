import { useLang, type LangMode } from "@/lib/lang";

export function LangToggle() {
  const { mode, setMode } = useLang();

  const opt = (m: LangMode, label: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
        mode === m
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border bg-card p-1 shadow-sm"
      role="group"
      aria-label="Language / భాష"
    >
      {opt("te", "తెలుగు")}
      {opt("en", "English")}
    </div>
  );
}
