import { ArrowUpRight, MapPin } from "@/components/icons";
import { site } from "@/lib/site";

const horizontalRoads = [-20, 40, 96, 152, 208, 264, 320, 378];
const verticalRoads = [
  -80, -10, 58, 126, 194, 262, 330, 398, 466, 534, 602, 670, 738, 806,
  874,
];

export function MapCard() {
  return (
    <a
      href={site.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Открыть адрес стоматологии «32» на Яндекс Картах"
      className="group relative mt-3 block h-[270px] overflow-hidden rounded-[26px] border border-line-dark bg-mint sm:h-[290px]"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <rect width="800" height="360" fill="#cfe6dd" />

        <g transform="rotate(-16 400 180)">
          {/* Сквер и кварталы */}
          <rect
            x="610"
            y="-30"
            width="150"
            height="105"
            rx="18"
            fill="#b9dccf"
          />
          <path
            d="M-60 40 C 110 10, 250 95, 420 55 S 700 5, 880 60 L 880 -60 L -60 -60 Z"
            fill="#c3e0d5"
          />

          {/* Улицы */}
          {horizontalRoads.map((y, index) => (
            <line
              key={`h-${y}`}
              x1="-120"
              x2="920"
              y1={y}
              y2={y}
              stroke={index % 3 === 1 ? "#f7f3ec" : "#b7d9cd"}
              strokeWidth={index % 3 === 1 ? 12 : 4}
            />
          ))}
          {verticalRoads.map((x, index) => (
            <line
              key={`v-${x}`}
              x1={x}
              x2={x}
              y1="-140"
              y2="500"
              stroke={index % 4 === 2 ? "#f7f3ec" : "#b7d9cd"}
              strokeWidth={index % 4 === 2 ? 12 : 4}
            />
          ))}

          <text
            x="300"
            y="140"
            fill="#4f7a6f"
            fontSize="11"
            letterSpacing="2.4"
            fontFamily="Arial, sans-serif"
          >
            УЛ. МАЛАЯ ДМИТРОВКА
          </text>
          <text
            x="140"
            y="238"
            fill="#5d857b"
            fontSize="10"
            letterSpacing="2.2"
            fontFamily="Arial, sans-serif"
          >
            ДЕГТЯРНЫЙ ПЕР.
          </text>
          <text
            x="646"
            y="12"
            fill="#47705e"
            fontSize="10"
            letterSpacing="2.2"
            fontFamily="Arial, sans-serif"
          >
            СКВЕР
          </text>
        </g>

        {/* Маршрут от метро */}
        <path
          d="M26 342 C 150 322, 214 268, 320 258 S 466 214, 552 156"
          fill="none"
          stroke="#b25f38"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="1 11"
        />
        <circle cx="26" cy="342" r="6" fill="#123c36" opacity="0.75" />

        {/* Метка клиники */}
        <circle cx="552" cy="156" r="34" fill="#123c36" opacity="0.12" />
        <circle cx="552" cy="156" r="21" fill="#123c36" opacity="0.2" />
        <circle cx="552" cy="156" r="13" fill="#123c36" />
        <circle cx="552" cy="156" r="4.5" fill="#f7f3ec" />
      </svg>

      <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[11px] font-bold text-pine backdrop-blur-sm">
        м. «Чеховская» · 4 минуты
      </span>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cream via-cream/85 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-pine/55">
            <MapPin className="h-3.5 w-3.5 text-clay" />
            Мы на карте
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-pine">
            ул. Малая Дмитровка, 14, стр. 2
          </p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pine text-cream transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </a>
  );
}
