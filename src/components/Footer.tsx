import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  Mail,
  MapPin,
  Phone,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-[#0d2f2a] pb-28 pt-14 text-cream md:pb-10">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1fr_1.1fr]">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
              Стоматология полного цикла на Малой Дмитровке. Лечим бережно,
              объясняем понятно и фиксируем смету до начала работы.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-peach hover:text-peach"
              >
                <WhatsApp className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в Telegram"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-peach hover:text-peach"
              >
                <Telegram className="h-[18px] w-[18px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label={`Написать на почту ${site.email}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-peach hover:text-peach"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/40">
              Разделы
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-cream/65 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/40">
              Услуги
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-cream/65 transition-colors hover:text-cream"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#prices"
                  className="font-semibold text-peach transition-colors hover:text-cream"
                >
                  Все цены →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/40">
              Контакты
            </p>
            <ul className="mt-4 space-y-3 text-sm text-cream/65">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2.5 font-bold text-cream transition-colors hover:text-peach"
                >
                  <Phone className="h-4 w-4 shrink-0 text-peach" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <Mail className="h-4 w-4 shrink-0 text-peach" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <span>{site.address}</span>
              </li>
              <li className="text-cream/50">{site.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs leading-relaxed text-cream/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Стоматология «32». {site.license}.</p>
          <p className="max-w-md md:text-center">
            Информация на сайте не является публичной офертой. Имеются
            противопоказания — необходима консультация специалиста.
          </p>
          <Link
            href="/privacy/"
            className="shrink-0 text-cream/55 underline-offset-4 transition-colors hover:text-cream hover:underline"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
