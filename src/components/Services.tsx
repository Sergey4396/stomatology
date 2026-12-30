"use client";

import type { CSSProperties } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Clock, ServiceIconMap } from "@/components/icons";
import { services } from "@/lib/site";

export function Services() {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="bg-cream py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-pine/55">Направления</p>
            <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Заботимся о зубах{" "}
              <em className="italic text-clay">на каждом этапе</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-pine/65 lg:text-right">
            От профилактики и лечения кариеса до имплантации и исправления
            прикуса — всё в одной клинике, без поездок по разным адресам.
          </p>
        </div>

        <div className="mt-11 grid gap-4 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.id}
              data-reveal
              style={
                { "--reveal-delay": `${(index % 4) * 70}ms` } as CSSProperties
              }
              className="group flex flex-col rounded-[28px] border border-line-light bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-pine/20 hover:shadow-[0_30px_60px_-34px_rgba(18,60,54,0.5)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-13 w-13 place-items-center rounded-full bg-mint text-pine transition-colors duration-300 group-hover:bg-peach">
                  <ServiceIconMap name={service.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-lg italic leading-none text-pine/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="h-display mt-5 text-[25px] leading-[1.08]">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pine/65">
                {service.description}
              </p>

              <div className="mt-5 border-t border-line-light pt-4">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-display text-[27px] font-semibold leading-none text-pine">
                    {service.price}
                  </span>
                  {service.priceNote && (
                    <span className="text-xs font-semibold text-clay">
                      {service.priceNote}
                    </span>
                  )}
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-pine/50">
                  <Clock className="h-3.5 w-3.5" />
                  {service.duration}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openBooking(service.title)}
                className="mt-4 flex w-full items-center justify-between rounded-full bg-cream px-4 py-2.5 text-sm font-bold text-pine transition-colors group-hover:bg-pine group-hover:text-cream"
              >
                Записаться
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </article>
          ))}
        </div>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[26px] border border-dashed border-pine/25 px-6 py-5 sm:flex-row sm:items-center"
          data-reveal
        >
          <p className="max-w-2xl text-[15px] leading-relaxed text-pine/70">
            <span className="font-bold text-pine">
              Не знаете, какая услуга нужна?
            </span>{" "}
            Запишитесь на консультацию — врач осмотрит полость рта, сделает КТ
            и предложит план без навязывания.
          </p>
          <button
            type="button"
            onClick={() => openBooking("Консультация и КТ 3D")}
            className="btn btn-pine btn-sm shrink-0"
          >
            Бесплатная консультация
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
