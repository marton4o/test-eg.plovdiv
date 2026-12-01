import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { NewsCard } from "@/components/news-card";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { news, newsCategories, notices, school, type NewsCategory } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/novini")({
  head: () => ({
    meta: [
      { title: `Новини и събития · ${school.shortName}` },
      {
        name: "description",
        content: "Новини, съобщения и събития на Езикова гимназия „Пловдив“.",
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const [category, setCategory] = useState<(typeof newsCategories)[number]>("Всички");
  const items = useMemo(() => {
    const filtered =
      category === "Всички" ? news : news.filter((item) => item.category === (category as NewsCategory));
    return [...filtered].sort((a, b) => b.sort.localeCompare(a.sort));
  }, [category]);

  return (
    <SiteShell>
      <PageHero
        kicker="Новини и събития"
        title="Какво се случва в гимназията"
        lede="Заглавията са от публикациите на училището. Където има документ, връзката води към файла на eg-plovdiv.com."
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex gap-2 overflow-x-auto pb-2" role="toolbar" aria-label="Категории новини">
          {newsCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                "h-10 shrink-0 rounded-full px-4 text-sm font-semibold",
                category === item ? "bg-navy text-on-navy" : "border border-line bg-card text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
        {items.length === 0 ? <p className="mt-6 text-muted">Няма новини в тази категория.</p> : null}
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl text-ink">Съобщения</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {notices.map((item) => (
              <article key={item.id} className="rounded-card border border-line bg-paper p-5">
                <p className="text-xs font-semibold text-muted">{item.dateLabel}</p>
                <h3 className="mt-2 font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
