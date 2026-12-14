import type { LocalizedString, LocalizedStringArray } from "@/lib/i18n/types";

/**
 * Published customer stories. Security findings, live supplier negotiations
 * and internal source files stay out of this module.
 */

export type CaseAuthor = {
  slug: string;
  /** Byline when it should read shorter than the profile name. */
  byline?: string;
};

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: LocalizedString;
  credit: LocalizedString;
};

export type CaseRow = {
  value: LocalizedString;
  label: LocalizedString;
  emphasis?: boolean;
};

export type CaseSheet = {
  id: string;
  kicker: LocalizedString;
  rows: readonly CaseRow[];
  note?: LocalizedString;
};

export type CaseQuote = {
  text: LocalizedString;
  name: string;
  role: LocalizedString;
};

export type CaseTable = {
  caption: LocalizedString;
  headers: LocalizedStringArray;
  rows: readonly { cells: LocalizedStringArray; emphasis?: boolean }[];
};

export type CaseChapter = {
  id: string;
  nav: LocalizedString;
  eyebrow: LocalizedString;
  title: LocalizedString;
  body: LocalizedStringArray;
  quote?: CaseQuote;
  image?: CaseImage;
  table?: CaseTable;
  sheet: CaseSheet;
};

export type CaseStudy = {
  slug: string;
  client: string;
  publishedIso: string;
  authors: readonly CaseAuthor[];
  hero: CaseImage;
  title: LocalizedString;
  dek: LocalizedString;
  kpis: readonly { value: LocalizedString; label: LocalizedString }[];
  asOf: LocalizedString;
  sourceNote: LocalizedString;
  cta: LocalizedString;
  ctaNote: LocalizedString;
  problem: {
    id: string;
    eyebrow: LocalizedString;
    title: LocalizedString;
    body: LocalizedStringArray;
    sheet: CaseSheet;
  };
  bridge: LocalizedString;
  chapters: readonly CaseChapter[];
  close: {
    eyebrow: LocalizedString;
    title: LocalizedString;
    lead: LocalizedString;
    formTitle: LocalizedString;
    emailIntro: LocalizedString;
  };
  meta: { title: LocalizedString; description: LocalizedString };
  summary: LocalizedString;
};

const photoCredit = { no: "Foto: Seagems", en: "Photo: Seagems" } as const;

