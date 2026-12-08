import { createFileRoute } from "@tanstack/react-router";
import { Bi, BiInline } from "@/lib/lang";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — JanaSeva" },
      { name: "description", content: "How JanaSeva and Budugu AI help citizens with government services." },
      { property: "og:title", content: "About — JanaSeva" },
      { property: "og:description", content: "How JanaSeva and Budugu AI work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const steps = [
    {
      n: "1",
      te: "బుడగూని అడగండి",
      en: "Ask Budugu",
      dTe: "సరైన సేవ కనుగొనడానికి తెలుగులోనో ఇంగ్లీషులోనో టైప్ చేయండి లేదా మాట్లాడండి.",
      dEn: "Type or speak in Telugu or English to find the right service.",
    },
    {
      n: "2",
      te: "మీ పత్రాలు సిద్ధం చేయండి",
      en: "Get your documents ready",
      dTe: "ప్రతి సేవకు ఖచ్చితమైన జాబితా సేవల పేజీలో చూడండి.",
      dEn: "See the exact list for each service on the Services page.",
    },
    {
      n: "3",
      te: "సాయంతో దరఖాస్తు చేయండి",
      en: "Apply with help",
      dTe: "మా స్వచ్ఛంద సేవకులు దరఖాస్తు నింపి సమర్పించడంలో సహాయం చేస్తారు.",
      dEn: "Our volunteers help you fill and submit the application.",
    },
  ];
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:py-14">
      <h1 className="font-display text-4xl font-bold">
        <Bi te="జనసేవ ఎలా పనిచేస్తుంది" en="How JanaSeva works" subClassName="text-[0.6em] font-semibold opacity-60" />
      </h1>
      <p className="mt-3 text-muted-foreground">
        <Bi
          te="జనసేవ ఒక సమాజ సహాయ కేంద్రం. మేం ధృవీకరణ పత్రాలు జారీ చేయం, దరఖాస్తులకు నిర్ణయం తీసుకోం — ప్రక్రియ అర్థం చేసుకోవడంలో సులభతరం చేస్తాం."
          en="JanaSeva is a community help desk. We don't issue certificates or decide applications — we make the process easier to understand."
        />
      </p>
      <div className="mt-10 space-y-4">
        {steps.map((s) => (
          <div key={s.n} className="flex gap-4 rounded-3xl border bg-card p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-display text-xl font-bold text-primary-foreground">{s.n}</span>
            <div>
              <h2 className="font-display text-xl font-bold">
                <BiInline te={s.te} en={s.en} />
              </h2>
              <p className="text-sm text-muted-foreground">
                <Bi te={s.dTe} en={s.dEn} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
