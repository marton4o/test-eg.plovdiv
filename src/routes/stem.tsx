import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { school, stemFacts } from "@/lib/content";

export const Route = createFileRoute("/stem")({
  head: () => ({
    meta: [
      { title: `STEM · ${school.shortName}` },
      {
        name: "description",
        content:
          "Проект BG-RRP-1.015 „Училищна STEM среда“ на Езикова гимназия „Пловдив“.",
      },
    ],
  }),
  component: StemPage,
});

const pdf = "http://www.eg-plovdiv.com/upload/89115060-1.pdf";

function StemPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Науки и технологии"
        title="Училищна STEM среда"
        lede="По проект BG-RRP-1.015 гимназията изгражда STEM център и високотехнологични класни стаи, за да засили интереса към природните науки и технологиите."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stemFacts.map((fact) => (
            <div key={fact.label} className="rounded-card border border-line bg-card p-5">
              <dt className="text-xs font-semibold tracking-widest text-muted uppercase">{fact.label}</dt>
              <dd className="mt-2 font-display text-2xl text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-muted">
          Периодът на проекта е 20 септември 2024 – 10 май 2026 г. Финансирането, обявено от училището, е
          504 995,54 лв. На 29 април 2025 г. от 14:30 ч. в сградата се проведе публично информационно
          събитие.
        </p>
        <p className="mt-4">
          <a
            href={pdf}
            className="font-semibold text-ink underline decoration-gold underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            Описание на проекта (PDF)
          </a>
        </p>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <article>
            <h2 className="font-display text-3xl text-ink">Какво цели проектът</h2>
            <p className="mt-3 text-muted">
              Обявената цел е нова среда за обучение: STEM център и високотехнологични стаи, в които
              часовете по природни науки и технологии да станат по-практични. Конкретните доставки и
              приети зали се отчитат в документите към проекта, не се изброяват тук без акт за приемане.
            </p>
          </article>
          <article>
            <h2 className="font-display text-3xl text-ink">Подготовка на учителите</h2>
            <p className="mt-3 text-muted">
              Между 25 август и 1 септември 2024 г. учители от гимназията бяха на курс в Берлин за умения на
              XXI век и ИКТ инструменти в STEM — симулации, програмиране и работа с данни. Идеята е тези
              инструменти да влязат в редовните уроци.
            </p>
          </article>
        </div>
      </section>
    </SiteShell>
  );
}
