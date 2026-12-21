import { homeNav, servicePages } from "@/lib/content/home";
import type { Locale } from "@/lib/i18n/config";

/** Homepage section anchors (primary IA). */
export const HOME_ANCHORS = [
  { href: "/#slik-jobber-vi", key: "journey" as const, id: "slik-jobber-vi" },
  { href: "/#hva-vi-leverer", key: "deliver" as const, id: "hva-vi-leverer" },
  { href: "/#hvorfor-oss", key: "why" as const, id: "hvorfor-oss" },
  { href: "/#om-oss", key: "about" as const, id: "om-oss" },
  { href: "/#faq", key: "faq" as const, id: "faq" },
] as const;

type PageNavItem = {
  href: string;
  key: keyof typeof homeNav;
  norwegianOnly?: boolean;
};

/** Secondary page links. Platform and the old results pages stay hidden. */
export const PAGE_NAV: readonly PageNavItem[] = [
  { href: "/cases", key: "cases" },
  { href: "/ressurser", key: "resources", norwegianOnly: true },
];

export function pageNav(locale: Locale) {
  return PAGE_NAV.filter((item) => !item.norwegianOnly || locale === "no");
}

/** Undermenyen under hvert ankerpunkt i hovedmenyen. */
export const ANCHOR_SUBMENUS: Partial<
  Record<(typeof HOME_ANCHORS)[number]["key"], typeof servicePages>
> = {
  deliver: servicePages,
};

export { homeNav };
