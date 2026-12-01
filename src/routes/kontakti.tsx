import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { contactTopics, phones, school } from "@/lib/content";

export const Route = createFileRoute("/kontakti")({
  head: () => ({
    meta: [
      { title: `Контакти · ${school.shortName}` },
      {
        name: "description",
        content: "Адрес, телефони и имейл на Езикова гимназия „Пловдив“, бул. „България“ 123.",
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Въведете име и фамилия."),
  email: z.string().trim().email("Въведете валиден имейл."),
  topic: z.string().min(1, "Изберете тема."),
  message: z.string().trim().min(10, "Напишете поне едно изречение."),
});

type Fields = z.infer<typeof schema>;

const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=24.708%2C42.151%2C24.723%2C42.159&layer=mapnik&marker=${school.map.lat}%2C${school.map.lon}`;

function ContactPage() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    topic: contactTopics[0],
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [ready, setReady] = useState<string | null>(null);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(fields);
    if (!parsed.success) {
      const next: Partial<Record<keyof Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Fields;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setReady(null);
      return;
    }
    setErrors({});
    const body = `${parsed.data.message}\n\n— ${parsed.data.name}`;
    const href = `mailto:${school.email}?subject=${encodeURIComponent(`[Сайт] ${parsed.data.topic}`)}&body=${encodeURIComponent(body)}`;
    setReady(href);
  }

  return (
    <SiteShell>
      <PageHero
        kicker="Контакти"
        title="Канцелария и адрес"
        lede="Работното време не е публикувано на официалния сайт. Обадете се на канцеларията, преди да носите документи."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl text-ink">Телефони</h2>
          <ul className="mt-4 divide-y divide-line rounded-card border border-line bg-card">
            {phones.map((phone) => (
              <li key={phone.role} className="px-5 py-4">
                <p className="text-sm text-muted">{phone.role}</p>
                {"person" in phone && phone.person ? (
                  <p className="text-sm text-ink">{phone.person}</p>
                ) : null}
                <a className="font-display text-2xl text-ink underline decoration-gold underline-offset-4" href={`tel:${phone.tel}`}>
                  {phone.number}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Имейл:{" "}
            <a className="font-semibold text-ink" href={`mailto:${school.email}`}>
              {school.email}
            </a>
            <br />
            Еразъм+:{" "}
            <a className="font-semibold text-ink" href={`mailto:${school.erasmusEmail}`}>
              {school.erasmusEmail}
            </a>
          </p>
        </div>

        <form onSubmit={onSubmit} className="rounded-card border border-line bg-card p-5" noValidate>
          <h2 className="font-display text-3xl text-ink">Съобщение</h2>
          <p className="mt-2 text-sm text-muted">
            Формата подготвя писмо до канцеларията. Изпраща се от вашата поща, не от сървъра на сайта.
          </p>
          <div className="mt-5 space-y-4">
            <Field label="Име" error={errors.name}>
              <input
                className={inputClass}
                value={fields.name}
                autoComplete="name"
                onChange={(e) => setFields({ ...fields, name: e.target.value })}
              />
            </Field>
            <Field label="Имейл" error={errors.email}>
              <input
                className={inputClass}
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={(e) => setFields({ ...fields, email: e.target.value })}
              />
            </Field>
            <Field label="Тема" error={errors.topic}>
              <select
                className={inputClass}
                value={fields.topic}
                onChange={(e) => setFields({ ...fields, topic: e.target.value })}
              >
                {contactTopics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </Field>
            <Field label="Съобщение" error={errors.message}>
              <textarea
                className={`${inputClass} min-h-32 resize-y`}
                value={fields.message}
                onChange={(e) => setFields({ ...fields, message: e.target.value })}
              />
            </Field>
            <Button type="submit">Подготви имейла</Button>
            {ready ? (
              <p className="text-sm text-ink">
                Писмото е готово.{" "}
                <a className="font-semibold underline decoration-gold underline-offset-4" href={ready}>
                  Отворете го в пощата си
                </a>
                .
              </p>
            ) : null}
          </div>
        </form>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="font-display text-3xl text-ink">
            {school.addressLine}, {school.city}
          </h2>
          <div className="mt-4 overflow-hidden rounded-card border border-line">
            <iframe title="Карта на Езикова гимназия „Пловдив“" src={mapSrc} className="h-80 w-full" loading="lazy" />
          </div>
          <p className="mt-3 text-sm text-muted">
            <a
              className="font-semibold text-ink underline decoration-gold underline-offset-4"
              href={`https://www.openstreetmap.org/?mlat=${school.map.lat}&mlon=${school.map.lon}#map=17/${school.map.lat}/${school.map.lon}`}
            >
              Отвори в OpenStreetMap
            </a>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-paper px-3 py-3 text-ink outline-none focus-visible:ring-2 focus-visible:ring-gold";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-ink">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-sm text-ink">{error}</span> : null}
    </label>
  );
}