const seagems: CaseStudy = {
  slug: "seagems",
  client: "Seagems",
  publishedIso: "2026-12-14",
  authors: [
    { slug: "carl-wilhelm-vedvik" },
    { slug: "kristov-rishi-xavier", byline: "Rishi Xavier" },
  ],
  hero: {
    src: "/media/cases/seagems-handshake.jpg",
    width: 2000,
    height: 1138,
    alt: {
      no: "Fra venstre: Carl-Wilhelm Vedvik, Ole-Petter W. Jørgensen, Karl Inge Slotsvik og Rishi Xavier foran Seagems-logoen.",
      en: "From the left: Carl-Wilhelm Vedvik, Ole-Petter W. Jørgensen, Karl Inge Slotsvik and Rishi Xavier in front of the Seagems logo.",
    },
    credit: photoCredit,
  },
  title: {
    no: "Slik frigjorde Seagems 466,7 timer med to AI-agenter",
    en: "How Seagems freed 466.7 hours with two AI agents",
  },
  dek: {
    no: "Én workshop i september 2025 ble til to agenter i daglig drift, og deretter en samlet oversikt over IT-en.",
    en: "One workshop in September 2025 became two agents in daily use, and then one view of the whole IT estate.",
  },
  kpis: [
    {
      value: { no: "2 041", en: "2,041" },
      label: { no: "oppgaver løst", en: "tasks completed" },
    },
    {
      value: { no: "466,7", en: "466.7" },
      label: { no: "timer frigjort", en: "hours freed" },
    },
    {
      value: { no: "295 000 kr", en: "NOK 295,000" },
      label: {
        no: "årlige IT-besparelser identifisert",
        en: "in annual IT savings identified",
      },
    },
  ],
  asOf: { no: "Per 14. desember 2026", en: "As of 14 December 2026" },
  sourceNote: {
    no: "Oppgaver og timer er hentet fra Seagems' automasjonslogg. IT-tallene kommer fra gjennomgangen av avtaler og lisenser. 295 000 kroner er identifisert, ikke alt er avsluttet.",
    en: "Tasks and hours come from Seagems' automation log. The IT figures come from the review of contracts and licences. NOK 295,000 is identified, not all of it is finished.",
  },
  cta: {
    no: "Book en 30-minutters prat",
    en: "Book a 30-minute conversation",
  },
  ctaNote: {
    no: "Uforpliktende. Ta med én manuell prosess.",
    en: "No obligation. Bring one manual process.",
  },
  problem: {
    id: "starting-point",
    eyebrow: { no: "Utgangspunktet", en: "The starting point" },
    title: {
      no: "Over to timer om dagen gikk til manuell føring.",
      en: "More than two hours a day went to manual entry.",
    },
    body: {
      no: [
        "Seagems lager matingredienser av sidestrømmer fra sjømatnæringen: pulver og pasta av hvitfisk, torsk og reker. Fra Ellingsøy ved Ålesund eksporterer rundt 40 ansatte til omtrent 45 land. Hver leveranse krever dokumentasjon.",
        "Kvalitetsavdelingen mottok rundt 50 labrapporter i uken som PDF og førte resultatene over til Excel og SAP for hånd. Det tok over to timer hver dag. I tillegg skulle hver kunde ha sitt eget analysesertifikat, og avdelingen vedlikeholdt rundt 50 maler.",
        "En spørreundersøkelse blant de ansatte viste at dette gjaldt flere enn kvalitetsavdelingen. Halvparten brukte mellom 2 og 10 timer i uken på repeterende oppgaver. 80 prosent pekte på leting etter informasjon. Data lå i SAP, Salesforce, SharePoint og Outlook, uten ett felles sted å slå opp.",
      ],
      en: [
        "Seagems makes food ingredients from seafood side streams: powder and paste from whitefish, cod and shrimp. From Ellingsøy, near Ålesund, about 40 people export to roughly 45 countries. Every shipment needs documentation.",
        "The quality team received about 50 lab reports a week as PDFs and typed the results into Excel and SAP by hand. It took more than two hours a day. Each customer also needed their own certificate of analysis, and the team maintained about 50 templates.",
        "A staff survey showed this was not only a quality-team problem. Half of the employees spent between 2 and 10 hours a week on repetitive tasks. 80 percent named searching for information as one of the biggest time thieves. Data sat in SAP, Salesforce, SharePoint and Outlook, with nowhere to look it up in one place.",
      ],
    },
    sheet: {
      id: "lab",
      kicker: { no: "Før noe ble automatisert", en: "Before anything was automated" },
      rows: [
        {
          value: { no: "50", en: "50" },
          label: { no: "labrapporter i uken", en: "lab reports a week" },
        },
        {
          value: { no: "2+ timer", en: "2+ hours" },
          label: { no: "manuell føring om dagen", en: "of manual entry a day" },
        },
        {
          value: { no: "50", en: "50" },
          label: { no: "sertifikatmaler", en: "certificate templates" },
        },
      ],
    },
  },
  bridge: {
    no: "Hvert steg ble bestilt fordi det forrige kunne måles.",
    en: "Each step was commissioned because the previous one could be measured.",
  },
  chapters: [
    {
      id: "prioritize",
      nav: { no: "Prioritere", en: "Prioritize" },
      eyebrow: { no: "29. september 2025", en: "29 September 2025" },
      title: {
        no: "Fjorten ideer ble til ett første prosjekt.",
        en: "Fourteen ideas became one first project.",
      },
      body: {
        no: [
          "Ledelsen og fagansvarlige i Seagems samlet seg til en heldags workshop. Målet var en kort liste over tiltak som kunne settes i gang innen tre måneder.",
          "Carl-Wilhelm Vedvik og Rishi Xavier gikk gjennom verdikjeden sammen med teamet: salg, produksjon, kvalitet og administrasjon, og deretter hvor dataene faktisk lå. 14 forslag ble rangert etter hvor mange de hjelper, hvor stor effekten er, hvor sikre tallene er, og hvor mye arbeid de krever.",
          "Tre tiltak gikk videre. Labrapportene ble tatt først, fordi det var der kvalitetsavdelingen brukte mest tid. En intern kunnskapsassistent og utkast til svar på spørreskjemaer ble stående på listen. Analysesertifikatene kom til som neste oppgave i januar 2026.",
          "To regler ble satt samme dag. Et menneske godkjenner alt som går til kunde eller myndighet. Og gevinst regnes bare på tall som er målt. Ett forslag, å spare råstoff ved å analysere pakkemaskinen, ble lagt bort da produksjonen forklarte at maskinen allerede var presis nok.",
        ],
        en: [
          "Seagems' leadership and specialists spent a full day in a workshop. The aim was a short list of work that could start within three months.",
          "Carl-Wilhelm Vedvik and Rishi Xavier went through the value chain with the team: sales, production, quality and administration, and then where the data actually lived. Fourteen proposals were ranked by how many people they help, how large the effect is, how sure the numbers are, and how much work they take.",
          "Three made the list. The lab reports went first, because that was where the quality team spent the most time. An internal knowledge assistant and draft replies to customer and supplier questionnaires stayed on the list. Certificates of analysis were added as the next task in January 2026.",
          "Two rules were set the same day. A person approves anything that goes to a customer or an authority. And a gain counts only when it is measured. One proposal, saving raw material by analysing the packing machine, was set aside when production explained that the machine was already precise enough.",
        ],
      },
      image: {
        src: "/media/cases/seagems-workshop.jpg",
        width: 800,
        height: 600,
        alt: {
          no: "Workshop hos Seagems på Ellingsøy 29. september 2025. Carl-Wilhelm Vedvik tar bildet, og Rishi Xavier sitter ved siden av ham sammen med teamet.",
          en: "The workshop at Seagems on Ellingsøy, 29 September 2025. Carl-Wilhelm Vedvik is taking the photo, with Rishi Xavier beside him and the Seagems team around the table.",
        },
        credit: photoCredit,
      },
      quote: {
        text: {
          no: "Vi ønsker at våre folk skal bruke kompetansen sin på det som driver oss fremover, fremfor å flytte data mellom interne systemer.",
          en: "We want our people to use their expertise on what moves us forward, rather than moving data between internal systems.",
        },
        name: "Karl Inge Slotsvik",
        role: {
          no: "Daglig leder, Seagems Norway",
          en: "Managing director, Seagems Norway",
        },
      },
      sheet: {
        id: "prioritize",
        kicker: { no: "Det som ble valgt", en: "What was chosen" },
        rows: [
          {
            value: { no: "14", en: "14" },
            label: { no: "forslag på bordet", en: "proposals on the table" },
          },
          {
            value: { no: "3", en: "3" },
            label: { no: "tiltak som gikk videre", en: "ideas taken forward" },
          },
          {
            value: { no: "1", en: "1" },
            label: {
              no: "første prosjekt: labrapportene",
              en: "first project: the lab reports",
            },
            emphasis: true,
          },
        ],
      },
    },
    {
      id: "automate",
      nav: { no: "Automatisere", en: "Automate" },
      eyebrow: { no: "I systemene de hadde", en: "In the systems they had" },
      title: {
        no: "To agenter, og et menneske som fortsatt godkjenner.",
        en: "Two agents, and a person who still approves.",
      },
      body: {
        no: [
          "Labrapport-agenten leser rapportene fra tre laboratorier når de kommer på e-post, og fører analyseresultatene inn i kvalitetsavdelingens datagrunnlag. Det sparer 13 minutter per rapport. CoA-agenten lager analysesertifikatet etter hver kundes krav, klart til kontroll. Det sparer 21 minutter per sertifikat.",
          "De rundt 50 kundemalene er erstattet av én mal og én tabell med kundenes krav. Et tidligere forsøk på å løse det samme i ERP-systemet hadde ikke ført fram.",
          "Agentene kjører i Microsoft 365, som Seagems brukte fra før. Ingen fikk et nytt system å lære. Kvalitetsavdelingen kontrollerer fortsatt hvert sertifikat før det går til kunden. Kvalitetsleder Siri B. Svendsen og kollegene bestemte hvordan prøver og datoer skulle navngis, og godkjente løsningen før den ble tatt i bruk. I november 2026 ble agentene flyttet til Seagems' egen AI-konto.",
        ],
        en: [
          "The lab-report agent reads reports from three laboratories when they arrive by email, and enters the results into the quality team's data. That saves 13 minutes a report. The CoA agent prepares the certificate of analysis to each customer's requirements, ready for review. That saves 21 minutes a certificate.",
          "The 50 or so customer templates are now one template and one table of customer requirements. An earlier attempt to solve the same job in the ERP system had not worked.",
          "The agents run in Microsoft 365, which Seagems already used. Nobody had a new system to learn. The quality team still checks every certificate before it goes to the customer. Quality manager Siri B. Svendsen and her colleagues decided how samples and dates should be named, and approved the solution before it was used. In November 2026 the agents were moved to Seagems' own AI account.",
        ],
      },
      quote: {
        text: {
          no: "I de fleste AI-prosjekter i industrien blir teknologien kastet inn ovenfra. Hos Seagems var det omvendt: kvalitetsavdelingen drev fram detaljene fordi de selv eier prosessen.",
          en: "In most industrial AI projects, the technology is dropped in from above. At Seagems it was the other way around: the quality team drove the details, because they own the process.",
        },
        name: "Carl-Wilhelm Vedvik",
        role: { no: "Partner, Incrementi", en: "Partner, Incrementi" },
      },
      sheet: {
        id: "automate",
        kicker: { no: "Fra rapport til sertifikat", en: "From report to certificate" },
        rows: [
          {
            value: { no: "13 min", en: "13 min" },
            label: {
              no: "spart per labrapport",
              en: "saved per lab report",
            },
          },
          {
            value: { no: "21 min", en: "21 min" },
            label: {
              no: "spart per analysesertifikat",
              en: "saved per certificate",
            },
          },
          {
            value: { no: "Godkjennes", en: "Approved" },
            label: {
              no: "av kvalitetsavdelingen før det går til kunde",
              en: "by the quality team before it reaches a customer",
            },
            emphasis: true,
          },
        ],
      },
    },
    {
      id: "prove",
      nav: { no: "Bevise", en: "Prove" },
      eyebrow: { no: "Hver uke", en: "Every week" },
      title: {
        no: "Gevinsten sendes til ledelsen hver uke.",
        en: "The gain is sent to management every week.",
      },
      body: {
        no: [
          "Hver oppgave logges med tiden den sparer. Daglig leder og CFO får en e-post hver uke med antall oppgaver, timer og kroner. Ledelsen trenger ikke ta gevinsten på tillit.",
          "I uken 7. til 14. desember 2026 løste agentene 49 oppgaver og frigjorde 11,3 timer. Tidsverdien den uken var 7 334 kroner.",
          "Siden oppstart er 2 041 oppgaver logget. Den frigjorte tiden er 466,7 timer, verdsatt til 303 366 kroner med Seagems' egen timekostnad. Det er verdien av arbeidstid, ikke kontanter på konto. AI-forbruket som gir den gevinsten, koster rundt 50 kroner i måneden.",
        ],
        en: [
          "Every task is logged with the time it saves. The managing director and CFO receive an email each week with the number of tasks, the hours and the kroner. Management does not have to take the gain on trust.",
          "In the week of 7 to 14 December 2026 the agents completed 49 tasks and freed 11.3 hours. The value of that time was NOK 7,334.",
          "Since the start, 2,041 tasks have been logged. The time freed is 466.7 hours, valued at NOK 303,366 using Seagems' own hourly cost. That is the value of staff time, not cash in the account. The AI usage behind that gain costs about NOK 50 a month.",
        ],
      },
      table: {
        caption: {
          no: "Ukesrapporten til ledelsen, gjenskapt som tekst. Tidsverdien bruker Seagems' timekostnad og er ikke kontanter spart.",
          en: "The weekly report to management, rebuilt as text. The time value uses Seagems' hourly cost and is not cash saved.",
        },
        headers: {
          no: ["", "7.–14. desember", "Siden oppstart"],
          en: ["", "7–14 December", "Since the start"],
        },
        rows: [
          {
            cells: {
              no: ["Oppgaver", "49", "2 041"],
              en: ["Tasks", "49", "2,041"],
            },
          },
          {
            cells: {
              no: ["Timer frigjort", "11,3", "466,7"],
              en: ["Hours freed", "11.3", "466.7"],
            },
          },
          {
            cells: {
              no: ["Tidsverdi", "7 334 kr", "303 366 kr"],
              en: ["Time value", "NOK 7,334", "NOK 303,366"],
            },
            emphasis: true,
          },
        ],
      },
      sheet: {
        id: "prove",
        kicker: { no: "Det som er målt", en: "What has been measured" },
        rows: [
          {
            value: { no: "49", en: "49" },
            label: { no: "oppgaver denne uken", en: "tasks this week" },
          },
          {
            value: { no: "466,7", en: "466.7" },
            label: { no: "timer siden oppstart", en: "hours since the start" },
            emphasis: true,
          },
          {
            value: { no: "303 366 kr", en: "NOK 303,366" },
            label: {
              no: "tidsverdi, ikke kontanter",
              en: "time value, not cash",
            },
          },
        ],
        note: {
          no: "AI-forbruket koster rundt 50 kr i måneden.",
          en: "AI usage costs about NOK 50 a month.",
        },
      },
    },
    {
      id: "extend",
      nav: { no: "Utvide", en: "Extend" },
      eyebrow: { no: "Høsten 2026", en: "Autumn 2026" },
      title: {
        no: "Den målte effekten åpnet for hele IT-en.",
        en: "The measured effect opened the door to all of IT.",
      },
      body: {
        no: [
          "Den målte effekten ga ledelsen grunnlag for neste bestilling. Høsten 2026 kartla Incrementi alle 46 IT-systemene på ti uker. Hvert system fikk eier, kostnad, avtale og oppsigelsesfrist.",
          "Gjennomgangen av lisenser og avtaler identifiserte rundt 295 000 kroner i året. Av det er 246 000 og 18 600 kroner allerede sagt opp. Om lag 30 000 kroner er fortsatt under gjennomføring.",
          "Den største posten viser hva en samlet oversikt er verdt. Seagems hadde bestemt seg for å avslutte en avtale til 246 000 kroner i året. Uten skriftlig oppsigelse innen 2. desember ville den løpt ett år til. Oppsigelsen ble sendt 17. november, 15 dager før fristen.",
        ],
        en: [
          "The measured effect gave management a basis for the next commission. In autumn 2026 Incrementi mapped all 46 IT systems over ten weeks. Each system now has an owner, a cost, a contract and a notice deadline.",
          "The review of licences and contracts identified about NOK 295,000 a year. Of that, NOK 246,000 and NOK 18,600 are already cancelled. About NOK 30,000 is still being carried out.",
          "The largest item shows what one overview is worth. Seagems had decided to end a contract worth NOK 246,000 a year. Without written notice by 2 December it would have run for another year. Notice was sent on 17 November, 15 days before the deadline.",
        ],
      },
      table: {
        caption: {
          no: "Identifisert per år. Avsluttede poster er sagt opp. Resten er fortsatt under arbeid.",
          en: "Identified per year. Closed items are cancelled. The rest is still in progress.",
        },
        headers: {
          no: ["Tiltak", "Kr per år", "Status 14. desember 2026"],
          en: ["Action", "NOK per year", "Status on 14 December 2026"],
        },
        rows: [
          {
            cells: {
              no: [
                "Avtale som ville blitt fornyet automatisk",
                "246 000",
                "Sagt opp 17. november, 15 dager før fristen",
              ],
              en: [
                "Contract that would have renewed automatically",
                "246,000",
                "Cancelled 17 November, 15 days before the deadline",
              ],
            },
            emphasis: true,
          },
          {
            cells: {
              no: [
                "Programvarelisens som ikke var i bruk",
                "18 600",
                "Sagt opp 6. november",
              ],
              en: [
                "Software licence that was not in use",
                "18,600",
                "Cancelled 6 November",
              ],
            },
          },
          {
            cells: {
              no: [
                "Lisenser, backup, bredbånd og fakturafeil",
                "ca. 30 000",
                "Under gjennomføring",
              ],
              en: [
                "Licences, backup, broadband and invoice errors",
                "about 30,000",
                "In progress",
              ],
            },
          },
          {
            cells: {
              no: ["Identifisert i alt", "ca. 295 000", "Ikke alt er avsluttet"],
              en: ["Identified in total", "about 295,000", "Not all of it is finished"],
            },
          },
        ],
      },
      sheet: {
        id: "extend",
        kicker: { no: "Det oversikten var verdt", en: "What the overview was worth" },
        rows: [
          {
            value: { no: "46", en: "46" },
            label: {
              no: "IT-systemer med eier og avtale",
              en: "IT systems with an owner and a contract",
            },
          },
          {
            value: { no: "246 000 kr", en: "NOK 246,000" },
            label: {
              no: "sagt opp 15 dager før fristen",
              en: "cancelled 15 days before the deadline",
            },
            emphasis: true,
          },
          {
            value: { no: "295 000 kr", en: "NOK 295,000" },
            label: { no: "identifisert per år", en: "identified per year" },
          },
        ],
      },
    },
  ],
  close: {
    eyebrow: { no: "Neste steg", en: "Next step" },
    title: {
      no: "Hvor mister dere to timer om dagen?",
      en: "Where do you lose two hours a day?",
    },
    lead: {
      no: "Ta med én prosess dere gjør for hånd. På 30 minutter ser vi om den er verdt å måle, og hva et første avgrenset steg kan være. Samtalen er uforpliktende.",
      en: "Bring one process your people still do by hand. In 30 minutes we look at whether it is worth measuring, and what a first, bounded step could be. The conversation is no obligation.",
    },
    formTitle: {
      no: "Book en 30-minutters prat",
      en: "Book a 30-minute conversation",
    },
    emailIntro: {
      no: "Eller skriv direkte til",
      en: "Or write directly to",
    },
  },
  meta: {
    title: {
      no: "Slik frigjorde Seagems 466,7 timer med to AI-agenter | Incrementi",
      en: "How Seagems freed 466.7 hours with two AI agents | Incrementi",
    },
    description: {
      no: "På under 15 måneder gikk Seagems fra én workshop til to AI-agenter i drift og om lag 295 000 kroner i identifiserte årlige IT-besparelser.",
      en: "In under 15 months, Seagems went from one workshop to two AI agents in daily use and about NOK 295,000 in identified annual IT savings.",
    },
  },
  summary: {
    no: "To agenter i daglig drift, 466,7 timer frigjort, og om lag 295\u00a0000 kroner i årlige IT-besparelser identifisert.",
    en: "Two agents in daily use, 466.7 hours freed, and about NOK\u00a0295,000 in annual IT savings identified.",
  },
};

