import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, school, type NavTo } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function isActive(pathname: string, to: NavTo) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-line bg-navy text-on-navy">
      <a
        href="#sadirzhanie"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-on-gold"
      >
        Към съдържанието
      </a>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/logo.png"
            alt=""
            width={48}
            height={48}
            className="size-12 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span className="block font-display text-lg leading-tight text-on-navy sm:text-xl">
              {school.shortName}
            </span>
            <span className="block truncate text-xs text-on-navy-muted">{school.knownAs}</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Основна навигация">
          {nav.map((item) => {
            const active = isActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-2 text-sm transition-colors",
                  active ? "bg-gold text-on-gold" : "text-on-navy-muted hover:text-on-navy",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="ml-auto xl:hidden"
          aria-expanded={open}
          aria-controls="mobilno-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? "Затвори менюто" : "Отвори менюто"}</span>
        </Button>
      </div>

      {open ? (
        <nav
          id="mobilno-menu"
          className="border-t border-navy-line px-4 py-2 xl:hidden"
          aria-label="Мобилна навигация"
        >
          {nav.map((item) => {
            const active = isActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-lg px-2 text-base",
                  active ? "text-gold" : "text-on-navy",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
