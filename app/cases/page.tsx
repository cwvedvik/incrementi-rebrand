import type { Metadata } from "next";
import CaseIndexView from "@/components/cases/CaseIndexView";
import { caseLibrary } from "@/lib/content/caseStudies";
import { localePath } from "@/lib/i18n/config";
import { getRequestLocale } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/types";

const BASE = "https://incrementi.no";
const PATH = "/cases";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const title = t(caseLibrary.meta.title, locale);
  const description = t(caseLibrary.meta.description, locale);
  const url = `${BASE}${localePath(PATH, locale)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        nb: `${BASE}${PATH}`,
        en: `${BASE}/en${PATH}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Incrementi",
      locale: locale === "no" ? "nb_NO" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function CasesPage() {
  return <CaseIndexView />;
}
