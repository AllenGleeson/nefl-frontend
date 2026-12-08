// Hover tooltip for controls that are switched off because the site is a
// display-only demo (email, phone, sponsor links, the contact form).
//
// Add `demoTipHost` to the element that should show it, then put <DemoTip>
// inside that element:
//
//   <span className={`inline-flex ... ${demoTipHost}`}>
//     info@example.com
//     <DemoTip>{demoMessages.email}</DemoTip>
//   </span>

import type { ReactNode } from "react";

/** Classes for the element the tooltip sits on: positions it and shows the disabled cursor
 * (important, so it beats the pointer cursor that buttonStyles() sets). */
export const demoTipHost = "relative group/demo cursor-not-allowed!";

export const demoMessages = {
  email: "This is a demo site, so emails can't be sent",
  phone: "This is a demo site, so this number can't be called",
  sponsor: "This is a demo site, so sponsor links are turned off",
  send: "This is a demo site, so messages can't be sent",
  link: "This is a demo site, so external links are turned off",
  directions: "This is a demo site, so directions are turned off",
  page: "This is a demo site, so this page hasn't been written",
} as const;

type Props = {
  children: ReactNode;
  /** Set when the host is focusable and points aria-describedby at this id. */
  id?: string;
};

export default function DemoTip({ children, id }: Props) {
  return (
    <span
      id={id}
      role={id ? "tooltip" : undefined}
      aria-hidden={id ? undefined : true}
      className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[16rem] -translate-x-1/2 rounded-lg bg-[var(--md-inverse-surface)] px-3 py-1.5 text-center text-xs font-medium normal-case tracking-normal text-[var(--md-inverse-on-surface)] shadow-lg opacity-0 transition-opacity duration-150 group-hover/demo:opacity-100 group-focus-within/demo:opacity-100"
    >
      {children}
    </span>
  );
}
