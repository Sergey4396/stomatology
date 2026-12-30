"use client";

import { useBooking } from "@/components/BookingProvider";
import { ArrowRight, Phone } from "@/components/icons";
import { site } from "@/lib/site";

export function MobileBar() {
  const { openBooking } = useBooking();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-light bg-cream/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg gap-2.5">
        <a
          href={site.phoneHref}
          className="btn btn-outline-pine flex-1 px-4 py-3.5 text-sm"
        >
          <Phone className="h-[17px] w-[17px]" />
          Позвонить
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="btn btn-pine flex-[1.15] px-4 py-3.5 text-sm"
        >
          Записаться
          <ArrowRight className="h-[17px] w-[17px]" />
        </button>
      </div>
    </div>
  );
}
