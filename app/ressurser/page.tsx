import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import CaseChrome from "@/components/cases/CaseChrome";
import { IconArrowUpRight } from "@/components/icons";
import { resources } from "@/lib/content/resources";
import { getRequestLocale } from "@/lib/i18n/server";
import ResourceAuthor from "./ResourceAuthor";
import ResourceCover from "./ResourceCover";
import styles from "./library.module.css";

const title = "Ressurser | Incrementi";
const description = "Praktiske verktøy for ledere som skal ta beslutninger om data, digitalisering og KI.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ressurser" },
  openGraph: { title, description, url: "/ressurser", siteName: "Incrementi", locale: "nb_NO", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default async function ResourcesPage() {
  if ((await getRequestLocale()) === "en") redirect("/ressurser");

  return (
    <CaseChrome>
      <div className={`case-wrap case-index ${styles.library}`}>
        <header className={styles.intro}>
          <h1>Ressurser</h1>
          <p className="case-dek">{description}</p>
        </header>
        {resources.map((resource, index) => (
          <article key={resource.path} className={`case-feature ${styles.feature}`}>
            <ResourceCover src={resource.cover} alt={resource.coverAlt} priority={index === 0} />
            <div>
              <p className="case-kicker">{resource.format}</p>
              <h2>{resource.title}</h2>
              <ResourceAuthor slug={resource.authorSlug} />
              <p className="case-dek">{resource.description}</p>
              <ul className={styles.facts}>
                {resource.facts.map((fact) => <li key={fact}>{fact}</li>)}
              </ul>
              <Link href={resource.path} className="mkt-btn mkt-btn-primary">
                Se {resource.title}
                <span className="mkt-btn-icon" aria-hidden="true">
                  <IconArrowUpRight width={14} height={14} />
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </CaseChrome>
  );
}
