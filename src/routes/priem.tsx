import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { admissionSteps, school, thirdSubjects } from "@/lib/content";

export const Route = createFileRoute("/priem")({
  head: () => ({
    meta: [
      { title: `Прием · ${school.shortName}` },
      {
        name: "description",
        content:
          "Прием в VIII клас в Езикова гимназия „Пловдив“: профили по английски и немски, бал и стъпки.",
      },
    ],
  }),
  component: AdmissionPage,
});

function AdmissionPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="След VII клас"
        title="Прием в VIII клас"
        lede="В гимназията се влиза след завършено основно образование, по държавен план-прием. Профилът е „Чужди езици“ с първи език английски или немски."
      />

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <article className="rounded-card border border-line bg-card p-6">
          <p className="text-xs font-semibold tracking-widest text-ink uppercase">Профил</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Английски език</h2>
          <p className="mt-3 text-muted">
            Интензивен първи чужд език от VIII клас. Немският се изучава като втори от IX клас. Учениците се
            подготвят за сертификати на Cambridge.
          </p>
        </article>
        <article className="rounded-card border border-line bg-card p-6">
          <p className="text-xs font-semibold tracking-widest text-ink uppercase">Профил</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Немски език</h2>
          <p className="mt-3 text-muted">
            Интензивен първи чужд език от VIII клас. Английският се изучава като втори. Броят на паралелките
            се утвърждава всяка година с плана-прием и не се фиксира на тази страница.
          </p>
        </article>
      </section>

      <section className="border-y border-line bg-navy text-on-navy">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl">Как се смята балът</h2>
          <p className="mt-4 max-w-3xl font-display text-2xl leading-snug sm:text-3xl">
            2 × НВО по български език и литература + 2 × НВО по математика + оценка по български + оценка по
            математика от свидетелството
          </p>
          <p className="mt-4 max-w-2xl text-sm text-on-navy-muted">
            Формулата е записана в правилника за дейността. Националните изпити са след VII клас. Точните
            минимални балове излизат след всяко класиране и се променят всяка година.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl text-ink">Стъпки</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {admissionSteps.map((step) => (
            <li key={step.n} className="rounded-card border border-line bg-card p-5">
              <p className="font-display text-3xl text-ink">{step.n}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-card border border-line bg-card p-5">
          <h3 className="font-display text-2xl text-ink">След приема</h3>
          <p className="mt-2 text-sm text-muted">
            Освен двата езика има трети профилиращ предмет. В плана за 2024/2025 г. той е по избор между:{" "}
            {thirdSubjects.join(", ")}.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/kontakti">Въпроси към канцеларията</Link>
          </Button>
          <Button asChild variant="outline">
            <a href="http://www.eg-plovdiv.com/bg/students/students-admissions.php">Прием на официалния сайт</a>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}
