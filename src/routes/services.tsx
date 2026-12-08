import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/lib/services";
import { Bi, BiInline } from "@/lib/lang";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — JanaSeva" },
      { name: "description", content: "Services JanaSeva helps with, the documents you need and the steps to apply." },
      { property: "og:title", content: "Services — JanaSeva" },
      { property: "og:description", content: "Documents and steps for each JanaSeva service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-14">
      <h1 className="font-display text-4xl font-bold">
        <Bi te="మా సేవలు" en="Our services" subClassName="text-[0.6em] font-semibold opacity-60" />
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        <Bi
          te="మీరు దరఖాస్తు చేయడానికి సిద్ధం చేయడంలో మేం సహాయం చేస్తాం. అధికారిక నిర్ణయాలు ఎప్పుడూ ప్రభుత్వ శాఖే తీసుకుంటుంది."
          en="We help you prepare and apply. Official decisions are always made by the government department."
        />
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((s) => (
          <article key={s.slug} className="rounded-3xl border bg-card p-6">
            <h2 className="font-display text-2xl font-bold">
              <Bi te={s.telugu} en={s.name} subClassName="text-[0.65em] font-semibold opacity-60" />
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <Bi te={s.summaryTe} en={s.summary} />
            </p>
            <h3 className="mt-4 text-sm font-semibold">
              <BiInline te="పత్రాలు" en="Documents" />
            </h3>
            <ul className="mt-1 list-disc pl-5 text-sm">
              {s.documents.map((d, i) => (
                <li key={d}>
                  <BiInline te={s.documentsTe[i] ?? d} en={d} />
                </li>
              ))}
            </ul>
            <h3 className="mt-4 text-sm font-semibold">
              <BiInline te="దశలు" en="Steps" />
            </h3>
            <ol className="mt-1 list-decimal pl-5 text-sm">
              {s.steps.map((d, i) => (
                <li key={d}>
                  <BiInline te={s.stepsTe[i] ?? d} en={d} />
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </main>
  );
}
