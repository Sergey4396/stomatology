import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowLeftRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.6 3.5h2.6l1.3 4-1.9 1.4a12.6 12.6 0 0 0 6.5 6.5l1.4-1.9 4 1.3v2.6a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2.2c-5.4 0-9.8 4.4-9.8 9.8 0 1.7.5 3.4 1.3 4.9L2.2 21.8l5-1.3c1.5.8 3.1 1.2 4.8 1.2 5.4 0 9.8-4.4 9.8-9.8S17.4 2.2 12 2.2Zm0 17.9c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3a8.1 8.1 0 1 1 6.9 3.7Zm4.4-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.1-.3.2-.5 0-.2 0-.3-.1-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9 1-.9 2.3s.9 2.6 1 2.8c.1.2 1.8 2.9 4.5 4 2.2.9 2.7.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function Telegram(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M21.4 4.1 2.9 11.3c-1.3.5-1.3 1.3-.2 1.6l4.7 1.5 1.8 5.5c.2.6.4.8 1 .8.5 0 .7-.2 1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.6-1.5Zm-12 9.4-.2 4.1-1.3-4 9-6.7c.3-.2.5-.1.3.1l-7.8 6.5Z" />
    </svg>
  );
}

export function Star(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function Calendar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Minus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function Quote(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M9.6 5.4C6 7 4 9.9 4 13.5c0 3 1.9 5.1 4.5 5.1 2.3 0 4-1.7 4-3.9 0-2.1-1.5-3.7-3.5-3.7-.3 0-.6 0-.8.1.4-1.5 1.6-2.7 3.4-3.6l-2-2Zm9.1 0c-3.6 1.6-5.6 4.5-5.6 8.1 0 3 1.9 5.1 4.5 5.1 2.3 0 4-1.7 4-3.9 0-2.1-1.5-3.7-3.5-3.7-.3 0-.6 0-.8.1.4-1.5 1.6-2.7 3.4-3.6l-2-2Z" />
    </svg>
  );
}

/* --- Иконки услуг --- */

export function ScanIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
      <path d="M8 14c0-2.8 1.8-5 4-5s4 2.2 4 5M8.5 14.5h7" />
      <path d="M12 9v5.5" />
    </svg>
  );
}

export function ToothIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5.6c1.6-1.5 4.9-2.4 6.6-.4 1.7 2 1.2 5.2.6 7.6-.5 2.2-.8 3.4-1.2 5.4-.4 2-1.4 2.8-2.3 2.5-1.2-.4-1.4-2.4-1.9-4.4-.3-1.2-.9-2-1.8-2s-1.5.8-1.8 2c-.5 2-.7 4-1.9 4.4-.9.3-1.9-.5-2.3-2.5-.4-2-.7-3.2-1.2-5.4C4.2 10.4 3.7 7.2 5.4 5.2c1.7-2 5-1.1 6.6.4Z" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5c.6 4.3 2.2 5.9 6.5 6.5-4.3.6-5.9 2.2-6.5 6.5-.6-4.3-2.2-5.9-6.5-6.5 4.3-.6 5.9-2.2 6.5-6.5Z" />
      <path d="M18.5 15.5c.3 1.9 1 2.6 2.9 2.9-1.9.3-2.6 1-2.9 2.9-.3-1.9-1-2.6-2.9-2.9 1.9-.3 2.6-1 2.9-2.9ZM5 3v4M3 5h4" />
    </svg>
  );
}

export function ImplantIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8.5 4.5h7V8h-7zM10 8c0 1.4 1 2.2 2 2.2s2-.8 2-2.2" />
      <path d="M12 10.2v10M9.5 12.5h5M9.8 15h4.4M10.2 17.5h3.6M11 20l1 1 1-1" />
    </svg>
  );
}

export function AlignerIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 9c2.4-1.3 4.9-2 7.5-2s5.1.7 7.5 2c-.3 4.3-2 7.3-4.7 9.5-1 .8-1.8 1.2-2.8 1.2s-1.8-.4-2.8-1.2C6.5 16.3 4.8 13.3 4.5 9Z" />
      <path d="M8 9.5v5.2M11.2 8v9M14.8 8v9M18 9.5v5.2M4.5 9h15" />
    </svg>
  );
}

export function SmileIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14.2c1.1 1.5 2.4 2.2 4 2.2s2.9-.7 4-2.2" />
      <path d="M9 9.5h.01M15 9.5h.01" strokeWidth="2.4" />
      <path d="M9.2 13.8c1.9.5 3.7.5 5.6 0" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20.2S4 15.4 4 9.4A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.4c0 6-8 10.8-8 10.8Z" />
      <path d="M9 11.5h2l1-1.8 1.5 3 1-1.2H16" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 5 5.7v5.5c0 4.3 2.8 7.7 7 9.8 4.2-2.1 7-5.5 7-9.8V5.7L12 3Z" />
      <path d="M12 8v8M8.5 11.5h7" />
    </svg>
  );
}

export type ServiceIconName =
  | "tooth"
  | "sparkle"
  | "implant"
  | "aligner"
  | "smile"
  | "heart"
  | "shield"
  | "scan";

export function ServiceIconMap({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "tooth":
      return <ToothIcon className={className} />;
    case "sparkle":
      return <SparkleIcon className={className} />;
    case "implant":
      return <ImplantIcon className={className} />;
    case "aligner":
      return <AlignerIcon className={className} />;
    case "smile":
      return <SmileIcon className={className} />;
    case "heart":
      return <HeartIcon className={className} />;
    case "shield":
      return <ShieldIcon className={className} />;
    case "scan":
      return <ScanIcon className={className} />;
  }
}
