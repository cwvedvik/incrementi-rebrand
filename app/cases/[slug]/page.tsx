import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/cases/CaseStudyView";
import {
  casePath,
  getPublishedCase,
  publishedCases,
} from "@/lib/content/caseStudies";
import { localePath } from "@/lib/i18n/config";
import { getRequestLocale } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/types";
import { getPerson, personPath } from "@/lib/people";

const BASE = "https://incrementi.no";

export function generateStaticParams() {
  return publishedCases.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getPublishedCase(slug);
  if (!study) return {};
  const locale = await getRequestLocale();
  const path = casePath(slug);
  const title = t(study.meta.title, locale);
  const description = t(study.meta.description, locale);
  const url = `${BASE}${localePath(path, locale)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        nb: `${BASE}${path}`,
        en: `${BASE}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Incrementi",
      locale: locale === "no" ? "nb_NO" : "en_US",
      type: "article",
      publishedTime: study.publishedIso,
      authors: study.authors.map(
        (author) => getPerson(author.slug)?.name ?? author.byline ?? author.slug,
      ),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getPublishedCase(slug);
  if (!study) notFound();
  const locale = await getRequestLocale();
  const path = casePath(slug);
  const url = `${BASE}${localePath(path, locale)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t(study.title, locale),
    description: t(study.meta.description, locale),
    datePublished: study.publishedIso,
    dateModified: study.publishedIso,
    inLanguage: locale === "no" ? "nb" : "en",
    image: `${BASE}${study.hero.src}`,
    mainEntityOfPage: url,
    author: study.authors.flatMap((author) => {
      const person = getPerson(author.slug);
      if (!person) return [];
      return [
        {
          "@type": "Person",
          name: person.name,
          jobTitle: t(person.role, locale),
          url: `${BASE}${localePath(personPath(person.slug), locale)}`,
          image: person.photo ? `${BASE}${person.photo}` : undefined,
          sameAs: person.linkedin ? [person.linkedin] : undefined,
        },
      ];
    }),
    about: {
      "@type": "Organization",
      name: study.client,
    },
    publisher: {
      "@type": "Organization",
      name: "Incrementi",
      url: BASE,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyView slug={slug} />
    </>
  );
}
