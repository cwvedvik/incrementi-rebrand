import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@/components/icons";
import { caseLibrary, casePath, type CaseImage, type CaseStudy } from "@/lib/content/caseStudies";
import { homeNav } from "@/lib/content/home";
import { useLocale } from "@/lib/i18n/locale";
import "@/app/cases.css";

export function CasePhoto({ image, priority = false }: { image: CaseImage; priority?: boolean }) {
  const { locale } = useLocale();
  return (
    <figure className="case-photo">
      <Image
        src={image.src}
        alt={image.alt[locale]}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(max-width: 800px) 100vw, (max-width: 1400px) 55vw, 740px"
      />
      <figcaption>{image.credit[locale]}</figcaption>
    </figure>
  );
}

export default function CaseFeature({ study, home = false }: { study: CaseStudy; home?: boolean }) {
  const { locale, href } = useLocale();
  const path = href(casePath(study.slug));
  const highlight = study.highlight[locale];
  const headline = study.title[locale].replace(highlight, highlight.replaceAll(" ", "\u00a0"));
  return (
    <article className="case-feature">
      <CasePhoto image={study.hero} priority={!home} />
      <div>
        <p className="case-kicker">{home ? homeNav.cases[locale] : study.client}</p>
        <h2><Link href={path}>{headline}</Link></h2>
        <p className="case-dek">{study.summary[locale]}</p>
        <Link className="mkt-btn mkt-btn-primary" href={path}>
          {caseLibrary.read[locale]}
          <span className="mkt-btn-icon"><IconArrowUpRight width={14} height={14} /></span>
        </Link>
      </div>
    </article>
  );
}
