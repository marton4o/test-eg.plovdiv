import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { documents, school } from "@/lib/content";

export const Route = createFileRoute("/dokumenti")({
  head: () => ({
    meta: [
      { title: `Документи · ${school.shortName}` },
      {
        name: "description",
        content: "Правилници, списъци за прием, учебен план, Еразъм+ и STEM документи на ЕГ „Пловдив“.",
      },
    ],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Документи"
        title="Правилници, планове и списъци"
        lede="Файловете се отварят от архива на eg-plovdiv.com. Годината е посочена там, където документът не е за текущата учебна година."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
        {documents.map((group) => (
          <section key={group.id} aria-labelledby={group.id}>
            <h2 id={group.id} className="font-display text-3xl text-ink">
              {group.title}
            </h2>
            <ul className="mt-4 divide-y divide-line rounded-card border border-line bg-card">
              {group.items.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col gap-2 px-5 py-4 hover:bg-paper sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span>
                      <span className="block font-semibold text-ink">{item.title}</span>
                      <span className="mt-1 block text-sm text-muted">{item.note}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold tracking-widest text-ink uppercase">
                      {item.meta}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
