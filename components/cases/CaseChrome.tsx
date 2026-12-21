"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import CookieSettingsButton from "@/components/analytics/CookieSettingsButton";
import SiteNav from "@/components/sections/SiteNav";
import { home, homeNav } from "@/lib/content/home";
import { pageNav } from "@/lib/nav";
import { useLocale } from "@/lib/i18n/locale";
import { ui } from "@/lib/i18n/ui";
import { t } from "@/lib/i18n/types";
import "@/app/cases.css";

export default function CaseChrome({
  children,
  contactHref,
  onContactClick,
}: {
  children: ReactNode;
  contactHref?: string;
  onContactClick?: () => void;
}) {
  const { locale, href } = useLocale();

  useEffect(() => {
    document.body.dataset.mode = "marketing";
    return () => {
      delete document.body.dataset.mode;
    };
  }, []);

  return (
    <div className="case">
      <SiteNav
        subpage
        contactHref={contactHref}
        onContactClick={onContactClick}
      />
      <main>{children}</main>
      <footer className="case-footer">
        <div className="case-wrap case-footer-grid">
          <Link href={href("/")} className="case-footer-lockup">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/lockup-99x-dark.svg" alt="Incrementi, a 99x company" />
          </Link>
          <p>
            {t(home.footer.legalName, locale)} · {t(home.footer.orgNr, locale)}
            {" · "}
            {t(home.footer.address, locale)}
          </p>
          <nav aria-label="Footer">
            {pageNav(locale).map(({ href: path, key }) => (
              <Link key={path} href={href(path)}>{t(homeNav[key], locale)}</Link>
            ))}
            <Link href={href("/personvern")}>{t(ui.privacy, locale)}</Link>
            <CookieSettingsButton />
          </nav>
        </div>
      </footer>
    </div>
  );
}
