"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check } from "@/components/icons";
import { priceGroups } from "@/lib/site";

export function PriceList() {
  const { openBooking } = useBooking();
  const [activeId, setActiveId] = useState(priceGroups[0].id);
  const active =
    priceGroups.find((group) => group.id === activeId) ?? priceGroups[0];

  return (
    <section id="prices" className="bg-cream py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-pine/55">Прайс-лист</p>
            <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Понятные цены{" "}
              <em className="italic text-clay">без звёздочек</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-pine/65 lg:text-right">
            Цены указаны за услугу. Итоговую смету фиксируем в плане лечения
            после осмотра и КТ 3D — до начала работы.
          </p>
        </div>

        <div
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-7"
          data-reveal
        >
          <div className="min-w-0">
            <div
              role="tablist"
              aria-label="Категории услуг"
              className="no-bar flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            >
              {priceGroups.map((group, index) => {
                const selected = group.id === activeId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    id={`price-tab-${group.id}`}
                    aria-selected={selected}
                    aria-controls={`price-panel-${group.id}`}
                    onClick={() => setActiveId(group.id)}
                    className={`flex shrink-0 items-center justify-between gap-4 rounded-full px-5 py-3 text-sm font-bold transition-colors lg:rounded-2xl lg:px-5 lg:py-4 ${
                      selected
                        ? "bg-pine text-cream"
                        : "border border-line-light bg-white/40 text-pine/65 hover:border-pine/35 hover:text-pine lg:border-transparent lg:bg-transparent"
                    }`}
                  >
                    <span>{group.label}</span>
                    <span
                      className={`font-display text-base italic ${
                        selected ? "text-peach" : "text-pine/30"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 hidden rounded-[22px] bg-mint/70 p-5 text-sm leading-relaxed text-pine/75 lg:block">
              <p className="font-bold text-pine">Нужна помощь с выбором?</p>
              <p className="mt-1.5">
                Администратор перезвонит и поможет подобрать врача под ваш
                запрос.
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-4 flex w-full items-center justify-between gap-3 rounded-full bg-white/75 px-4 py-2.5 text-left text-sm font-bold text-pine transition-colors hover:bg-white"
              >
                Записаться на консультацию
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          <div className="min-w-0">
            <div
              id={`price-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`price-tab-${active.id}`}
              className="panel-in overflow-hidden rounded-[28px] border border-line-light bg-white"
            >
              {active.items.map((item, index) => (
                <div
                  key={item.name}
                  className={`flex items-center justify-between gap-5 px-5 py-4.5 transition-colors hover:bg-cream/60 sm:px-8 sm:py-5 ${
                    index > 0 ? "border-t border-line-light" : ""
                  }`}
                >
                  <div>
                    <p className="text-[15px] font-bold leading-snug text-pine sm:text-base">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-pine/55">
                      {item.note}
                    </p>
                  </div>
                  <p className="shrink-0 font-display text-[22px] font-semibold leading-none text-pine sm:text-[26px]">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-line-light bg-white px-6 py-5 sm:flex-row sm:items-center">
              <p className="flex max-w-2xl items-start gap-3 text-sm leading-relaxed text-pine/65">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <span>
                  <span className="font-bold text-pine">
                    Нужна точная смета под вашу ситуацию?
                  </span>{" "}
                  Запишитесь на консультацию: осмотр, КТ 3D и план лечения —
                  0 ₽ при записи через сайт.
                </span>
              </p>
              <button
                type="button"
                onClick={() => openBooking("Консультация и КТ 3D")}
                className="btn btn-pine btn-sm shrink-0"
              >
                Записаться
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
