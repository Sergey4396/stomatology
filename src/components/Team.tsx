import Image from "next/image";
import type { CSSProperties } from "react";
import { team } from "@/lib/site";

export function Team() {
  return (
    <section id="team" className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="eyebrow text-pine/55">Врачи</p>
            <h2 className="h-display mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
              Специалисты, которым{" "}
              <em className="italic text-clay">спокойно доверяют</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-pine/65 lg:text-right">
            Все врачи — штатные сотрудники клиники с профильным образованием и
            регулярным повышением квалификации.
          </p>
        </div>

        <div className="mt-11 grid gap-x-5 gap-y-9 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((member, index) => (
            <article
              key={member.name}
              data-reveal
              style={
                { "--reveal-delay": `${(index % 4) * 80}ms` } as CSSProperties
              }
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-cream">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-pine backdrop-blur-sm">
                  {member.experience}
                </span>
              </div>
              <h3 className="h-display mt-4 text-[25px] leading-none">
                {member.name}
              </h3>
              <p className="mt-2 text-sm font-semibold leading-snug text-clay">
                {member.role}
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-pine/55">
                {member.education}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
