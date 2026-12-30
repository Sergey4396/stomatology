"use client";

import Image from "next/image";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, ShieldIcon } from "@/components/icons";
import { advantages, site } from "@/lib/site";

export function About() {
  const { openBooking } = useBooking();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:items-center lg:gap-16">
        <div className="relative" data-reveal>
          <div
            aria-hidden
            className="absolute -left-3 -top-3 h-full w-full rounded-[32px] border border-pine/15 sm:-left-4 sm:-top-4"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-cream-2 shadow-[0_34px_80px_-44px_rgba(18,60,54,0.55)]">
            <Image
              src="/images/about.webp"
              alt="Светлый кабинет стоматологии «32» с современной установкой и большим окном"
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_24px_50px_-24px_rgba(18,60,54,0.45)] sm:left-8">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint text-pine">
              <ShieldIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[13px] font-bold leading-tight text-pine">
                {site.license}
              </span>
              <span className="mt-0.5 block text-xs text-pine/55">
                Медицинская деятельность лицензирована
              </span>
            </span>
          </div>
        </div>

        <div data-reveal>
          <p className="eyebrow text-pine/55">Наш подход</p>
          <h2 className="h-display mt-5 text-[clamp(2.4rem,4.4vw,3.9rem)]">
            Лечим бережно — <em className="italic text-clay">и честно</em>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-pine/65 sm:text-base">
            Мы не ставим диагноз по фотографии и не назначаем лечение «на
            всякий случай». Сначала осмотр и КТ 3D, затем понятный план — а
            решение всегда остаётся за вами.
          </p>

          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {advantages.map((item) => (
              <div key={item.title}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-mint text-pine">
                  <Check className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-3.5 text-[17px] font-bold leading-snug text-pine">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine/65">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={() => openBooking("Консультация и КТ 3D")}
              className="btn btn-pine"
            >
              Записаться на консультацию
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
            <a
              href="#prices"
              className="text-sm font-bold text-pine underline decoration-peach-2 decoration-2 underline-offset-[6px] transition-colors hover:decoration-pine"
            >
              Посмотреть цены
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
