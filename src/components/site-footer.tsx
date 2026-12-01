import { Link } from "@tanstack/react-router";
import { nav, phones, school } from "@/lib/content";

export function SiteFooter() {
  const office = phones[0];
  return (
    <footer className="mt-auto border-t border-navy-line bg-navy text-on-navy">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" width={56} height={56} className="size-14 object-contain" />
            <div>
              <p className="font-display text-2xl leading-tight">{school.name}</p>
              <p className="text-sm text-on-navy-muted">{school.knownAs} · от {school.founded} г.</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm text-on-navy-muted">
            {school.addressLine}, {school.postalCode} {school.city}. Канцелария:{" "}
            <a className="text-on-navy underline decoration-gold underline-offset-4" href={`tel:${office.tel}`}>
              {office.number}
            </a>
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">Страници</p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-on-navy-muted hover:text-on-navy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">Връзки</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="text-on-navy-muted hover:text-on-navy" href={school.officialSite}>
                Досегашният сайт eg-plovdiv.com
              </a>
            </li>
            <li>
              <a className="text-on-navy-muted hover:text-on-navy" href={school.facebook}>
                Facebook
              </a>
            </li>
            <li>
              <a className="text-on-navy-muted hover:text-on-navy" href={school.erasmusGroup}>
                Група за Еразъм+
              </a>
            </li>
            <li>
              <a className="text-on-navy-muted hover:text-on-navy" href={school.pelsa}>
                Алумни PELSA
              </a>
            </li>
            <li>
              <a className="text-on-navy-muted hover:text-on-navy" href={`mailto:${school.email}`}>
                {school.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-on-navy-muted sm:px-6">
          Съдържанието следва публичните данни на училището. Код по НЕИСПУО {school.schoolCode} · ЕИК{" "}
          {school.eik}
        </p>
      </div>
    </footer>
  );
}
