import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type LangMode = "te" | "en";

const LangCtx = createContext<{ mode: LangMode; setMode: (m: LangMode) => void }>({
  mode: "te",
  setMode: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<LangMode>("te");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("janaseva-lang");
      if (saved === "en" || saved === "te") setMode(saved);
    } catch {
      // storage unavailable — keep default
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("janaseva-lang", mode);
    } catch {
      // storage unavailable — ignore
    }
  }, [mode]);
  return <LangCtx.Provider value={{ mode, setMode }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  return useContext(LangCtx);
}

/** Bilingual text: the chosen language first, the other one smaller underneath. */
export function Bi({
  te,
  en,
  className = "",
  subClassName: _sub = "",
}: {
  te: ReactNode;
  en: ReactNode;
  className?: string;
  subClassName?: string;
}) {
  const { mode } = useLang();
  const primary = mode === "te" ? te : en;
  return (
    <span className={className}>
      <span className="block">{primary}</span>
    </span>
  );
}

/** Bilingual text on one line: primary · secondary */
export function BiInline({ te, en, className = "" }: { te: ReactNode; en: ReactNode; className?: string }) {
  const { mode } = useLang();
  const primary = mode === "te" ? te : en;
  return (
    <span className={className}>
      {primary}
    </span>
  );
}
