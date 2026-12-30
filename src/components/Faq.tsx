"use client";

import { useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { Phone, Plus } from "@/components/icons";
import { faq, site } from "@/lib/site";

export function Faq() {
  const { openCallback } = useBooking();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
          <p className="eyebrow text-pine/55">Вопросы и ответы</p>
          <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,3.8rem)]">
            Частые <em className="italic text-clay">вопросы</em>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-pine/65">
            Собрали то, что чаще всего спрашивают перед первым визитом. Если
            не нашли ответ — просто позвоните или напишите.
          </p>

          <div className="mt-8 rounded-[28px] bg-mint p-6">
            <p className="h-display text-[26px] leading-tight">
              Остались вопросы?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-pine/70">
              Администратор ответит на вопросы и подберёт удобное время для
              визита.
            </p>
            <a
              href={site.phoneHref}
              className="mt-4 inline-flex items-center gap-2.5 font-display text-[27px] font-semibold leading-none text-pine transition-colors hover:text-clay"
            >
              <Phone className="h-5 w-5 text-clay" />
              {site.phone}
            </a>
            <div className="mt-5">
              <button
                type="button"
                onClick={openCallback}
                className="btn btn-pine btn-sm"
              >
                Заказать звонок
              </button>
            </div>
          </div>
        </div>

        <div data-reveal>
          <div className="border-t border-line-light">
            {faq.map((item, index) => {
              const open = openIndex === index;
              return (
                <div key={item.q} className="border-b border-line-light">
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-bold leading-snug text-pine transition-colors hover:text-clay sm:text-[18px]"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          open
                            ? "rotate-45 border-pine bg-pine text-cream"
                            : "border-line-light text-pine/55"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className="faq-panel"
                    data-open={open}
                  >
                    <div>
                      <p className="max-w-2xl pb-6 pr-6 text-[15px] leading-relaxed text-pine/65 sm:pr-12">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
