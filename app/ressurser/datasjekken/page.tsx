import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LandingFooter,
  LandingLogos,
  LandingTop,
} from "@/components/landing/LandingParts";
import { TrustBar } from "@/components/trust/TrustBadges";
import { datasjekken } from "@/lib/content/resources";
import { getRequestLocale } from "@/lib/i18n/server";
import { getPerson, personPath } from "@/lib/people";
import ResourceAuthor from "../ResourceAuthor";
import ResourceCover from "../ResourceCover";
import styles from "./datasjekken.module.css";

const title = "Datasjekken: Hvor digitaliseringsklare er dere? | Incrementi";
const author = getPerson(datasjekken.authorSlug);
const description = "Gratis sjekkliste for ledergruppen. 25 spørsmål gir dere en poengsum fra 0 til 50 og viser hva dere bør prioritere før neste IT-investering.";

export const metadata: Metadata = {
  title,
  authors: author ? [{ name: author.name, url: personPath(author.slug) }] : undefined,
  description,
  alternates: { canonical: datasjekken.path },
  openGraph: {
    title,
    description,
    url: datasjekken.path,
    siteName: "Incrementi",
    locale: "nb_NO",
    type: "website",
    images: [{ url: datasjekken.cover, alt: datasjekken.coverAlt, width: 1080, height: 1350 }],
  },
  twitter: { card: "summary", title, description, images: [datasjekken.cover] },
};

// Erstatt med kampanjens eget HubSpot-skjema når det er klart.
function DownloadPreview() {
  return (
    <section className={styles.preview} id="kontakt" tabIndex={-1} aria-labelledby="download-title">
      <h2 id="download-title">Last ned Datasjekken</h2>
      <p id="availability">Sjekklisten er snart klar for nedlasting. Skjemaet er ikke aktivt ennå.</p>
      <label htmlFor="work-email">E-post på jobb</label>
      <input id="work-email" type="email" disabled aria-describedby="availability" />
      <button type="button" disabled>{datasjekken.cta}</button>
      <Link href="/personvern">Slik behandler vi personopplysninger</Link>
    </section>
  );
}

export default async function DatasjekkenPage() {
  if ((await getRequestLocale()) === "en") redirect(datasjekken.path);

  return (
    <div className={`mkt lp ${styles.campaign}`}>
      <LandingTop ctaShort="Last ned gratis" />
      <main>
        <section className={styles.hero}>
          <div className={styles.intro}>
            <p className="lp-eyebrow">Datasjekken · Gratis sjekkliste</p>
            <h1>Er dataene deres <span>pålitelige, sikre og tilgjengelige?</span></h1>
            <p>
              <strong>Digitaliseringsstrategien hviler på dataene.</strong> Med
              Datasjekken får ledergruppen på 30 minutter en poengsum fra
              0 til 50 og konkrete råd før neste investering i IT eller KI.
            </p>
          </div>
          <div className={styles.art}>
            <ResourceCover src={datasjekken.cover} alt={datasjekken.coverAlt} priority />
            <ResourceAuthor slug={datasjekken.authorSlug} experience={datasjekken.authorExperience} />
          </div>
          <div className={styles.offer}>
            <ul>
              {datasjekken.benefits.map((benefit) => (
                <li key={benefit}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="m3 10 4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {benefit}
                </li>
              ))}
            </ul>
            <a className="mkt-btn mkt-btn-primary" href="#kontakt">
              {datasjekken.cta}
              <span className="mkt-btn-icon" aria-hidden="true">↓</span>
            </a>
            <p>25 spørsmål · 30 minutter · PDF</p>
          </div>
        </section>

        <section className={styles.download}>
          <div className={styles.columns}>
            <div className={styles.letter}>
              <h2>Sett av 30 minutter i neste ledermøte.</h2>
              <p>
                Velg et prosjekt dere har på planen. Hvilke data er dere
                avhengige av for å lykkes? Er alle i rommet enige om hvem
                som har ansvaret for dem?
              </p>
              <p>
                Gå gjennom de fem delene av Datasjekken sammen. Svar «nei»,
                «delvis» eller «ja» på 25 spørsmål. Poengsummen fra 0 til 50
                plasserer dere på ett av tre nivåer, med råd om neste steg.
                Begynn med området der dere får færrest poeng.
              </p>
            </div>
            <DownloadPreview />
            <TrustBar className={styles.trust} />
          </div>
        </section>
        <div className={styles.clients}>
          <p className="mkt-eyebrow">Noen av kundene våre</p>
          <LandingLogos label="Kunder av Incrementi" />
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
