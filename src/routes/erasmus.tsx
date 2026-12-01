import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { erasmusMobilities, school } from "@/lib/content";

export const Route = createFileRoute("/erasmus")({
  head: () => ({
    meta: [
      { title: `Еразъм+ · ${school.shortName}` },
      {
        name: "description",
        content:
          "Акредитация по програма „Еразъм+“ на Езикова гимназия „Пловдив“ за 2024–2027 г. и проведени мобилности.",
      },
    ],
  }),
  component: ErasmusPage,
});

function ErasmusPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Програма Еразъм+"
        title="Мобилности и акредитация"
        lede="Гимназията има акредитация в сектор „Училищно образование“ от 1 януари 2024 до 31 декември 2027 г. По нея се организират обучения на учители и ученически обмени."
      />

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:px-6 lg:grid-cols-3">
        <article className="rounded-card bg-navy p-6 text-on-navy lg:col-span-1">
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">Акредитация</p>
          <p className="mt-3 font-display text-3xl">2024–2027</p>
          <p className="mt-3 text-sm text-on-navy-muted">
            Номер, цитиран в съобщенията за подбор: 2023-1-BG01-KA120-SCH-000189422. Сертификатът е сред
            документите на сайта.
          </p>
        </article>
        <article className="rounded-card border border-line bg-card p-6 lg:col-span-2">
          <h2 className="font-display text-3xl text-ink">Как се кандидатства</h2>
          <p className="mt-3 text-muted">
            Всеки поток се обявява отделно — със срок, критерии и информационна среща. За учебната 2026/2027
            г. кандидатстването на ученици за поток 3 беше от 8 до 22 септември 2026 г. Резултатите са
            публикувани. Нов срок не се посочва тук, докато училището не го обяви.
          </p>
          <p className="mt-3 text-sm text-muted">
            Въпроси по документите:{" "}
            <a className="font-semibold text-ink underline decoration-gold underline-offset-4" href={`mailto:${school.erasmusEmail}`}>
              {school.erasmusEmail}
            </a>
            . Групата във Facebook събира обявите за проектите.
          </p>
        </article>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl text-ink">Къде са били екипите</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Подбор от отразените на сайта мобилности. Пълните текстове са в раздел „Проекти“.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {erasmusMobilities.map((item) => (
              <article key={`${item.place}-${item.when}`} className="rounded-card border border-line bg-paper p-5">
                <p className="text-xs font-semibold text-muted">
                  {item.kind} · {item.when}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ink">{item.place}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
