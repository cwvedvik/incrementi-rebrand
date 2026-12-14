"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CaseChrome from "@/components/cases/CaseChrome";
import CaseRecord, { type RecordSheet } from "@/components/cases/CaseRecord";
import { IconArrowUpRight } from "@/components/icons";
import HubSpotForm from "@/components/sections/HubSpotForm";
import { pushEvent } from "@/lib/analytics";
import {
  caseLibrary,
  getPublishedCase,
  type CaseImage,
  type CaseQuote,
  type CaseSheet,
  type CaseStudy,
  type CaseTable,
} from "@/lib/content/caseStudies";
import { useLocale } from "@/lib/i18n/locale";
import type { Locale } from "@/lib/i18n/config";
import { t, tList } from "@/lib/i18n/types";
import { getPerson, personPath } from "@/lib/people";
import "@/app/cases.css";

type Placement = "hero" | "sticky" | "close" | "nav";

function localizeSheet(sheet: CaseSheet, locale: Locale): RecordSheet {
  return {
    id: sheet.id,
    kicker: t(sheet.kicker, locale),
    note: sheet.note ? t(sheet.note, locale) : undefined,
    rows: sheet.rows.map((row) => ({
      value: t(row.value, locale),
      label: t(row.label, locale),
      emphasis: row.emphasis,
    })),
  };
}

function CasePhoto({
  image,
  locale,
  priority = false,
}: {
  image: CaseImage;
  locale: Locale;
  priority?: boolean;
}) {
  return (
    <figure className="case-photo">
      <Image
        src={image.src}
        alt={t(image.alt, locale)}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(min-width: 980px) 640px, 100vw"
      />
      <figcaption>{t(image.credit, locale)}</figcaption>
    </figure>
  );
}

function Quote({ quote, locale }: { quote: CaseQuote; locale: Locale }) {
  return (
    <blockquote className="case-quote">
      <p>{t(quote.text, locale)}</p>
      <footer>
        <cite>{quote.name}</cite>
        <span>{t(quote.role, locale)}</span>
      </footer>
    </blockquote>
  );
}

