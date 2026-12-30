"use client";

import { useBooking } from "@/components/BookingProvider";
import { LeadForm } from "@/components/LeadForm";
import { MapCard } from "@/components/MapCard";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  ShieldIcon,
  Telegram,
  WhatsApp,
} from "@/components/icons";
import { site } from "@/lib/site";

export function Contacts() {
  const { openCallback } = useBooking();

  return (
    <section
      id="contacts"
      className="relative overflow-hidden bg-pine py-20 text-cream sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-mint/10 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[440px] w-[440px] rounded-full bg-peach/10 blur-[130px]"
      />

      <div className="wrap relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">
        <div data-reveal>
          <p className="eyebrow text-cream/55">Контакты и запись</p>
          <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
            Запишитесь на{" "}
            <em className="italic text-peach">консультацию</em>
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-cream/65">
            Осмотр, КТ 3D и план лечения — 0 ₽ при записи через сайт.
            Администратор перезвонит в течение 10 минут в рабочее время и
            подберёт удобное время.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[26px] border border-line-dark bg-cream/[0.05] p-5 backdrop-blur-sm sm:col-span-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream/45">
                    Телефон
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-2 inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[27px] font-semibold leading-none text-cream transition-colors hover:text-peach sm:text-[31px]"
                  >
                    <Phone className="h-6 w-6 shrink-0 text-peach" />
                    {site.phone}
                  </a>
                  <p className="mt-2.5 text-sm text-cream/55">
                    Перезвоним в течение 10 минут в рабочее время
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCallback}
                  className="btn btn-outline-cream btn-sm shrink-0"
                >
                  Перезвоните мне
                </button>
              </div>
            </div>

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-[26px] border border-line-dark bg-cream/[0.05] p-5 transition-colors hover:border-peach/60"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/8 text-peach">
                <WhatsApp className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold">WhatsApp</span>
                <span className="mt-0.5 block text-xs text-cream/50">
                  Ответим за 15 минут
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-cream/35 transition-colors group-hover:text-peach" />
            </a>

            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-[26px] border border-line-dark bg-cream/[0.05] p-5 transition-colors hover:border-peach/60"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/8 text-peach">
                <Telegram className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold">Telegram</span>
                <span className="mt-0.5 block text-xs text-cream/50">
                  Если так удобнее
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-cream/35 transition-colors group-hover:text-peach" />
            </a>

            <div className="rounded-[26px] border border-line-dark bg-cream/[0.05] p-5 sm:col-span-2">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/8 text-peach">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream/45">
                    Адрес
                  </p>
                  <p className="mt-1.5 text-base font-bold">{site.address}</p>
                  <p className="mt-1 text-sm text-cream/55">{site.metro}</p>
                  <p className="mt-0.5 text-sm text-cream/55">
                    {site.parking}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-dark pt-4 text-sm">
                <span className="flex items-center gap-2 text-cream/50">
                  <Clock className="h-4 w-4 text-peach" />
                  Часы работы
                </span>
                {site.hours.map((item) => (
                  <span key={item.days} className="text-cream/50">
                    {item.days}:{" "}
                    <span className="font-semibold text-cream">
                      {item.time}
                    </span>
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-line-dark pt-4 text-xs text-cream/50">
                <ShieldIcon className="h-4 w-4 shrink-0 text-peach" />
                {site.license}
              </div>
            </div>
          </div>

          <MapCard />
        </div>

        <div data-reveal className="lg:pt-1">
          <div className="rounded-[32px] bg-cream p-6 text-pine shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] sm:p-8">
            <p className="eyebrow text-pine/55">Заявка</p>
            <h3 className="h-display mt-4 text-[32px] leading-none sm:text-[38px]">
              Записаться на приём
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-pine/60">
              Заполните форму — администратор перезвонит и подтвердит время.
              Или позвоните:{" "}
              <a
                href={site.phoneHref}
                className="font-bold text-pine underline decoration-peach-2 decoration-2 underline-offset-4"
              >
                {site.phone}
              </a>
              .
            </p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
