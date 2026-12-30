"use client";

import type { CSSProperties } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight } from "@/components/icons";
import { steps } from "@/lib/site";

export function Process() {
  const { openBooking } = useBooking();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-pine/55">Первый визит</p>
            <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Как проходит{" "}
              <em className="italic text-clay">знакомство с клиникой</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-pine/65 lg:text-right">
            Никаких неожиданностей: вы заранее знаете, что будет на каждом
            этапе, сколько это стоит и сколько займёт времени.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={
                { "--reveal-delay": `${index * 80}ms` } as CSSProperties
              }
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint font-display text-[22px] font-semibold italic leading-none text-pine">
                  {index + 1}
                </span>
                <span className="h-px flex-1 bg-line-light" aria-hidden />
              </div>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-clay">
                {step.time}
              </p>
              <h3 className="h-display mt-2 text-[27px] leading-[1.08]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-pine/65">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[30px] bg-mint px-6 py-7 text-pine sm:flex-row sm:items-center sm:px-9"
          data-reveal
        >
          <div className="max-w-xl">
            <p className="h-display text-[26px] leading-tight sm:text-[30px]">
              Не знаете, с чего начать?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-pine/70">
              Начните с консультации: осмотр, КТ 3D и план лечения — 0 ₽ при
              записи через сайт. Дальше решать вам.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBooking("Консультация и КТ 3D")}
            className="btn btn-pine shrink-0"
          >
            Записаться на консультацию
            <ArrowRight className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </section>
  );
}
