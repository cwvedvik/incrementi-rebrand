"use client";

import CaseChrome from "@/components/cases/CaseChrome";
import CaseFeature from "@/components/cases/CaseFeature";
import { publishedCases } from "@/lib/content/caseStudies";
import { homeNav } from "@/lib/content/home";
import { useLocale } from "@/lib/i18n/locale";

export default function CaseIndexView() {
  const { locale } = useLocale();
  return (
    <CaseChrome>
      <div className="case-wrap case-index">
        <h1>{homeNav.cases[locale]}</h1>
        {publishedCases.map((study) => <CaseFeature key={study.slug} study={study} />)}
      </div>
    </CaseChrome>
  );
}
