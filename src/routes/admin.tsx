import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Add schemes — JanaSeva admin" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

type Row = { id: string; name: string; level: string; category: string; published: boolean };
const fields = [
  ["name", "Scheme name (English)"], ["telugu", "Scheme name (Telugu)"],
  ["category", "Department (English)"], ["category_te", "Department (Telugu)"],
  ["benefit", "Benefit (English)"], ["benefit_te", "Benefit (Telugu)"],
  ["who", "Who can apply (English)"], ["who_te", "Who can apply (Telugu)"],
  ["url", "Official website (https://…)"],
] as const;
const empty = Object.fromEntries(fields.map(([k]) => [k, ""])) as Record<(typeof fields)[number][0], string>;

function Admin() {
  const { user, loading } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [form, setForm] = useState(empty);
  const [level, setLevel] = useState<"state" | "central">("state");
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("schemes").select("id,name,level,category,published").order("created_at", { ascending: false });
    setRows(data ?? []);
  };
  useEffect(() => {
    if (!user) return;
    supabase.rpc("has_role", { _user_id: user.id, _role: "admin" }).then(({ data }) => {
      setIsAdmin(!!data);
      if (data) load();
    });
  }, [user]);

  if (loading) return null;
  if (!user) return <main className="mx-auto max-w-md px-4 py-12 text-center"><Link to="/login" className="text-primary underline">Login / లాగిన్</Link></main>;
  if (isAdmin === null) return null;
  if (!isAdmin) return <main className="mx-auto max-w-md px-4 py-12 text-center">Only admins can add schemes. / అడ్మిన్లు మాత్రమే పథకాలు జోడించగలరు.</main>;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^https?:\/\//.test(form.url)) return setMsg("Website must start with https://");
    setBusy(true);
    const { error } = await supabase.from("schemes").insert({ ...form, telugu: form.telugu || null, level });
    setBusy(false);
    if (error) return setMsg("Could not save: " + error.message);
    setMsg("Saved! It appears on the Schemes page and in Budugu within a minute. / సేవ్ అయింది!");
    setForm(empty);
    load();
  };
  const toggle = async (r: Row) => { await supabase.from("schemes").update({ published: !r.published }).eq("id", r.id); load(); };
  const remove = async (r: Row) => { if (confirm(`Delete ${r.name}?`)) { await supabase.from("schemes").delete().eq("id", r.id); load(); } };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="font-display text-3xl font-bold">Add a new scheme / కొత్త పథకం జోడించండి</h1>
      <form onSubmit={submit} className="mt-6 grid gap-4 rounded-3xl border bg-card p-5 sm:grid-cols-2 sm:p-6">
        <label className="grid gap-1 text-sm font-semibold sm:col-span-2">Level
          <select value={level} onChange={(e) => setLevel(e.target.value as "state" | "central")} className="rounded-xl border bg-background px-3 py-2">
            <option value="state">AP State / ఏపీ రాష్ట్రం</option><option value="central">Central / కేంద్రం</option>
          </select>
        </label>
        {fields.map(([k, label]) => (
          <label key={k} className={`grid gap-1 text-sm font-semibold ${k.startsWith("benefit") || k.startsWith("who") || k === "url" ? "sm:col-span-2" : ""}`}>{label}
            <input required={k !== "telugu"} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="min-w-0 rounded-xl border bg-background px-3 py-2 font-normal" />
          </label>
        ))}
        <button disabled={busy} className="rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground sm:col-span-2">{busy ? "Saving…" : "Save scheme"}</button>
        {msg && <p className="text-sm sm:col-span-2">{msg}</p>}
      </form>
      <h2 className="mt-10 font-display text-2xl font-bold">Added schemes ({rows.length})</h2>
      <ul className="mt-4 grid gap-2">
        {rows.map((r) => (
          <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border bg-card p-3 text-sm">
            <span className="min-w-0 truncate"><strong>{r.name}</strong> · {r.level} · {r.category}</span>
            <span className="flex shrink-0 gap-2">
              <button onClick={() => toggle(r)} className="rounded-full bg-muted px-3 py-1">{r.published ? "Hide" : "Show"}</button>
              <button onClick={() => remove(r)} className="rounded-full bg-destructive px-3 py-1 text-destructive-foreground">Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
