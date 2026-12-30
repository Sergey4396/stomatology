import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-5 text-center text-pine">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-mint opacity-70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-120px] left-[-8%] h-[360px] w-[360px] rounded-full bg-peach/60 blur-3xl"
      />
      <div className="relative">
        <p className="h-display text-[26vw] leading-none text-pine/15 sm:text-[200px]">
          404
        </p>
        <h1 className="h-display mt-2 text-4xl sm:text-6xl">
          Такой страницы <em className="italic text-clay">нет</em>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-pine/65">
          Возможно, ссылка устарела или в адресе опечатка. Вернитесь на
          главную — там услуги, цены и запись на приём.
        </p>
        <Link href="/" className="btn btn-pine mt-8">
          На главную
        </Link>
        <p className="mt-5 text-sm text-pine/55">
          Или позвоните:{" "}
          <a
            href={site.phoneHref}
            className="font-bold text-pine underline decoration-peach-2 decoration-2 underline-offset-4"
          >
            {site.phone}
          </a>
        </p>
      </div>
    </main>
  );
}
