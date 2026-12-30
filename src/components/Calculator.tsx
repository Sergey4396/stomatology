"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Check, Minus, Phone, Plus } from "@/components/icons";
import {
  calcTerms,
  calcTreatments,
  site,
  type CalcTreatmentId,
} from "@/lib/site";

function formatPrice(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function plural(count: number, forms: [string, string, string]) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1];
  return forms[2];
}

type Quantities = Record<CalcTreatmentId, number>;

const INITIAL: Quantities = {
  hygiene: 1,
  caries: 1,
  implant: 0,
  aligners: 0,
  whitening: 0,
  kids: 0,
};

function StepTitle({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-display text-lg italic leading-none text-peach">
        {number}
      </span>
      <h3 className="text-[12px] font-bold uppercase tracking-[0.18em] text-cream/75">
        {children}
      </h3>
    </div>
  );
}

export function Calculator() {
  const { openBooking } = useBooking();
  const [quantities, setQuantities] = useState<Quantities>(INITIAL);
  const [term, setTerm] = useState<(typeof calcTerms)[number]>(12);

  function toggleTreatment(id: CalcTreatmentId) {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? 0 : 1,
    }));
  }

  function changeQuantity(id: CalcTreatmentId, delta: number) {
    setQuantities((prev) => {
      const item = calcTreatments.find((treatment) => treatment.id === id);
      const max = item?.max ?? 1;
      return { ...prev, [id]: Math.max(0, Math.min(max, prev[id] + delta)) };
    });
  }

  const lines = calcTreatments
    .map((item) => ({
      ...item,
      qty: quantities[item.id],
      sum: item.price * quantities[item.id],
    }))
    .filter((line) => line.qty > 0);

  const total = lines.reduce((sum, line) => sum + line.sum, 0);
  const monthly = total > 0 ? Math.ceil(total / term / 10) * 10 : 0;

  const bookingLabels = lines
    .map((line) => {
      if (line.qty <= 1) return line.label;
      return `${line.label} (${line.qty} ${plural(line.qty, ["зуб", "зуба", "зубов"])})`;
    })
    .join(", ");

  return (
    <section
      id="calculator"
      className="relative overflow-hidden bg-pine py-20 text-cream sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-mint/10 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-peach/10 blur-[130px]"
      />

      <div className="wrap relative">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-3xl">
            <p className="eyebrow text-cream/55">Калькулятор лечения</p>
            <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Соберите план —{" "}
              <em className="italic text-peach">увидьте цену</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-cream/65 lg:text-right">
            Отметьте процедуры и количество зубов. Калькулятор покажет
            ориентировочную стоимость и платёж по рассрочке.
          </p>
        </div>

        <div
          className="mt-11 grid grid-cols-1 gap-6 rounded-[32px] border border-line-dark bg-cream/[0.045] p-5 backdrop-blur-sm sm:p-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-8 lg:p-10"
          data-reveal
        >
          <div className="min-w-0">
            <StepTitle number="01">Что планируем лечить</StepTitle>
            <div
              role="group"
              aria-label="Процедуры"
              className="mt-4 grid gap-2.5"
            >
              {calcTreatments.map((item) => {
                const qty = quantities[item.id];
                const active = qty > 0;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                      active
                        ? "border-peach/60 bg-cream/[0.06]"
                        : "border-line-dark hover:border-cream/30"
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleTreatment(item.id)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span
                        aria-hidden
                        className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border transition-colors ${
                          active
                            ? "border-peach bg-peach text-pine"
                            : "border-cream/30 text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-snug text-cream">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-cream/50">
                          {item.note}
                        </span>
                      </span>
                    </button>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span
                        className={`whitespace-nowrap text-[13px] font-bold sm:text-sm ${
                          active ? "text-peach" : "text-cream/45"
                        }`}
                      >
                        от {formatPrice(item.price * Math.max(qty, 1))} ₽
                      </span>
                      {active && item.max > 1 && (
                        <div className="flex items-center gap-0.5 rounded-full border border-line-dark bg-pine/70 p-0.5">
                          <button
                            type="button"
                            aria-label={`Уменьшить: ${item.label}`}
                            onClick={() => changeQuantity(item.id, -1)}
                            className="grid h-7 w-7 place-items-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-5 text-center text-sm font-bold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Увеличить: ${item.label}`}
                            onClick={() => changeQuantity(item.id, 1)}
                            disabled={qty >= item.max}
                            className="grid h-7 w-7 place-items-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream disabled:opacity-30"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <StepTitle number="02">Рассрочка</StepTitle>
              <div
                role="group"
                aria-label="Срок рассрочки"
                className="mt-4 flex flex-wrap gap-2.5"
              >
                {calcTerms.map((option) => {
                  const selected = option === term;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTerm(option)}
                      className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
                        selected
                          ? "border-peach bg-peach text-pine"
                          : "border-line-dark text-cream/75 hover:border-cream/40 hover:text-cream"
                      }`}
                    >
                      {option} {plural(option, ["месяц", "месяца", "месяцев"])}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-cream/45">
                Пример расчёта. Рассрочка предоставляется банком-партнёром:
                итоговые условия и одобрение — после подачи заявки.
              </p>
            </div>
          </div>

          <aside className="flex h-full min-w-0 flex-col rounded-[26px] bg-cream p-6 text-pine sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-pine/45">
              Предварительный расчёт
            </p>

            {total > 0 ? (
              <>
                <p className="mt-4 font-display text-[42px] font-semibold leading-none sm:text-[54px]">
                  от {formatPrice(total)} ₽
                </p>
                <p className="mt-3 text-sm text-pine/60">
                  или{" "}
                  <strong className="font-bold text-clay">
                    {formatPrice(monthly)} ₽/мес
                  </strong>{" "}
                  в рассрочку на {term}{" "}
                  {plural(term, ["месяц", "месяца", "месяцев"])}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-line-light pt-5 text-sm">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-start justify-between gap-4"
                    >
                      <span className="text-pine/65">
                        {line.label}
                        {line.qty > 1 ? ` × ${line.qty}` : ""}
                      </span>
                      <span className="shrink-0 font-semibold">
                        {formatPrice(line.sum)} ₽
                      </span>
                    </li>
                  ))}
                  <li className="flex items-start justify-between gap-4 text-clay">
                    <span className="font-semibold">
                      Консультация и КТ 3D при записи с сайта
                    </span>
                    <span className="shrink-0 font-bold">0 ₽</span>
                  </li>
                </ul>
              </>
            ) : (
              <>
                <p className="mt-4 font-display text-[42px] font-semibold leading-none text-pine/25 sm:text-[54px]">
                  — ₽
                </p>
                <p className="mt-3 text-sm leading-relaxed text-pine/60">
                  Отметьте процедуры слева — стоимость и платёж появятся сразу.
                </p>
              </>
            )}

            <div className="mt-6 rounded-2xl bg-white/75 px-4 py-3.5 text-xs leading-relaxed text-pine/60">
              Расчёт ориентировочный. Точную стоимость и план лечения врач
              фиксирует после осмотра и КТ 3D — до начала лечения.
            </div>

            <div className="mt-auto pt-6">
              <button
                type="button"
                disabled={total === 0}
                onClick={() => openBooking(bookingLabels)}
                className="btn btn-pine w-full disabled:cursor-not-allowed disabled:opacity-40"
              >
                Записаться на консультацию
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>
              <a
                href={site.phoneHref}
                className="mt-3.5 flex items-center justify-center gap-2 text-sm font-semibold text-pine/65 transition-colors hover:text-pine"
              >
                <Phone className="h-4 w-4 text-clay" />
                Или позвоните: {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
