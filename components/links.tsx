import type { ReactNode } from "react";

export type NexLink = {
  label: string;
  detail: string;
  href: string;
  icon: ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const Globe = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <circle cx="12" cy="12" r="9" {...stroke} />
    <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" {...stroke} />
  </svg>
);
const Chat = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" {...stroke} />
    <path d="M9 10.5c.5 1.8 2 3.3 3.8 3.8l1.2-1.1 2 .9-.4 1.9c-3.8.3-7.6-3.5-7.3-7.3l1.9-.4.9 2z" {...stroke} strokeWidth={1.4} />
  </svg>
);
const Camera = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...stroke} />
    <circle cx="12" cy="12" r="4" {...stroke} />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
  </svg>
);
const Briefcase = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" {...stroke} />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" {...stroke} />
  </svg>
);
const Code = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" {...stroke} />
  </svg>
);

// Taken from the footer and Internship page of nexlevr.app.
export const links: NexLink[] = [
  { label: "Website", detail: "nexlevr.app", href: "https://www.nexlevr.app", icon: <Globe /> },
  {
    label: "WhatsApp channel",
    detail: "Updates and new tasks",
    href: "https://whatsapp.com/channel/0029VagpP7n6RGJARH1bEJ2Z",
    icon: <Chat />,
  },
  { label: "Instagram", detail: "@nexlevr", href: "https://www.instagram.com/nexlevr/", icon: <Camera /> },
  { label: "LinkedIn", detail: "Nexlevr", href: "https://www.linkedin.com/company/103313540/", icon: <Briefcase /> },
  { label: "GitHub", detail: "Internship tasks and code", href: "https://github.com/Nexlevr", icon: <Code /> },
];
