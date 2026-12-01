export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="border-b border-line bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-ink uppercase">
          <span className="inline-block h-2 w-2 rounded-full bg-gold" aria-hidden />
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl text-ink sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{lede}</p>
      </div>
    </section>
  );
}
