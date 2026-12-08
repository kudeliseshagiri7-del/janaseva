import { createClient } from "@supabase/supabase-js";
import { schemes as staticSchemes, type Scheme } from "./schemes";

// Short in-memory cache so thousands of visitors don't each hit the database.
let cache: { at: number; list: Scheme[] } | null = null;
const TTL = 60_000;

export async function loadAllSchemes(): Promise<Scheme[]> {
  if (cache && Date.now() - cache.at < TTL) return cache.list;
  let extra: Scheme[] = [];
  try {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const sb = createClient(process.env["SUPABASE_URL"]!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    const { data, error } = await sb
      .from("schemes")
      .select("name,telugu,level,category,category_te,benefit,benefit_te,who,who_te,url")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw error;
    extra = (data ?? []).map((r) => ({
      name: r.name, telugu: r.telugu ?? undefined, level: r.level as Scheme["level"],
      category: r.category, categoryTe: r.category_te, benefit: r.benefit, benefitTe: r.benefit_te,
      who: r.who, whoTe: r.who_te, url: r.url,
    }));
  } catch (e) {
    console.error("Loading schemes from database failed", e);
    if (cache) return cache.list;
  }
  const names = new Set(extra.map((s) => s.name.toLowerCase()));
  const list = [...extra, ...staticSchemes.filter((s) => !names.has(s.name.toLowerCase()))];
  cache = { at: Date.now(), list };
  return list;
}

export function schemesToKnowledge(list: Scheme[]) {
  return list
    .map((s) => `- [${s.level === "state" ? "AP State" : "Central"}] (${s.category}) ${s.name}${s.telugu ? ` (${s.telugu})` : ""}: ${s.benefit} Who: ${s.who} Official site: ${s.url}`)
    .join("\n");
}
