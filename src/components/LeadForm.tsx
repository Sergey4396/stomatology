"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "@/components/icons";
import { site } from "@/lib/site";

type Variant = "full" | "callback";
type Status = "idle" | "sending" | "success" | "error";

type LeadFormProps = {
  variant?: Variant;
  initialService?: string;
  onDone?: () => void;
};

const BASE_SERVICES = [
  "Консультация и КТ 3D",
  "Лечение кариеса",
  "Гигиена и чистка",
  "Имплантация",
  "Брекеты и элайнеры",
  "Эстетика улыбки",
  "Детский приём",
  "Хирургия и удаление",
  "Другое — нужна консультация",
];

const TIME_OPTIONS = [
  "Любое время",
  "Утро, 09:00–12:00",
  "День, 12:00–16:00",
  "Вечер, 16:00–21:00",
];

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  comment: string;
  consent: boolean;
};

type FieldErrors = Partial<
  Record<"name" | "phone" | "service" | "consent" | "form", string>
>;

type Summary = {
  id: string;
  name: string;
  phone: string;
  service: string;
  when: string;
  comment: string;
  variant: Variant;
};

function formatDateHuman(value: string) {
  if (!value) return "";
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Date(year, month - 1, day).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
}

/** Маска телефона: +7 (999) 123-45-67 */
export function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  let out = "+7";
  if (rest.length > 0) out += ` (${rest.slice(0, 3)}`;
  if (rest.length >= 3) out += ")";
  if (rest.length > 3) out += ` ${rest.slice(3, 6)}`;
  if (rest.length > 6) out += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) out += `-${rest.slice(8, 10)}`;
  return out;
}

function phoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

async function sendLead(payload: Record<string, unknown>) {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`Lead endpoint responded with ${response.status}`);
    }
    return;
  }

  // Демо-режим: без подключённого endpoint заявка не уходит в CRM,
  // а сохраняется в localStorage браузера.
  await new Promise((resolve) => setTimeout(resolve, 650));
  try {
    const key = "dental32:demo-leads";
    const previous = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
    previous.unshift(payload);
    localStorage.setItem(key, JSON.stringify(previous.slice(0, 20)));
  } catch {
    // localStorage может быть недоступен — для демо это не критично.
  }
}

