import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login / Register — JanaSeva" }, { name: "description", content: "Sign in or create your JanaSeva account." }] }),
  component: LoginPage,
});

const G = () => (
  <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

function LoginPage() {
  const { mode: lang } = useLang();
  const t = (te: string, en: string) => (lang === "te" ? te : en);
  const nav = useNavigate();
  const [tab, setTab] = useState<"in" | "up">("in");
  const [f, setF] = useState({ email: "", password: "", full_name: "", phone: "", district: "" });
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const email = f.email.trim().toLowerCase();
    if (tab === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password: f.password });
      if (error && /confirm/i.test(error.message)) setMsg(t("ముందు మీ ఇమెయిల్‌లో వచ్చిన లింక్ నొక్కి ఖాతా నిర్ధారించండి.", "Please confirm your email first using the link we sent."));
      else if (error) setMsg(t("ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు. Google తో ఖాతా తెరిచి ఉంటే 'Google తో కొనసాగండి' నొక్కండి, లేదా 'పాస్‌వర్డ్ మర్చిపోయారా?' తో కొత్త పాస్‌వర్డ్ పెట్టుకోండి.", "Wrong email or password. If you signed up with Google, use 'Continue with Google', or set a new password with 'Forgot password?'."));
      else nav({ to: "/" });
    } else {
      const { error } = await supabase.auth.signUp({
        email, password: f.password,
        options: { emailRedirectTo: window.location.origin, data: { full_name: f.full_name, phone: f.phone, district: f.district } },
      });
      if (error) setMsg(error.message);
      else {
        await supabase.auth.signOut();
        setTab("in");
        setF((p) => ({ ...p, email }));
        setMsg(t("రిజిస్ట్రేషన్ పూర్తయింది! ఇప్పుడు మీ ఇమెయిల్, పాస్‌వర్డ్ ఇచ్చి లాగిన్ నొక్కండి.", "Registration done! Now enter your email and password and click Log in."));
      }
    }
    setBusy(false);
  }

  async function forgot() {
    if (!f.email) { setMsg(t("ముందు మీ ఇమెయిల్ టైప్ చేయండి.", "Enter your email first.")); return; }
    setBusy(true); setMsg(null);
    const { error } = await supabase.auth.resetPasswordForEmail(f.email.trim().toLowerCase(), { redirectTo: `${window.location.origin}/reset-password` });
    setMsg(error ? t("లింక్ పంపడం విఫలమైంది.", "Couldn't send the link.") : t("పాస్‌వర్డ్ రీసెట్ లింక్ మీ ఇమెయిల్‌కి పంపాము.", "We sent a password reset link to your email."));
    setBusy(false);
  }

  async function oauth(p: "google" | "lovable") {
    const r = await lovable.auth.signInWithOAuth(p, { redirect_uri: window.location.origin });
    if (r.error) { setMsg(t("సైన్-ఇన్ విఫలమైంది.", "Sign-in failed.")); return; }
    if (r.redirected) return;
    nav({ to: "/" });
  }

  const input = "w-full rounded-xl border bg-background px-4 py-2.5 outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border bg-card p-6 shadow-(--shadow-budugu)">
        <div className="mb-6 grid grid-cols-2 rounded-full bg-muted p-1">
          {(["in", "up"] as const).map((k) => (
            <button key={k} type="button" onClick={() => { setTab(k); setMsg(null); }}
              className={`rounded-full py-2 text-sm font-semibold ${tab === k ? "bg-primary text-primary-foreground" : ""}`}>
              {k === "in" ? t("లాగిన్", "Login") : t("రిజిస్టర్", "Register")}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-3">
          {tab === "up" && (<>
            <input required className={input} placeholder={t("పూర్తి పేరు", "Full name")} value={f.full_name} onChange={set("full_name")} />
            <input className={input} placeholder={t("ఫోన్ నంబర్", "Phone number")} value={f.phone} onChange={set("phone")} />
            <input className={input} placeholder={t("జిల్లా", "District")} value={f.district} onChange={set("district")} />
          </>)}
          <input required type="email" autoComplete="email" autoCapitalize="none" className={input} placeholder={t("ఇమెయిల్", "Email")} value={f.email} onChange={set("email")} />
          <div className="relative">
            <input required type={show ? "text" : "password"} minLength={6} autoComplete={tab === "in" ? "current-password" : "new-password"} className={`${input} pr-12`} placeholder={t("పాస్‌వర్డ్", "Password")} value={f.password} onChange={set("password")} />
            <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted-foreground">
              {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {tab === "in" && (
            <div className="text-right">
              <button type="button" onClick={forgot} disabled={busy} className="text-xs font-medium text-primary hover:underline">
                {t("పాస్‌వర్డ్ మర్చిపోయారా?", "Forgot password?")}
              </button>
            </div>
          )}
          <Button type="submit" disabled={busy} className="w-full rounded-full">
            {tab === "in" ? t("లాగిన్ అవ్వండి", "Log in") : t("ఖాతా సృష్టించండి", "Create account")}
          </Button>
        </form>
        {msg && <p className="mt-3 text-center text-sm text-muted-foreground">{msg}</p>}
        <div className="my-5 text-center text-xs text-muted-foreground">{t("లేదా", "or")}</div>
        <div className="space-y-2">
          <Button type="button" variant="outline" onClick={() => oauth("google")}
            className="w-full rounded-full border-[#747775] bg-white text-[#1F1F1F] hover:bg-white/90">
            <G />{t("Google తో కొనసాగండి", "Continue with Google")}
          </Button>
          <Button type="button" variant="outline" onClick={() => oauth("lovable")} className="w-full rounded-full">
            <LovableMark className="size-[18px]" />{t("Lovable తో కొనసాగండి", "Continue with Lovable")}
          </Button>
        </div>
      </div>
    </main>
  );
}
