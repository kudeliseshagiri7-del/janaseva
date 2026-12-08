import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/lib/services";
import { Bi, BiInline } from "@/lib/lang";
import { LangToggle } from "@/components/LangToggle";

const LEADERS = [
  { img: "/ap_chief_minister_portrait.jpg", te: "శ్రీ నారా చంద్రబాబు నాయుడు", en: "Sri N. Chandrababu Naidu", roleTe: "ముఖ్యమంత్రి, ఆంధ్రప్రదేశ్", roleEn: "Chief Minister, Andhra Pradesh" },
  { img: "/prime_minister_portrait.jpg", te: "శ్రీ నరేంద్ర మోదీ", en: "Sri Narendra Modi", roleTe: "ప్రధానమంత్రి, భారత ప్రభుత్వం", roleEn: "Prime Minister, Government of India" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JanaSeva — Help with government services" },
      { name: "description", content: "JanaSeva helps people understand and apply for government services, with Budugu AI in Telugu and English." },
      { property: "og:title", content: "JanaSeva — Help with government services" },
      { property: "og:description", content: "Ask Budugu in Telugu or English and get guided through services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <section className="border-b bg-linear-to-r from-primary/10 via-card/60 to-budugu-amber/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 px-4 pt-5 sm:gap-8">
          {LEADERS.map((l) => (
            <div key={l.en} className="flex items-center gap-3 rounded-full border bg-card/80 py-2 pr-5 pl-2 shadow-sm">
              <img src={l.img} alt={l.en} width={96} height={120} loading="eager" className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-primary/45" />
              <div className="min-w-0">
                <p className="font-display text-base font-bold sm:text-lg"><BiInline te={l.te} en={l.en} /></p>
                <p className="text-xs text-muted-foreground sm:text-sm"><BiInline te={l.roleTe} en={l.roleEn} /></p>
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto max-w-6xl px-4 py-2 text-center text-[11px] text-muted-foreground">
          <BiInline
            te="జనసేవ ఒక సామాజిక సహాయ కేంద్రం; ఇది అధికారిక ప్రభుత్వ వెబ్‌సైట్ కాదు. ఫోటోలు: వికీమీడియా కామన్స్."
            en="JanaSeva is a community help desk, not an official government website. Photos: Wikimedia Commons."
          />
        </p>
      </section>
      <section className="kolam-bg">
        <div className="mx-auto max-w-3xl px-4 pt-10 pb-10 sm:pt-16 md:pt-24 md:pb-14">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-xl text-primary">
                <BiInline te="ప్రజల కోసం, ప్రజల సేవ" en="For the people, the people's service" />
              </p>
              <LangToggle />
            </div>
            <h1 className="mt-2 font-display text-4xl leading-tight font-bold break-words sm:text-5xl md:text-6xl">
              <Bi te="ప్రభుత్వ సేవలు, సులభంగా అర్థమయ్యేలా." en="Government services, explained simply." subClassName="text-[0.6em] font-semibold opacity-60" />
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              <Bi
                te="జనసేవ ధృవీకరణ పత్రాలు, పెన్షన్లు, ఫారాల దరఖాస్తుల్లో మీకు మార్గదర్శనం చేస్తుంది — మా చిన్న సహాయకుడు బుడుగు మీ ప్రశ్నలకు తెలుగులోనో ఇంగ్లీషులోనో, మాటల ద్వారా లేదా టైప్ చేసినా సమాధానం చెబుతాడు."
                en="JanaSeva guides you through certificates, pensions and forms — and our little helper Budugu answers your questions in Telugu or English, by text or voice."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-(--shadow-budugu)">
                <BiInline te="సేవలను చూడండి" en="Explore services" />
              </Link>
              <Link to="/about" className="rounded-full border-2 border-foreground px-6 py-3 font-semibold">
                <BiInline te="ఎలా పనిచేస్తుంది" en="How it works" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-bold">
          <Bi te="ప్రసిద్ధ సేవలు" en="Popular services" subClassName="text-[0.6em] font-semibold opacity-60" />
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((s) => (
            <Link key={s.slug} to="/services" className="rounded-3xl border bg-card p-6 transition hover:-translate-y-1 hover:shadow-(--shadow-budugu)">
              <h3 className="font-display text-xl font-bold">
                <Bi te={s.telugu} en={s.name} subClassName="text-[0.8em] font-medium opacity-70" />
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <Bi te={s.summaryTe} en={s.summary} />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
