import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { languages, school, thirdSubjects, timeline } from "@/lib/content";

export const Route = createFileRoute("/za-nas")({
  head: () => ({
    meta: [
      { title: `За нас · ${school.shortName}` },
      {
        name: "description",
        content:
          "Профил, история и езикова подготовка на Езикова гимназия „Пловдив“ — английски и немски език от 1958 г.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="За училището"
        title="Профил, история и езици"
        lede="Общинска профилирана гимназия с интензивно обучение по английски и немски език. Основана през 1958 г. като първата гимназия с преподаване на английски в Тракия."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl text-ink">Какво е училището</h2>
          <div className="mt-4 space-y-4 text-muted">
            <p>
              Официалното име е {school.name}. В града остава позната като {school.knownAs}, защото е
              открита като смесена гимназия с преподаване на английски език. Адресът от 1976 г. е{" "}
              {school.addressLine}, {school.city}.
            </p>
            <p>
              Директор е {school.director}. Заместник-директори са {school.deputies.join(" и ")}. Код по
              НЕИСПУО: {school.schoolCode}. ЕИК: {school.eik}.
            </p>
            <p>
              Към училищния живот спадат ученическият парламент, вестник „Делта Те“, настоятелството и
              алумни асоциацията PELSA. Техните страници се поддържат на досегашния сайт.
            </p>
          </div>
        </div>
        <blockquote className="rounded-card border border-line bg-card p-6 lg:col-span-5">
          <p className="text-xs font-semibold tracking-widest text-ink uppercase">Визия</p>
          <p className="mt-3 font-display text-2xl leading-snug text-ink">{school.vision}</p>
          <footer className="mt-4 text-sm text-muted">От правилника за дейността на училището.</footer>
        </blockquote>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl text-ink">История</h2>
          <ol className="mt-8 space-y-0">
            {timeline.map((item) => (
              <li key={item.year} className="grid gap-2 border-t border-line py-6 sm:grid-cols-12">
                <p className="font-display text-3xl text-ink sm:col-span-2">{item.year}</p>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl text-ink">Езикова подготовка</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Профилът е „Чужди езици“. Първият профилиращ език е английски или немски. Третият профилиращ
          предмет се избира измежду предметите в училищния учебен план.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {languages.map((item) => (
            <article key={item.code} className="rounded-card border border-line bg-card p-5">
              <p className="font-display text-sm text-ink">{item.code}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-card border border-line bg-card p-5">
          <h3 className="font-display text-2xl text-ink">Трети профилиращ предмет</h3>
          <p className="mt-2 text-sm text-muted">
            По учебния план за 2024/2025 г. предметът по избор е един от следните:
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {thirdSubjects.map((subject) => (
              <li key={subject} className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink">
                {subject}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
