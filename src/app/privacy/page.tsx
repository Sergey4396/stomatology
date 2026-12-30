import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ArrowRight, Mail, Phone } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Политика обработки персональных данных пользователей сайта стоматологии «32».",
  alternates: { canonical: "/privacy/" },
};

const sections = [
  {
    title: "1. Общие положения",
    paragraphs: [
      "Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта стоматологии «32» (далее — Сайт) и разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».",
      "Оператор персональных данных — медицинская организация, осуществляющая деятельность под наименованием «Стоматология „32“», адрес: 127006, г. Москва, ул. Малая Дмитровка, 14, стр. 2 (далее — Оператор).",
      "Используя Сайт и отправляя заявку через формы обратной связи, пользователь подтверждает согласие с условиями настоящей Политики.",
    ],
  },
  {
    title: "2. Какие данные мы обрабатываем",
    paragraphs: [
      "Данные, которые пользователь указывает сам: имя, номер телефона, интересующая услуга, удобные дата и время визита, комментарий к заявке.",
      "Обезличенные технические данные, которые передаёт браузер: IP-адрес, сведения о браузере и устройстве, файлы cookie, данные о посещённых страницах. Они используются только для корректной работы Сайта и статистики.",
    ],
  },
  {
    title: "3. Данные о здоровье",
    paragraphs: [
      "Сведения о жалобах и состоянии зубов, которые пользователь добровольно указывает в комментарии к заявке, относятся к особой категории персональных данных. Они используются исключительно для подготовки врача к приёму и оказания медицинской помощи и не передаются третьим лицам, кроме случаев, предусмотренных законодательством.",
    ],
  },
  {
    title: "4. Цели обработки",
    paragraphs: [
      "Обработка заявки, обратный звонок, запись на консультацию и лечение, консультирование по услугам и стоимости.",
      "Улучшение работы Сайта и качества сервиса. Мы не используем контактные данные для рассылок без отдельного согласия пользователя.",
    ],
  },
  {
    title: "5. Правовые основания",
    paragraphs: [
      "Согласие пользователя на обработку персональных данных, выраженное при отправке формы на Сайте, а также необходимость подготовки и оказания медицинских услуг.",
    ],
  },
  {
    title: "6. Хранение и защита",
    paragraphs: [
      "Персональные данные хранятся не дольше, чем это необходимо для целей обработки, либо до отзыва согласия пользователем. Оператор принимает необходимые организационные и технические меры для защиты данных от неправомерного доступа, изменения, раскрытия или уничтожения.",
      "Передача данных третьим лицам не осуществляется, за исключением случаев, прямо предусмотренных законодательством Российской Федерации.",
    ],
  },
  {
    title: "7. Права пользователя",
    paragraphs: [
      "Пользователь вправе запросить информацию об обработке своих данных, потребовать их уточнения, блокирования или удаления, а также отозвать согласие на обработку. Для этого достаточно направить обращение на электронную почту Оператора.",
      "Сайт может использовать файлы cookie, чтобы запоминать предпочтения и собирать обезличенную статистику. Пользователь может отключить cookie в настройках браузера.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-pine text-cream">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Logo inverted />
          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-sm font-bold text-cream transition-colors hover:text-peach sm:inline-flex"
            >
              <Phone className="h-4 w-4 text-peach" />
              {site.phone}
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-[13px] font-semibold text-cream/85 transition-colors hover:border-cream/60 hover:text-cream"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              На сайт
            </Link>
          </div>
        </div>
      </header>

      <main className="wrap max-w-3xl py-14 sm:py-20">
        <p className="eyebrow text-pine/55">Документы</p>
        <h1 className="h-display mt-5 text-[clamp(2.3rem,5vw,3.7rem)]">
          Политика{" "}
          <em className="italic text-clay">конфиденциальности</em>
        </h1>
        <p className="mt-4 text-sm text-pine/50">
          Редакция от 1 декабря 2026 года
        </p>

        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="h-display text-[26px] leading-tight text-pine">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-3 text-[15px] leading-relaxed text-pine/70"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="h-display text-[26px] leading-tight text-pine">
              8. Контакты
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-pine/70">
              По вопросам обработки персональных данных и отзыва согласия
              свяжитесь с нами:
            </p>
            <div className="mt-6 rounded-[26px] border border-line-light bg-white p-6">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2.5 font-display text-[27px] font-semibold leading-none text-pine transition-colors hover:text-clay"
              >
                <Phone className="h-5 w-5 text-clay" />
                {site.phone}
              </a>
              <p className="mt-4 flex items-center gap-2.5 text-[15px] text-pine/65">
                <Mail className="h-4 w-4 text-clay" />
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-pine underline decoration-line-light underline-offset-4 hover:decoration-pine"
                >
                  {site.email}
                </a>
              </p>
              <p className="mt-3 text-[15px] text-pine/65">{site.address}</p>
            </div>
          </section>
        </div>

        <Link href="/" className="btn btn-pine mt-10">
          <ArrowRight className="h-4 w-4 rotate-180" />
          Вернуться на главную
        </Link>
      </main>
    </div>
  );
}