export function LeadForm({
  variant = "full",
  initialService,
  onDone,
}: LeadFormProps) {
  const uid = useId();
  const isCallback = variant === "callback";

  const serviceOptions = useMemo(() => {
    const list = [...BASE_SERVICES];
    if (initialService && !list.includes(initialService)) {
      list.unshift(initialService);
    }
    return list;
  }, [initialService]);

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    service: initialService || BASE_SERVICES[0],
    date: "",
    time: TIME_OPTIONS[0],
    comment: "",
    consent: false,
  });
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState<Summary | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const field = key as keyof FieldErrors;
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      if (next.form) delete next.form;
      return next;
    });
  }

  function validate() {
    const next: FieldErrors = {};
    const name = form.name.trim();

    if (name.length < 2 || !/[A-Za-zА-Яа-яЁё]/.test(name)) {
      next.name = "Укажите имя — как к вам обращаться";
    }

    const digits = phoneDigits(form.phone);
    if (digits.length !== 11 || !digits.startsWith("7")) {
      next.phone = "Введите телефон полностью: +7 (___) ___-__-__";
    }

    if (!isCallback && !form.service) {
      next.service = "Выберите услугу";
    }

    if (!form.consent) {
      next.consent = "Нужно согласие на обработку персональных данных";
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const firstKey = Object.keys(found)[0];
      const targetId =
        firstKey === "name"
          ? `${uid}-name`
          : firstKey === "phone"
            ? `${uid}-phone`
            : firstKey === "service"
              ? `${uid}-service`
              : `${uid}-consent`;
      document.getElementById(targetId)?.focus();
      return;
    }

    setStatus("sending");
    setErrors({});

    const id = `D-${Math.floor(1000 + Math.random() * 9000)}`;
    const when = isCallback
      ? ""
      : [formatDateHuman(form.date), form.time === TIME_OPTIONS[0] ? "" : form.time]
          .filter(Boolean)
          .join(", ");

    const payload = {
      id,
      createdAt: new Date().toISOString(),
      name: form.name.trim(),
      phone: `+${phoneDigits(form.phone)}`,
      service: isCallback ? "Обратный звонок" : form.service,
      date: isCallback ? "" : form.date,
      time: isCallback ? "" : form.time,
      comment: isCallback ? "" : form.comment.trim(),
      source: "Сайт «Клиника 32»",
    };

    try {
      if (!company) {
        await sendLead(payload);
      }
      setSummary({
        id,
        name: payload.name,
        phone: payload.phone,
        service: payload.service,
        when,
        comment: payload.comment,
        variant,
      });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrors({
        form: "Не удалось отправить заявку. Позвоните нам — так быстрее.",
      });
    }
  }

  function reset() {
    setForm({
      name: "",
      phone: "",
      service: initialService || BASE_SERVICES[0],
      date: "",
      time: TIME_OPTIONS[0],
      comment: "",
      consent: false,
    });
    setErrors({});
    setSummary(null);
    setStatus("idle");
  }

  if (status === "success" && summary) {
    return (
      <div className="panel-in" role="status" aria-live="polite">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-pine text-cream">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="h-display mt-5 text-[32px] sm:text-[38px]">
          Заявка принята!
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-pine/65">
          {isCallback
            ? `Спасибо, ${summary.name}! Перезвоним на номер ${formatPhone(summary.phone)} в течение 10 минут в рабочее время.`
            : `Спасибо, ${summary.name}! Администратор перезвонит на номер ${formatPhone(summary.phone)} в течение 10 минут в рабочее время, чтобы подтвердить запись и ответить на вопросы.`}
        </p>

        <dl className="mt-6 space-y-2.5 rounded-2xl border border-line-light bg-white/70 p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-pine/50">Номер заявки</dt>
            <dd className="font-semibold">{summary.id}</dd>
          </div>
          {!isCallback && (
            <>
              {summary.service && (
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-pine/50">Услуга</dt>
                  <dd className="text-right font-semibold">
                    {summary.service}
                  </dd>
                </div>
              )}
              {summary.when && (
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-pine/50">Когда удобно</dt>
                  <dd className="text-right font-semibold">{summary.when}</dd>
                </div>
              )}
              {summary.comment && (
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-pine/50">Комментарий</dt>
                  <dd className="text-right font-semibold">
                    {summary.comment}
                  </dd>
                </div>
              )}
            </>
          )}
        </dl>

        <p className="mt-4 text-[13px] leading-relaxed text-pine/50">
          Если удобнее в мессенджере — напишите нам в{" "}
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine underline decoration-peach-2 decoration-2 underline-offset-4"
          >
            WhatsApp
          </a>{" "}
          или{" "}
          <a
            href={site.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-pine underline decoration-peach-2 decoration-2 underline-offset-4"
          >
            Telegram
          </a>
          .
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {onDone ? (
            <button type="button" className="btn btn-pine" onClick={onDone}>
              Готово
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn-outline-pine"
            onClick={reset}
          >
            Отправить ещё одну заявку
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";
  const isCustomMulti =
    !isCallback &&
    form.service.includes(", ") &&
    !BASE_SERVICES.includes(form.service);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Ваше имя
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Например, Анна"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className="field"
            required
          />
          {errors.name && (
            <p id={`${uid}-name-error`} className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="field-label">
            Телефон
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            value={form.phone}
            onChange={(event) =>
              update("phone", formatPhone(event.target.value))
            }
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            className="field"
            required
          />
          {errors.phone && (
            <p id={`${uid}-phone-error`} className="field-error">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {!isCallback && (
        <>
          <div>
            <label htmlFor={`${uid}-service`} className="field-label">
              Что вас беспокоит или что хотите сделать
            </label>
            <select
              id={`${uid}-service`}
              name="service"
              title={form.service}
              value={form.service}
              onChange={(event) => update("service", event.target.value)}
              aria-invalid={errors.service ? "true" : undefined}
              aria-describedby={
                errors.service ? `${uid}-service-error` : undefined
              }
              className="field select-arrow"
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p id={`${uid}-service-error`} className="field-error">
                {errors.service}
              </p>
            )}
            {isCustomMulti && (
              <p className="mt-1.5 text-xs leading-snug text-pine/55">
                Выбрано в калькуляторе: {form.service}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-date`} className="field-label">
                Удобная дата{" "}
                <span className="font-normal text-pine/40">
                  — необязательно
                </span>
              </label>
              <input
                id={`${uid}-date`}
                name="date"
                type="date"
                value={form.date}
                onChange={(event) => update("date", event.target.value)}
                className="field"
              />
            </div>

            <div>
              <label htmlFor={`${uid}-time`} className="field-label">
                Удобное время
              </label>
              <select
                id={`${uid}-time`}
                name="time"
                value={form.time}
                onChange={(event) => update("time", event.target.value)}
                className="field select-arrow"
              >
                {TIME_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-comment`} className="field-label">
              Комментарий{" "}
              <span className="font-normal text-pine/40">
                — необязательно
              </span>
            </label>
            <textarea
              id={`${uid}-comment`}
              name="comment"
              rows={3}
              placeholder="Что беспокоит или какие есть пожелания"
              value={form.comment}
              onChange={(event) => update("comment", event.target.value)}
              className="field resize-none"
            />
          </div>
        </>
      )}

      {/* Скрытое поле-ловушка для ботов */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-company`}>Компания</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-consent`}
          className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug text-pine/60"
        >
          <input
            id={`${uid}-consent`}
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={
              errors.consent ? `${uid}-consent-error` : undefined
            }
            className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer"
          />
          <span>
            Соглашаюсь с{" "}
            <Link
              href="/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine underline decoration-line-light underline-offset-2 hover:decoration-pine"
            >
              политикой конфиденциальности
            </Link>{" "}
            и обработкой персональных данных
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-error`} className="field-error">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#e5b7af] bg-[#fdf1ee] px-4 py-3 text-sm text-[#8f2610]"
        >
          <span className="mt-0.5 shrink-0">
            <Phone className="h-4 w-4" />
          </span>
          <span>
            Не удалось отправить заявку. Позвоните нам:{" "}
            <a
              href={site.phoneHref}
              className="font-bold underline underline-offset-2"
            >
              {site.phone}
            </a>{" "}
            или попробуйте ещё раз.
          </span>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-pine w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {sending ? (
            "Отправляем…"
          ) : isCallback ? (
            <>
              <Phone className="h-[18px] w-[18px]" />
              Жду звонка
            </>
          ) : (
            <>
              Записаться на приём
              <ArrowRight className="h-[18px] w-[18px]" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-pine/50">
          {isCallback
            ? "Перезвоним в течение 10 минут в рабочее время"
            : "Администратор перезвонит в течение 10 минут и подтвердит запись"}
        </p>
      </div>
    </form>
  );
}
