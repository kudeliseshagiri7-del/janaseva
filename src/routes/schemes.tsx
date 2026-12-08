import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { getAllSchemes } from "@/lib/schemes.functions";
import { Bi, BiInline } from "@/lib/lang";

export const Route = createFileRoute("/schemes")({
  head: () => ({
    meta: [
      { title: "Government schemes in Andhra Pradesh — JanaSeva" },
      { name: "description", content: "Andhra Pradesh state and central government schemes: benefits, who can apply and official links." },
      { property: "og:title", content: "Government schemes in Andhra Pradesh — JanaSeva" },
      { property: "og:description", content: "State and central schemes for people in Andhra Pradesh." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: () => getAllSchemes(),
  errorComponent: () => (
    <main className="mx-auto max-w-6xl px-4 py-14"><p>Schemes could not load. Please refresh. / పథకాలు లోడ్ కాలేదు, రిఫ్రెష్ చేయండి.</p></main>
  ),
  notFoundComponent: () => <main className="mx-auto max-w-6xl px-4 py-14"><p>Not found</p></main>,
  component: Schemes,
});

function Schemes() {
  const schemes = Route.useLoaderData();
  const [level, setLevel] = useState<"all" | "state" | "central">("all");
  const [dept, setDept] = useState("all");
  const depts = Array.from(new Map(schemes.map((s) => [s.category, s.categoryTe])).entries());
  const list = schemes.filter((s) => (level === "all" || s.level === level) && (dept === "all" || s.category === dept));
  const tab = (v: typeof level, te: string, en: string) => (
    <button
      onClick={() => setLevel(v)}
      className={`rounded-full px-4 py-2 text-sm font-semibold ${level === v ? "bg-primary text-primary-foreground" : "bg-muted"}`}
    >
      <BiInline te={te} en={en} />
    </button>
  );
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        <Bi te="ప్రభుత్వ పథకాలు" en="Government schemes" subClassName="text-[0.6em] font-semibold opacity-60" />
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        <Bi
          te="ఆంధ్రప్రదేశ్ రాష్ట్ర, కేంద్ర పథకాలు. మొత్తాలు, నియమాలు మారుతుంటాయి — ఎప్పుడూ అధికారిక వెబ్‌సైటులోనో మీ గ్రామ/వార్డు సచివాలయంలోనో ఖచ్చితంగా తెలుసుకోండి."
          en="Andhra Pradesh state and central schemes. Amounts and rules change — always confirm on the official website or at your village/ward secretariat."
        />
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {tab("all", "అన్నీ", "All")}
        {tab("state", "ఏపీ రాష్ట్రం", "AP State")}
        {tab("central", "కేంద్రం", "Central")}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold"><BiInline te="శాఖ:" en="Department:" /></span>
        {[["all", "అన్నీ"] as [string, string], ...depts].map(([en, te]) => (
          <button
            key={en}
            onClick={() => setDept(en)}
            aria-pressed={dept === en}
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${dept === en ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}
          >
            <BiInline te={te} en={en === "all" ? "All" : en} />
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        <BiInline te={`${list.length} పథకాలు`} en={`${list.length} schemes`} />
      </p>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {list.map((s) => (
          <article key={s.name} className="flex flex-col rounded-3xl border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className={`rounded-full px-2 py-0.5 ${s.level === "state" ? "bg-secondary" : "bg-accent"}`}>
                <BiInline te={s.level === "state" ? "ఏపీ రాష్ట్రం" : "కేంద్రం"} en={s.level === "state" ? "AP State" : "Central"} />
              </span>
              <span className="rounded-full bg-muted px-2 py-0.5">
                <BiInline te={s.categoryTe} en={s.category} />
              </span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold break-words sm:text-2xl">
              <Bi te={s.telugu ?? s.name} en={s.name} subClassName="text-[0.6em] font-semibold opacity-60" />
            </h2>
            <p className="mt-2 text-sm">
              <strong><BiInline te="ప్రయోజనం" en="Benefit" />:</strong>{" "}
              <Bi te={s.benefitTe} en={s.benefit} />
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              <strong><BiInline te="అర్హులు" en="Who" />:</strong>{" "}
              <Bi te={s.whoTe} en={s.who} />
            </p>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold text-primary underline">
              <BiInline te="అధికారిక వెబ్‌సైటు" en="Official website" /> ↗
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
