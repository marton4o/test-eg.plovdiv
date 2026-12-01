import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { albumCategories, albums, school, type AlbumCategory } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: `Галерия · ${school.shortName}` },
      {
        name: "description",
        content: "Тематични албуми на Езикова гимназия „Пловдив“ и връзка към фотоархива.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [category, setCategory] = useState<(typeof albumCategories)[number]>("Всички");
  const items = useMemo(
    () => (category === "Всички" ? albums : albums.filter((item) => item.category === (category as AlbumCategory))),
    [category],
  );

  return (
    <SiteShell>
      <PageHero
        kicker="Галерия"
        title="Албуми по теми"
        lede="Тук темите са подредени за преглед. Снимките от събитията са в фотоархива на официалния сайт — тази страница не препубликува лица на ученици."
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto" role="toolbar" aria-label="Категории в галерията">
            {albumCategories.map((item) => (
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
          <a
            href={school.galleryArchive}
            className="text-sm font-semibold text-ink underline decoration-gold underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            Фотоархив
          </a>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-card">
                <div className="flex aspect-video flex-col justify-between bg-navy p-5 text-on-navy">
                  <p className="text-xs font-semibold tracking-widest text-gold uppercase">{item.category}</p>
                  <div>
                    <p className="font-display text-4xl leading-none">{item.year}</p>
                    <p className="mt-2 text-sm text-on-navy-muted">{item.place}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-2xl text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
