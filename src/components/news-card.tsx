import type { NewsItem } from "@/lib/content";

export function NewsCard({ item }: { item: NewsItem }) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="rounded-full bg-paper px-2.5 py-1 font-semibold text-ink">{item.category}</span>
        <time className="text-muted">{item.dateLabel}</time>
      </div>
      <h3 className="mt-4 font-display text-2xl leading-snug text-ink">{item.title}</h3>
      <p className="mt-3 text-sm text-muted">{item.summary}</p>
      {item.href ? (
        <p className="mt-4 text-sm font-semibold text-ink">Отвори документа</p>
      ) : null}
    </>
  );

  const className =
    "flex h-full flex-col rounded-card border border-line bg-card p-5 shadow-sm transition-colors hover:border-gold";

  if (item.href) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noreferrer">
        {body}
      </a>
    );
  }

  return <article className={className}>{body}</article>;
}
