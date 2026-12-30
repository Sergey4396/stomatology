"use client";

import Image from "next/image";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, ScanIcon, Star } from "@/components/icons";
import { stats } from "@/lib/site";

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pb-10 pt-24 sm:pt-32 lg:pb-14 lg:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-mint/70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-12%] top-24 hidden h-[620px] w-[620px] rounded-full bg-cream-2 lg:block"
      />

      <div className="wrap relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 xl:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-light bg-white/60 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-pine/75 sm:gap-2.5 sm:px-4 sm:text-[12px] sm:tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-clay" aria-hidden />
              Стоматология полного цикла · Москва
            </p>

            <h1 className="h-display mt-5 text-[clamp(2.9rem,5.4vw,5rem)] sm:mt-6">
              Лечим зубы
              <br />
              <em className="italic text-clay">без страха</em>
              <br />и переплат
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-pine/70 sm:mt-6 sm:text-lg">
              Терапия, имплантация, ортодонтия и детский приём в центре
              Москвы. Показываем план лечения и фиксируем смету до начала — вы
              заранее знаете, что и сколько стоит.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => openBooking("Консультация и КТ 3D")}
                className="btn btn-pine"
              >
                Записаться на консультацию
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>
              <a href="#calculator" className="btn btn-outline-pine">
                Рассчитать лечение
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] font-semibold text-pine/75 sm:mt-7 sm:text-sm">
              {[
                "Консультация и КТ 3D — 0 ₽ при записи с сайта",
                "Гарантия на работы до 5 лет",
                "Рассрочка 0% на 12 месяцев",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-clay" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-pine/65 sm:mt-7">
              <span className="flex gap-0.5 text-peach-2" aria-hidden>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4" />
                ))}
              </span>
              <span>
                <strong className="font-bold text-pine">4,9 из 5</strong> ·
                640 отзывов на Яндекс Картах и ПроДокторов
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-[36px] rounded-t-full bg-mint shadow-[0_46px_90px_-44px_rgba(18,60,54,0.5)]">
              <Image
                src="/images/hero.webp"
                alt="Врач стоматологии «32» консультирует пациентку в светлом кабинете"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 520px"
                className="object-cover object-center"
              />
            </div>

            <div className="float-soft absolute left-0 top-[16%] flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-4 py-3.5 shadow-[0_24px_50px_-24px_rgba(18,60,54,0.45)] backdrop-blur sm:-left-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mint text-pine">
                <ScanIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-tight text-pine">
                  Первый приём + КТ 3D
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-clay">
                  0 ₽ при записи с сайта
                </span>
              </span>
            </div>

            <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-pine px-4 py-3.5 text-cream shadow-[0_24px_50px_-20px_rgba(18,60,54,0.65)] sm:-right-4">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/images/doctor-1.webp"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-tight">
                  Анна Верещагина
                </span>
                <span className="mt-0.5 block text-xs text-cream/60">
                  главный врач, стаж 16 лет
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[30px] bg-cream/15 sm:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-pine px-5 py-6 sm:px-7 sm:py-7">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-[38px] font-semibold leading-none text-cream sm:text-[50px]">
                  {stat.value}
                </span>
                <span className="text-[13px] font-bold text-peach sm:text-[15px]">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-snug text-cream/60 sm:text-[13px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
