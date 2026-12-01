import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NewsCard } from "@/components/news-card";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { highlights, news, notices, phones, quickLinks, school, type NavTo } from "@/lib/content";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const latest = [...news].sort((a, b) => b.sort.localeCompare(a.sort)).slice(0, 3);
  const office = phones[0];

  return (
    <SiteShell>
      <section className="bg-navy text-on-navy">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-gold uppercase">
              Пловдив · от {school.founded} г.
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">{school.name}</h1>
            <p className="mt-4 max-w-xl text-lg text-on-navy-muted">
              Профилирана гимназия с интензивно обучение по английски и немски език. Тук я наричат{" "}
              {school.knownAs}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/priem">Прием в VIII клас</Link>
              </Button>
              <Button asChild variant="outline" className="border-navy-line bg-transparent text-on-navy hover:border-gold">
                <Link to="/novini">Последни новини</Link>
              </Button>
            </div>
          </div>

          <aside className="rounded-card border border-navy-line bg-navy-deep p-6 lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-gold uppercase">Канцелария</p>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-xs text-on-navy-muted">Директор</dt>
                <dd className="font-display text-2xl">{school.director}</dd>
              </div>
              <div>
                <dt className="text-xs text-on-navy-muted">Адрес</dt>
                <dd>
                  {school.addressLine}
                  <br />
                  {school.postalCode} {school.city}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-on-navy-muted">{office.role}</dt>
                <dd>
                  <a className="font-semibold underline decoration-gold underline-offset-4" href={`tel:${office.tel}`}>
                    {office.number}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["1958", "година на основаване"],
            ["EN / DE", "първи профилиращ език"],
            ["2027", "край на акредитацията по Еразъм+"],
            ["STEM", "проект BG-RRP-1.015"],
          ].map(([value, label]) => (
            <div key={label} className="bg-card px-4 py-6 sm:px-6">
              <p className="font-display text-3xl text-ink">{value}</p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Последни новини</h2>
            <p className="mt-2 text-muted">Подбрано от публикациите на училището.</p>
          </div>
          <Link to="/novini" className="hidden text-sm font-semibold text-ink underline decoration-gold underline-offset-4 sm:inline">
            Всички новини
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {latest.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">Съобщения</h2>
            <p className="mt-2 text-muted">
              Обяви за прием, свободни места и подбор по „Еразъм+“. Пълният списък остава и на досегашния сайт.
            </p>
          </div>
          <ol className="space-y-4 lg:col-span-3">
            {notices.map((item, index) => (
              <li key={item.id} className="rounded-card border border-line bg-paper p-5">
                <p className="text-xs font-semibold text-muted">
                  0{index + 1} · {item.dateLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl text-ink sm:text-4xl">Бързи връзки</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.to}
                className="group rounded-card border border-line bg-card p-5 hover:border-gold"
                target="_blank"
                rel="noreferrer"
              >
                <LinkRow label={item.label} text={item.text} />
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to as NavTo}
                className="group rounded-card border border-line bg-card p-5 hover:border-gold"
              >
                <LinkRow label={item.label} text={item.text} />
              </Link>
            ),
          )}
        </div>
      </section>

      <section className="bg-navy text-on-navy">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="max-w-2xl font-display text-3xl sm:text-4xl">Какво отличава гимназията</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {highlights.map((item) => (
              <article key={item.title} className="rounded-card border border-navy-line p-5">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm text-on-navy-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function LinkRow({ label, text }: { label: string; text: string }) {
  return (
    <span className="flex items-start justify-between gap-3">
      <span>
        <span className="block font-display text-2xl text-ink">{label}</span>
        <span className="mt-1 block text-sm text-muted">{text}</span>
      </span>
      <ArrowUpRight className="mt-1 size-5 shrink-0 text-ink" aria-hidden />
    </span>
  );
}
