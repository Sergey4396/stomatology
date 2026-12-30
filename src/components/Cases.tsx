"use client";

import type { CSSProperties } from "react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight } from "@/components/icons";
import { cases } from "@/lib/site";

export function Cases() {
  const { openBooking } = useBooking();

  return (
    <section id="cases" className="bg-cream-2 py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-pine/55">Работы</p>
            <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Улыбки, которые{" "}
              <em className="italic text-clay">говорят сами за себя</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-pine/65 lg:text-right">
            Потяните ползунок, чтобы сравнить результат до и после. Фото
            опубликованы с согласия пациентов.
          </p>
        </div>

        <div className="mt-11 grid gap-5 sm:mt-14 lg:grid-cols-2 lg:gap-6">
          {cases.map((item, index) => (
            <article
              key={item.id}
              data-reveal
              style={
                { "--reveal-delay": `${index * 90}ms` } as CSSProperties
              }
              className="flex flex-col rounded-[32px] border border-line-light bg-white p-3 shadow-[0_28px_60px_-42px_rgba(18,60,54,0.45)] sm:p-4"
            >
              <BeforeAfter
                before={item.before}
                after={item.after}
                alt={item.title}
              />

              <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-pine">
                    {item.tag}
                  </span>
                  <span className="text-xs font-semibold text-pine/50">
                    {item.duration}
                  </span>
                </div>

                <h3 className="h-display mt-4 text-[28px] leading-[1.08] sm:text-[32px]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-pine/65">
                  {item.text}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.facts.map((fact) => (
                    <li
                      key={fact}
                      className="rounded-full border border-line-light bg-cream/60 px-3 py-1.5 text-xs font-semibold text-pine/70"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line-light pt-5">
                  <p className="text-sm text-pine/55">
                    Врач:{" "}
                    <span className="font-semibold text-pine">
                      {item.doctor}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => openBooking(item.service)}
                    className="btn btn-outline-pine btn-sm"
                  >
                    Хочу так же
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
