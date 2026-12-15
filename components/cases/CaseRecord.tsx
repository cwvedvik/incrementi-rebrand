import { useEffect, useState, type ReactNode } from "react";
import { caseLibrary, type CaseStudy } from "@/lib/content/caseStudies";
import { useLocale } from "@/lib/i18n/locale";

// Each milestone adds a sheet to the original lab report.
export function ReportStack({ active }: { active: number }) {
  const marks = [
    <path key="report" d="M18 15h32m-32 15h64M18 43h64M18 56h41" />,
    <path key="selection" d="M16 13h68L57 37v16l-14 7V37Z" />,
    <g key="agents">
      <rect x="13" y="13" width="25" height="25" rx="5" />
      <rect x="62" y="34" width="25" height="25" rx="5" />
      <path d="M38 25h36v9M62 47H26v-9" />
    </g>,
    <path key="reporting" d="M18 58V40h12v18zM44 58V27h12v31zM70 58V13h12v45z" />,
    <path key="inventory" d="M38 9h24v16H38zM50 25v10M20 45V35h60v10M50 35v10M10 45h20v16H10zM40 45h20v16H40zM70 45h20v16H70z" />,
    <g key="control"><circle cx="50" cy="36" r="27" /><path d="m36 36 10 10 18-21" /></g>,
  ];
  return (
    <svg className="case-stack" viewBox="0 0 260 186" aria-hidden="true">
      {marks.map((mark, i) => (
        <g key={mark.key} transform={`translate(0 ${68 - i * 13})`}>
          <g className="case-layer" data-visible={i <= active}>
            <path d="M24 53 130 6l106 47v7l-106 48L24 60Z" fill="#446449" />
            <path d="m24 53 106 48v7L24 60Z" fill="#85a289" />
            <path d="M24 53 130 5l106 48-106 48Z" fill={i === active ? "#ebf2ec" : "#c1d3c3"} stroke="#507656" />
            <g transform="matrix(1 .45 -1 .45 116 14)" stroke="#446449" strokeWidth="3" fill="none">
              {mark}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function CaseRecord({ study, children }: { study: CaseStudy; children: ReactNode }) {
  const { locale } = useLocale();
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  const sections = [study.problem, ...study.chapters];

  useEffect(() => {
    const start = document.getElementById(study.problem.id);
    const end = document.querySelector(".case-close");
    const chapters = study.chapters.map(({ id }) => document.getElementById(id));
    // Read the actual positions on every jump (including deep links and history).
    function update() {
      const line = Math.max(170, window.innerHeight * 0.38);
      setActive(chapters.filter((el) => el && el.getBoundingClientRect().top <= line).length);
      if (start && end) {
        setReading(start.getBoundingClientRect().top <= line && end.getBoundingClientRect().top > window.innerHeight);
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [study]);

  return (
    <aside className="case-record" data-reading={reading}>
      <ReportStack active={active} />
      <nav aria-label={caseLibrary.chapterNav[locale]}>
        {sections.map((section, i) => (
          <a key={section.id} href={`#${section.id}`} aria-current={active === i ? "location" : undefined}>
            <span aria-hidden="true">{i ? `0${i}` : "↓"}</span>
            {section.nav[locale]}
          </a>
        ))}
      </nav>
      {children}
    </aside>
  );
}
