"use client";

import Image from "next/image";
import Link from "next/link";
import CaseChrome from "@/components/cases/CaseChrome";
import { CasePhoto } from "@/components/cases/CaseFeature";
import CaseRecord, { ReportStack } from "@/components/cases/CaseRecord";
import { IconArrowUpRight } from "@/components/icons";
import HubSpotForm from "@/components/sections/HubSpotForm";
import { pushEvent } from "@/lib/analytics";
import { caseLibrary, getPublishedCase, type CaseStudy } from "@/lib/content/caseStudies";
import { homeNav } from "@/lib/content/home";
import { useLocale } from "@/lib/i18n/locale";
import { getPerson, personPath } from "@/lib/people";

type Chapter = CaseStudy["chapters"][number];

function Savings({ items }: { items: NonNullable<Chapter["savings"]> }) {
  const { locale } = useLocale();
  const no = locale === "no";
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  const currency = new Intl.NumberFormat(no ? "nb-NO" : "en-GB", {
    style: "currency", currency: "NOK", maximumFractionDigits: 0,
  });
  return (
    <figure className="case-savings">
      <figcaption>{no ? "Mulige besparelser per år" : "Potential annual savings"}</figcaption>
      <div className="case-breakdown" aria-hidden="true">
        {items.map((item) => (
          <span key={item.label.no} style={{ width: `${item.amount / total * 100}%` }} />
        ))}
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.label.no}>
            <div>{item.label[locale]}<small>{item.status[locale]}</small></div>
            <strong>{item.pending && (no ? "ca. " : "≈ ")}{currency.format(item.amount)}</strong>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function StoryChapter({ chapter, number }: { chapter: Chapter; number: number }) {
  const { locale } = useLocale();
  const { image, quote, report, steps, savings, takeaway } = chapter;
  return (
    <section id={chapter.id} className="case-chapter">
      <div className="case-kicker">
        <ReportStack active={number} />
        0{number} &nbsp; / &nbsp; {chapter.nav[locale]}
      </div>
      <h2>{chapter.title[locale]}</h2>
      {chapter.paragraphs.map((text) => <p key={text.no}>{text[locale]}</p>)}
      {image && <CasePhoto image={image} />}
      {quote && (
        <blockquote className="case-quote">
          {quote.text[locale]}
          <footer><strong>{quote.name}</strong> · {quote.role[locale]}</footer>
        </blockquote>
      )}
      {steps && (
        <ol className="case-steps">
          {steps.map((step) => (
            <li key={step.title.no}>
              <h3>{step.title[locale]}</h3>
              <p>{step.text[locale]}</p>
              <strong>{step.result[locale]}</strong>
            </li>
          ))}
        </ol>
      )}
      {report && (
        <table className="case-report">
          <caption>{report.caption[locale]}</caption>
          <thead>
            <tr>{report.headers.map((header) => <th scope="col" key={header.no}>{header[locale]}</th>)}</tr>
          </thead>
          <tbody>
            {report.rows.map(([label, ...cells]) => (
              <tr key={label.no}>
                <th scope="row">{label[locale]}</th>
                {cells.map((cell, i) => <td key={report.headers[i + 1].no}>{cell[locale]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {savings && <Savings items={savings} />}
      {takeaway && <p>{takeaway[locale]}</p>}
    </section>
  );
}

function Results({ study }: { study: CaseStudy }) {
  const { locale } = useLocale();
  return (
    <div className="case-results">
      <div className="case-wrap">
        <dl className="case-kpis">
          {study.kpis.map((metric) => (
            <div key={metric.label.no}>
              <dt>{metric.label[locale]}</dt>
              <dd>{metric.value[locale]}</dd>
            </div>
          ))}
        </dl>
        <time dateTime={study.publishedIso}>{study.asOf[locale]}</time>
      </div>
    </div>
  );
}

export default function CaseStudyView({ slug }: { slug: string }) {
  const { locale, href } = useLocale();
  const study = getPublishedCase(slug);
  if (!study) return null;
  const page = `cases/${slug}`;
  const no = locale === "no";
  const [before, after] = study.title[locale].split(study.highlight[locale]);
  const authors = study.authors.flatMap(({ slug, byline }) => {
    const person = getPerson(slug);
    if (!person) return [];
    return [{ ...person, name: byline ?? person.name, url: href(personPath(slug)) }];
  });

  function track(placement: string, method = "cta") {
    pushEvent("contact_click", { method, placement, page, locale });
  }

  const sticky = (
    <a className="case-talk" href="#kontakt" onClick={() => track("sticky")}>
      {study.cta[locale]} <IconArrowUpRight width={18} height={18} />
    </a>
  );

  return (
    <CaseChrome contactHref="#kontakt" onContactClick={() => track("nav")}>
      <article>
        <header className="case-hero case-wrap">
          <div className="case-hero-copy">
            <p className="case-kicker">
              <Link href={href("/cases")}>{homeNav.cases[locale]}</Link>
              <span aria-hidden="true"> / </span>{study.client}
            </p>
            <h1>{before}<em>{study.highlight[locale]}</em>{after}</h1>
            <p className="case-dek">{study.dek[locale]}</p>
            <div className="case-actions">
              <a className="mkt-btn mkt-btn-primary" href="#kontakt" onClick={() => track("hero")}>
                {study.cta[locale]}
                <span className="mkt-btn-icon"><IconArrowUpRight width={16} height={16} /></span>
              </a>
              <a href={`#${study.problem.id}`}>{no ? "Se hvordan" : "See how"} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <CasePhoto image={study.hero} priority />
        </header>
        <Results study={study} />
        <div className="case-story case-wrap">
          <CaseRecord study={study}>{sticky}</CaseRecord>
          <div className="case-column">
            <section id={study.problem.id} className="case-chapter">
              <div className="case-byline">
                {authors.map((author) => author.photo && (
                  <Link key={author.slug} href={author.url}>
                    <Image src={author.photo} alt={author.name} width={50} height={50} />
                  </Link>
                ))}
                <div>
                  <small>{caseLibrary.byline[locale]}</small>
                  {authors.map((author, i) => (
                    <span key={author.slug}>
                      {i > 0 && (no ? " og " : " and ")}
                      <Link href={author.url}>{author.name}</Link>
                    </span>
                  ))}
                </div>
              </div>
              <h2>{study.problem.title[locale]}</h2>
              {study.problem.paragraphs.map((text) => <p key={text.no}>{text[locale]}</p>)}
            </section>
            {study.chapters.map((chapter, i) => (
              <StoryChapter key={chapter.id} chapter={chapter} number={i + 1} />
            ))}
          </div>
        </div>
      </article>
      <section className="case-close">
        <div className="case-wrap">
          <div>
            <p className="case-kicker">{no ? "Et uforpliktende intromøte" : "A no-obligation introduction"}</p>
            <h2>{study.close.title[locale]}</h2>
            <p className="case-dek">{study.close.lead[locale]}</p>
            <ul className="case-people">
              {authors.map((author) => (
                <li key={author.slug}>
                  {author.photo && <Image src={author.photo} alt="" width={58} height={58} />}
                  <div>
                    <Link href={author.url}>{author.name}</Link>
                    {author.email && (
                      <a href={`mailto:${author.email}`} onClick={() => track("close", "email")}>
                        {author.email}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div id="kontakt" tabIndex={-1} className="contact-card mkt-hubspot-card">
            <h3>{study.cta[locale]}</h3>
            <p>{no ? "Vi tar kontakt for å finne et tidspunkt som passer." : "We’ll get in touch to arrange a time that works for you."}</p>
            <HubSpotForm formLocation={page} />
          </div>
        </div>
      </section>
    </CaseChrome>
  );
}
