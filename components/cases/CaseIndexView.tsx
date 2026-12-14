"use client";

import Image from "next/image";
import Link from "next/link";
import CaseChrome from "@/components/cases/CaseChrome";
import { IconArrowUpRight } from "@/components/icons";
import { caseLibrary, casePath, publishedCases } from "@/lib/content/caseStudies";
import { useLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/types";
import "@/app/cases.css";

export default function CaseIndexView() {
  const { locale, href } = useLocale();
  return (
    <CaseChrome>
      <header className="case-index">
        <div className="case-wrap">
          <p className="case-kicker">{t(caseLibrary.eyebrow, locale)}</p>
          <h1>{t(caseLibrary.title, locale)}</h1>
          <p className="case-dek">{t(caseLibrary.lead, locale)}</p>
          <div className="case-index-list">
            {publishedCases.map((study) => (
              <article key={study.slug} className="case-index-card">
                <Link href={href(casePath(study.slug))} className="case-index-photo">
                  <Image
                    src={study.hero.src}
                    alt={t(study.hero.alt, locale)}
                    width={study.hero.width}
                    height={study.hero.height}
                    priority
                    sizes="(min-width: 800px) 560px, 100vw"
                  />
                </Link>
                <div>
                  <p className="case-kicker">{study.client}</p>
                  <h2>
                    <Link href={href(casePath(study.slug))}>{t(study.title, locale)}</Link>
                  </h2>
                  <p>{t(study.summary, locale)}</p>
                  <dl className="case-kpis">
                    {study.kpis.map((kpi) => (
                      <div key={kpi.label.no}>
                        <dt>{t(kpi.value, locale)}</dt>
                        <dd>{t(kpi.label, locale)}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="case-asof">{t(study.asOf, locale)}</p>
                  <Link className="mkt-btn mkt-btn-primary" href={href(casePath(study.slug))}>
                    {t(caseLibrary.read, locale)}
                    <span className="mkt-btn-icon" aria-hidden="true">
                      <IconArrowUpRight width={14} height={14} />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </header>
    </CaseChrome>
  );
}
