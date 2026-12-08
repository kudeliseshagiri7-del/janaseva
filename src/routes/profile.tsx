import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "My profile — JanaSeva" }, { name: "robots", content: "noindex" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { mode: lang } = useLang();
  const t = (te: string, en: string) => (lang === "te" ? te : en);
  const { user, loading } = useAuth();
  const nav = useNavigate();
  const [p, setP] = useState({ full_name: "", phone: "", district: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("full_name, phone, district").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (data) setP({ full_name: data.full_name ?? "", phone: data.phone ?? "", district: data.district ?? "" });
    });
  }, [user]);

  if (loading) return <main className="p-12 text-center">…</main>;
  if (!user) return (
    <main className="mx-auto max-w-md px-4 py-12 text-center">
      <p>{t("ప్రొఫైల్ చూడటానికి లాగిన్ అవ్వండి.", "Please log in to see your profile.")}</p>
      <Link to="/login" className="mt-4 inline-block rounded-full bg-primary px-6 py-2 text-primary-foreground">{t("లాగిన్", "Login")}</Link>
    </main>
  );

  async function save() {
    await supabase.from("profiles").upsert({ id: user!.id, ...p });
    setSaved(true);
  }
  const input = "w-full rounded-xl border bg-background px-4 py-2.5";
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div className="space-y-3 rounded-3xl border bg-card p-6">
        <h1 className="font-display text-3xl font-bold">{t("నా ప్రొఫైల్", "My profile")}</h1>
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <input className={input} placeholder={t("పూర్తి పేరు", "Full name")} value={p.full_name} onChange={(e) => { setP({ ...p, full_name: e.target.value }); setSaved(false); }} />
        <input className={input} placeholder={t("ఫోన్ నంబర్", "Phone number")} value={p.phone} onChange={(e) => { setP({ ...p, phone: e.target.value }); setSaved(false); }} />
        <input className={input} placeholder={t("జిల్లా", "District")} value={p.district} onChange={(e) => { setP({ ...p, district: e.target.value }); setSaved(false); }} />
        <Button onClick={save} className="w-full rounded-full">{saved ? t("సేవ్ అయింది ✓", "Saved ✓") : t("సేవ్ చేయండి", "Save")}</Button>
        <Button variant="outline" className="w-full rounded-full" onClick={async () => { await supabase.auth.signOut(); nav({ to: "/" }); }}>
          {t("లాగౌట్", "Log out")}
        </Button>
      </div>
    </main>
  );
}
