"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { pushEvent } from "@/lib/analytics";
import { useLocale } from "@/lib/i18n/locale";
import { ui } from "@/lib/i18n/ui";
import { t } from "@/lib/i18n/types";

const PORTAL_ID = "26258430";
const CONTACT_FORM_ID = "99ae255d-2016-45ce-ae96-898987bdb82a";
const REGION = "eu1";
const SCRIPT_SRC = `https://js-${REGION}.hsforms.net/forms/embed/${PORTAL_ID}.js`;

declare global {
  interface Window {
    __HS__FORMS__EMBED__?: unknown;
  }
}

/**
 * HubSpot's embed script renders every .hs-form-frame once and then marks
 * itself as started in window.__HS__FORMS__EMBED__. Client-side navigation
 * remounts this component without a page load, so the marker is cleared and
 * the script re-added on every mount, or the form would stay empty.
 */
export default function HubSpotForm({
  className,
  formId = CONTACT_FORM_ID,
  formLocation = "page",
  privacyNote,
}: {
  className?: string;
  formId?: string;
  /** Distinguishes a successful lead from a click, and one page from another. */
  formLocation?: string;
  privacyNote?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { locale, href } = useLocale();
  const localeRef = useRef(locale);
  const locationRef = useRef(formLocation);

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  useEffect(() => {
    locationRef.current = formLocation;
  }, [formLocation]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    frame.replaceChildren();

    const onSuccess = (event: Event) => {
      const submittedFormId = (event as CustomEvent<{ formId?: string }>).detail
        ?.formId;
      if (submittedFormId && submittedFormId !== formId) return;
      pushEvent("generate_lead", {
        form_location: locationRef.current,
        locale: localeRef.current,
      });
    };
    window.addEventListener("hs-form-event:on-submission:success", onSuccess);

    document
      .querySelectorAll<HTMLScriptElement>("script[data-hs-embed]")
      .forEach((s) => s.remove());
    delete window.__HS__FORMS__EMBED__;

    const script = document.createElement("script");
    script.src = `${SCRIPT_SRC}?t=${Date.now()}`;
    script.defer = true;
    script.dataset.hsEmbed = formId;
    document.body.appendChild(script);

    return () => {
      window.removeEventListener(
        "hs-form-event:on-submission:success",
        onSuccess
      );
      script.remove();
      frame.replaceChildren();
    };
  }, [formId]);

  return (
    <>
      <div
        ref={frameRef}
        className={`hs-form-frame${className ? ` ${className}` : ""}`}
        data-region={REGION}
        data-form-id={formId}
        data-portal-id={PORTAL_ID}
      />
      <p className="form-privacy-note">
        {privacyNote ?? t(ui.formPrivacyNote, locale)}{" "}
        <Link href={href("/personvern")}>{t(ui.formPrivacyLink, locale)}</Link>.
      </p>
    </>
  );
}
