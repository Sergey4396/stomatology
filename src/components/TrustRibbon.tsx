import { Check } from "@/components/icons";
import { trustItems } from "@/lib/site";

export function TrustRibbon() {
  return (
    <section
      aria-label="Преимущества клиники"
      className="border-y border-line-light bg-cream-2 py-5"
    >
      <div className="wrap flex flex-wrap justify-center gap-x-8 gap-y-3">
        {trustItems.map((item) => (
          <span
            key={item}
            className="flex items-center gap-2 text-[13px] font-semibold text-pine/80 sm:text-sm"
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pine text-cream">
              <Check className="h-3 w-3" />
            </span>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