function DataTable({ table, locale }: { table: CaseTable; locale: Locale }) {
  const headers = tList(table.headers, locale);
  return (
    <div className="case-table-wrap">
      <table className="case-table">
        <caption>{t(table.caption, locale)}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header || "corner"} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => {
            const cells = tList(row.cells, locale);
            return (
              <tr key={cells[0]} data-emphasis={row.emphasis ? "true" : "false"}>
                {cells.map((cell, index) =>
                  index === 0 ? (
                    <th key={cell} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={`${cells[0]}-${index}`}>{cell}</td>
                  ),
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function CtaLink({
  href,
  label,
  onClick,
  className = "mkt-btn mkt-btn-primary",
}: {
  href: string;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <a className={className} href={href} onClick={onClick}>
      {label}
      <span className="mkt-btn-icon" aria-hidden="true">
        <IconArrowUpRight width={14} height={14} />
      </span>
    </a>
  );
}

export default function CaseStudyView({ slug }: { slug: string }) {
  const study = getPublishedCase(slug);
  if (!study) return null;
  return <CaseStudy study={study} />;
}

function CaseStudy({ study }: { study: CaseStudy }) {
  const { locale, href } = useLocale();
  const page = `cases/${study.slug}`;
  const sectionIds = [study.problem.id, ...study.chapters.map((chapter) => chapter.id)];
  const sheets = [
    localizeSheet(study.problem.sheet, locale),
    ...study.chapters.map((chapter) => localizeSheet(chapter.sheet, locale)),
  ];
  const sectionKey = sectionIds.join("|");
  const [active, setActive] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const [stepName, setStepName] = useState("");
  const announced = useRef(false);
  const lockUntil = useRef(0);
  const heroRef = useRef<HTMLElement>(null);
  const endRef = useRef<HTMLElement>(null);
  const authors = study.authors.flatMap((author) => {
    const person = getPerson(author.slug);
    if (!person) return [];
    return [
      {
        slug: author.slug,
        name: author.byline ?? person.name,
        photo: person.photo,
        email: person.email,
        role: t(person.role, locale),
        href: href(personPath(author.slug)),
      },
    ];
  });

  function track(placement: Placement) {
    pushEvent("contact_click", { method: "cta", placement, page });
  }

  function trackEmail() {
    pushEvent("contact_click", { method: "email", placement: "close", page });
  }

  function focusChapter(index: number) {
    setActive(index);
    lockUntil.current = performance.now() + 900;
  }

  useEffect(() => {
    const ids = sectionKey.split("|");
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < lockUntil.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        const current = ids
          .filter((id) => visible.has(id))
          .sort((a, b) => (visible.get(b) ?? 0) - (visible.get(a) ?? 0))[0];
        if (current) setActive(ids.indexOf(current));
      },
      { rootMargin: "-18% 0px -42% 0px", threshold: [0.2, 0.45, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sectionKey]);

  useEffect(() => {
    const hero = heroRef.current;
    const end = endRef.current;
    if (!hero || !end) return;
    let heroGone = false;
    let endVisible = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroGone = !entry.isIntersecting;
        if (entry.target === end) endVisible = entry.isIntersecting;
      }
      setShowBar(heroGone && !endVisible);
    });
    observer.observe(hero);
    observer.observe(end);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const record = document.querySelector<HTMLElement>(".case-record-col .case-record");
    if (!record) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    record.scrollTo({ top: record.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  useEffect(() => {
    if (!announced.current) {
      announced.current = true;
      return;
    }
    const name =
      active === 0
        ? t(study.problem.eyebrow, locale)
        : t(study.chapters[active - 1]?.nav ?? study.problem.eyebrow, locale);
    setStepName(name);
  }, [active, locale, study]);

  function renderRecord(step: number) {
    return (
      <CaseRecord
        sheets={sheets}
        active={step}
        label={t(caseLibrary.recordLabel, locale)}
        span={t(caseLibrary.recordSpan, locale)}
      />
    );
  }

  return (
    <CaseChrome contactHref="#kontakt" onContactClick={() => track("nav")}>
      <p className="case-sr" aria-live="polite">
        {stepName}
      </p>
      <header className="case-hero" ref={heroRef}>
        <div className="case-wrap case-hero-grid">
          <CasePhoto image={study.hero} locale={locale} priority />
          <div className="case-hero-copy">
            <p className="case-kicker">{study.client}</p>
            <h1>{t(study.title, locale)}</h1>
            <p className="case-dek">{t(study.dek, locale)}</p>
            <div className="case-byline">
              <div className="case-byline-photos">
                {authors.map((author) =>
                  author.photo ? (
                    <Image
                      key={author.slug}
                      src={author.photo}
                      alt=""
                      width={44}
                      height={44}
                    />
                  ) : null,
                )}
              </div>
              <p>
                {t(caseLibrary.byline, locale)}{" "}
                {authors.map((author, index) => (
                  <span key={author.slug}>
                    {index > 0 ? (locale === "no" ? " og " : " and ") : null}
                    <Link href={author.href}>{author.name}</Link>
                  </span>
                ))}
                {t(caseLibrary.bylineAfter, locale)}
              </p>
            </div>
            <div className="case-hero-actions">
              <CtaLink
                href="#kontakt"
                label={t(study.cta, locale)}
                onClick={() => track("hero")}
              />
              <p>{t(study.ctaNote, locale)}</p>
            </div>
            <dl className="case-kpis">
              {study.kpis.map((kpi) => (
                <div key={kpi.label.no}>
                  <dt>{t(kpi.value, locale)}</dt>
                  <dd>{t(kpi.label, locale)}</dd>
                </div>
              ))}
            </dl>
            <p className="case-asof">
              {t(study.asOf, locale)}. {t(study.sourceNote, locale)}
            </p>
          </div>
        </div>
      </header>

      <div className="case-wrap">
        <nav className="case-jumps" aria-label={t(caseLibrary.chapterNav, locale)}>
          {study.chapters.map((chapter, index) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={active === index + 1 ? "true" : undefined}
              onClick={() => focusChapter(index + 1)}
            >
              <span>{index + 1}</span>
              {t(chapter.nav, locale)}
            </a>
          ))}
        </nav>

        <div className="case-story">
          <aside className="case-record-col">
            {renderRecord(active)}
            <nav className="case-record-nav" aria-label={t(caseLibrary.chapterNav, locale)}>
              {study.chapters.map((chapter, index) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={active === index + 1 ? "true" : undefined}
                  onClick={() => focusChapter(index + 1)}
                >
                  <span>{index + 1}</span>
                  {t(chapter.nav, locale)}
                </a>
              ))}
            </nav>
          </aside>

          <div className="case-column">
            <section className="case-chapter" id={study.problem.id}>
              <div className="case-record-inline">{renderRecord(active)}</div>
              <p className="case-kicker">{t(study.problem.eyebrow, locale)}</p>
              <h2>{t(study.problem.title, locale)}</h2>
              {tList(study.problem.body, locale).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>

            <p className="case-bridge">{t(study.bridge, locale)}</p>

            {study.chapters.map((chapter, index) => (
              <section className="case-chapter" id={chapter.id} key={chapter.id}>
                <p className="case-kicker">{t(chapter.eyebrow, locale)}</p>
                <h2>{t(chapter.title, locale)}</h2>
                <div className="case-record-inline">{renderRecord(index + 1)}</div>
                {chapter.image ? <CasePhoto image={chapter.image} locale={locale} /> : null}
                {tList(chapter.body, locale).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {chapter.quote ? <Quote quote={chapter.quote} locale={locale} /> : null}
                {chapter.table ? <DataTable table={chapter.table} locale={locale} /> : null}
              </section>
            ))}
          </div>
        </div>
      </div>

      <section className="case-close" id="kontakt" ref={endRef}>
        <div className="case-wrap case-close-grid">
          <div>
            <p className="case-kicker">{t(study.close.eyebrow, locale)}</p>
            <h2>{t(study.close.title, locale)}</h2>
            <p className="case-dek">{t(study.close.lead, locale)}</p>
            <CtaLink
              href="#kontakt"
              label={t(study.cta, locale)}
              onClick={() => track("close")}
            />
            <p className="case-emails">
              {t(study.close.emailIntro, locale)}{" "}
              {authors.map((author, index) =>
                author.email ? (
                  <span key={author.slug}>
                    {index > 0 ? (locale === "no" ? " eller " : " or ") : null}
                    <a href={`mailto:${author.email}`} onClick={trackEmail}>
                      {author.name}
                    </a>
                  </span>
                ) : null,
              )}
              .
            </p>
            <ul className="case-people">
              {authors.map((author) => (
                <li key={author.slug}>
                  {author.photo ? (
                    <Image src={author.photo} alt="" width={56} height={56} />
                  ) : null}
                  <p>
                    <Link href={author.href}>{author.name}</Link>
                    <span>{author.role}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-card mkt-hubspot-card">
            <h3>{t(study.close.formTitle, locale)}</h3>
            <HubSpotForm formLocation={page} />
          </div>
        </div>
      </section>

      {showBar ? (
        <div className="case-bar">
          <p>{t(caseLibrary.barNote, locale)}</p>
          <CtaLink
            href="#kontakt"
            label={t(study.cta, locale)}
            onClick={() => track("sticky")}
          />
        </div>
      ) : null}
    </CaseChrome>
  );
}