export const publishedCases: readonly CaseStudy[] = [seagems];

export function casePath(slug: string): string {
  return `/cases/${slug}`;
}

export function getPublishedCase(slug: string): CaseStudy | undefined {
  return publishedCases.find((item) => item.slug === slug);
}

export const caseLibrary = {
  meta: {
    title: {
      no: "Kundehistorier | Incrementi",
      en: "Case studies | Incrementi",
    },
    description: {
      no: "Dokumenterte kundesamarbeid, med daterte tall. Første historie er Seagems: fra én workshop til to AI-agenter og en samlet oversikt over IT.",
      en: "Documented client work, with dated figures. The first story is Seagems: from one workshop to two AI agents and one view of IT.",
    },
  },
  eyebrow: { no: "Kundehistorier", en: "Case studies" },
  title: { no: "Ett steg av gangen, med tallene datert.", en: "One step at a time, with the figures dated." },
  lead: {
    no: "Historiene er skrevet for å leses i et kundemøte og for å brukes når noen vil se hvordan et første prosjekt ser ut.",
    en: "The stories are written to be read in a client meeting, and to show what a first project looks like.",
  },
  read: { no: "Les kundehistorien", en: "Read the case" },
  byline: {
    no: "Skrevet av",
    en: "Written by",
  },
  bylineAfter: {
    no: ", som har jobbet sammen med Seagems i dette prosjektet.",
    en: ", who worked with Seagems on this project.",
  },
  recordLabel: { no: "Journalen", en: "The record" },
  recordSpan: { no: "2025–2026", en: "2025–2026" },
  chapterNav: { no: "Kapitler i historien", en: "Chapters in the story" },
  barNote: {
    no: "30 minutter · uforpliktende",
    en: "30 minutes · no obligation",
  },
} as const;
