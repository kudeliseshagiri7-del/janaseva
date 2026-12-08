import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Reset password — JanaSeva" }, { name: "robots", content: "noindex" }] }),
  component: ResetPage,
});

function ResetPage() {
  const { mode } = useLang();
  const t = (te: string, en: string) => (mode === "te" ? te : en);
  const nav = useNavigate();
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (pw !== pw2) { setMsg(t("రెండు పాస్‌వర్డ్‌లు సరిపోలలేదు.", "Passwords don't match.")); return; }
    setBusy(true); setMsg(null);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) setMsg(t("లింక్ గడువు ముగిసింది. మళ్ళీ ప్రయత్నించండి.", "The link expired or is invalid. Please request a new one."));
    else nav({ to: "/" });
  }

  const input = "w-full rounded-xl border bg-background px-4 py-2.5 outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={submit} className="space-y-3 rounded-3xl border bg-card p-6 shadow-(--shadow-budugu)">
        <h1 className="text-lg font-semibold">{t("కొత్త పాస్‌వర్డ్ సెట్ చేయండి", "Set a new password")}</h1>
        <input required type="password" minLength={6} className={input} placeholder={t("కొత్త పాస్‌వర్డ్", "New password")} value={pw} onChange={(e) => setPw(e.target.value)} />
        <input required type="password" minLength={6} className={input} placeholder={t("పాస్‌వర్డ్ మళ్ళీ", "Confirm password")} value={pw2} onChange={(e) => setPw2(e.target.value)} />
        <Button type="submit" disabled={busy} className="w-full rounded-full">{t("సేవ్ చేయండి", "Save password")}</Button>
        {msg && <p className="text-center text-sm text-muted-foreground">{msg}</p>}
      </form>
    </main>
  );
}
