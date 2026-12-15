import type { LocalizedString as Copy } from "@/lib/i18n/types";

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: Copy;
  credit: Copy;
};

type Chapter = {
  id: string;
  nav: Copy;
  title: Copy;
  paragraphs: Copy[];
  image?: CaseImage;
  quote?: { text: Copy; name: string; role: Copy };
  steps?: { title: Copy; text: Copy; result: Copy }[];
  report?: { headers: Copy[]; rows: Copy[][]; caption: Copy };
  savings?: { amount: number; label: Copy; status: Copy; pending?: boolean }[];
  takeaway?: Copy;
};

export type CaseStudy = {
  slug: string;
  client: string;
  publishedIso: string;
  authors: { slug: string; byline?: string }[];
  hero: CaseImage;
  title: Copy;
  highlight: Copy;
  dek: Copy;
  summary: Copy;
  kpis: { value: Copy; label: Copy }[];
  asOf: Copy;
  cta: Copy;
  problem: Pick<Chapter, "id" | "nav" | "title" | "paragraphs">;
  chapters: Chapter[];
  close: { title: Copy; lead: Copy };
  meta: { title: Copy; description: Copy };
};

const copy = (no: string, en: string): Copy => ({ no, en });
const title = copy(
  "Slik frigjorde Seagems 466 timer med AI og fikk kontroll på IT-kostnadene",
  "How Seagems saved 466 hours with AI and took control of IT costs",
);
const tasks = copy("2 041", "2,041");
const hours = copy("466,7", "466.7");

const seagems: CaseStudy = {
  slug: "seagems",
  client: "Seagems Norway",
  publishedIso: "2026-12-14",
  authors: [
    { slug: "carl-wilhelm-vedvik" },
    { slug: "kristov-rishi-xavier", byline: "Rishi Xavier" },
  ],
  hero: {
    src: "/media/cases/seagems-handshake.jpg",
    width: 2000,
    height: 1138,
    alt: copy(
      "Fra venstre: Carl-Wilhelm Vedvik, Ole-Petter W. Jørgensen, Karl Inge Slotsvik og Rishi Xavier hos Seagems.",
      "From left: Carl-Wilhelm Vedvik, Ole-Petter W. Jørgensen, Karl Inge Slotsvik and Rishi Xavier at Seagems.",
    ),
    credit: copy("Foto: Seagems", "Photo: Seagems"),
  },
  title,
  highlight: copy("466 timer", "466 hours"),
  dek: copy(
    "AI-agentene registrerer prøvesvar og fyller ut sertifikater. Neste steg for Seagems var å få oversikt over 46 IT-systemer.",
    "AI agents now record lab results and fill out certificates. Next, Seagems took stock of all 46 IT systems.",
  ),
  summary: copy(
    "Det startet med 50 labrapporter i uken. Da ledelsen så hvor mye tid teamet fikk tilbake, ba de oss gå gjennom alle de 46 IT-systemene.",
    "It started with 50 lab reports a week. When management saw how much time the team got back, they asked us to review all 46 IT systems.",
  ),
  kpis: [
    { value: tasks, label: copy("oppgaver løst", "tasks completed") },
    { value: hours, label: copy("timer frigjort", "hours saved") },
    {
      value: copy("ca. 295 000 kr", "≈ NOK 295,000"),
      label: copy("i mulige årlige IT-besparelser", "in potential annual IT savings"),
    },
  ],
  asOf: copy("Resultater per 14. desember 2026", "Results as of 14 December 2026"),
  cta: copy("Kontakt oss for et intromøte", "Request an introductory meeting"),
  problem: {
    id: "starting-point",
    nav: copy("Utgangspunktet", "The challenge"),
    title: copy("Flere leveranser, mer papirarbeid", "More shipments meant more paperwork"),
    paragraphs: [
      copy(
        "På Ellingsøy ved Ålesund lager Seagems ingredienser av biprodukter fra sjømatnæringen. Rundt 40 ansatte leverer til kunder i omtrent 45 land. Hver leveranse må dokumenteres.",
        "On the island of Ellingsøy, Norway, Seagems turns seafood by-products into food ingredients. A team of around 40 serves customers in some 45 countries. Every shipment needs documentation.",
      ),
      copy(
        "Hver uke fikk kvalitetsteamet rundt 50 labrapporter på e-post. Bare det å føre inn prøvesvarene fra PDF-ene i Excel og SAP tok over to timer om dagen. Deretter måtte teamet velge riktig sertifikatmal blant rundt 50 varianter.",
        "Each week, the quality team received about 50 lab reports by email. Copying results from the PDFs into Excel and SAP alone took over two hours a day. The team then had to pick the right certificate template from around 50 versions.",
      ),
    ],
  },
  chapters: [
    {
      id: "prioritize",
      nav: copy("Workshopen", "The workshop"),
      title: copy("Hvorfor begynne med labrapportene?", "Why start with lab reports?"),
      paragraphs: [
        copy(
          "Da Seagems samlet ledelsen og fagfolk fra hele bedriften til workshop, vurderte vi 14 forslag sammen. Ett var å bruke AI til å redusere svinn på pakkelinjen. Det la vi bort da de som jobbet der, forklarte hvor presis pakkemaskinen allerede var.",
          "At a workshop with Seagems managers and specialists, we considered 14 ideas. One was to use AI to reduce waste on the packing line. We dropped it when the people who ran the line explained how precise the machine already was.",
        ),
        copy(
          "Tre forslag gikk videre. Seagems valgte labrapportene først fordi kvalitetsteamet visste hvor lang tid jobben tok. Dermed kunne vi måle forskjellen fra første rapport.",
          "Three ideas made the shortlist. Seagems chose lab reports first because the quality team knew how long the work took. We could measure the difference from the very first report.",
        ),
      ],
      image: {
        src: "/media/cases/seagems-workshop.jpg",
        width: 800,
        height: 600,
        alt: copy(
          "Carl-Wilhelm Vedvik og Rishi Xavier rundt bordet med teamet på Ellingsøy.",
          "Carl-Wilhelm Vedvik and Rishi Xavier with the team around the table on Ellingsøy.",
        ),
        credit: copy("Ellingsøy, 29. september 2025", "Ellingsøy, 29 September 2025"),
      },
      quote: {
        text: copy(
          "«Vi ønsker at våre folk skal bruke kompetansen sin på det som driver oss fremover, fremfor å flytte data mellom interne systemer.»",
          "“We want our people to use their expertise on what moves us forward, rather than moving data between internal systems.”",
        ),
        name: "Karl Inge Slotsvik",
        role: copy("Daglig leder, Seagems Norway", "CEO, Seagems Norway"),
      },
    },
    {
      id: "automate",
      nav: copy("AI-agentene", "The AI agents"),
      title: copy("Én mal erstattet 50 varianter", "One template replaced 50 versions"),
      paragraphs: [
        copy(
          "Vi bygget den første agenten i Microsoft 365, der teamet allerede jobbet. I januar 2026 tok vi fatt på sertifikatene. Kvalitetsteamet erstattet de mange malene med én mal og en tabell over hva hver kunde krever.",
          "We built the first agent in Microsoft 365, where the team already worked. In January 2026 we turned to certificates. The quality team replaced dozens of templates with one template and a table of customer requirements.",
        ),
      ],
      steps: [
        {
          title: copy("Labrapporten", "Lab report"),
          text: copy("Den første agenten leser rapporter fra tre laboratorier og registrerer prøvesvarene.", "The first agent reads reports from three laboratories and records the results."),
          result: copy("13 min spart per rapport", "13 min saved per report"),
        },
        {
          title: copy("Analysesertifikatet", "Certificate of analysis"),
          text: copy("Den andre agenten henter godkjente prøvesvar og fyller ut sertifikatet etter kundens krav.", "The second agent uses approved results to prepare a certificate that meets the customer’s requirements."),
          result: copy("21 min spart per sertifikat", "21 min saved per certificate"),
        },
      ],
      takeaway: copy(
        "Kvalitetsleder Siri B. Svendsen og kollegene hennes satte reglene for hvordan prøver og datoer skal føres. Teamet kontrollerer fortsatt hvert sertifikat før kunden får det.",
        "Quality manager Siri B. Svendsen and her colleagues set the rules for recording samples and dates. The team still checks every certificate before it goes to a customer.",
      ),
    },
    {
      id: "prove",
      nav: copy("Tidsgevinsten", "Time saved"),
      title: copy("49 oppgaver og 11,3 timer frigjort på én uke", "49 tasks and 11.3 hours saved in one week"),
      paragraphs: [
        copy(
          "Hver gang en agent løser en oppgave, logger den tiden teamet ellers ville brukt. Hver uke får daglig leder og økonomisjefen tallene på e-post.",
          "Each time an agent completes a task, it logs the time the team would have spent doing it by hand. The CEO and CFO get the totals by email every week.",
        ),
      ],
      report: {
        headers: [copy("Ukesrapport", "Weekly report"), copy("7.–14. des.", "7–14 Dec"), copy("Siden start", "To date")],
        rows: [
          [copy("Oppgaver", "Tasks"), copy("49", "49"), tasks],
          [copy("Timer frigjort", "Hours saved"), copy("11,3", "11.3"), hours],
          [copy("Tidsverdi", "Time value"), copy("7 334 kr", "NOK 7,334"), copy("303 366 kr", "NOK 303,366")],
        ],
        caption: copy("Kilde: Seagems’ automasjonslogg, 14. desember 2026.", "Source: Seagems’ automation log, 14 December 2026."),
      },
      takeaway: copy(
        "Med Seagems’ egen timekostnad er den frigjorte tiden verdt 303 366 kr. Det er kapasitet teamet kan bruke på andre oppgaver, ikke et kutt i lønnskostnadene. Selve AI-forbruket koster rundt 50 kr i måneden.",
        "At Seagems’ internal hourly rate, that time is worth NOK 303,366. It represents capacity for other work, not a cut in payroll. AI usage alone costs about NOK 50 a month.",
      ),
    },
    {
      id: "it-mapping",
      nav: copy("IT-kartleggingen", "IT inventory"),
      title: copy("46 IT-systemer, én felles oversikt", "46 IT systems in one shared inventory"),
      paragraphs: [
        copy(
          "Hvilke IT-systemer bruker vi, hva betaler vi for dem, og hvem følger opp avtalene? Hos Seagems satt ulike avdelinger og enkeltpersoner med hver sin del av svaret. Ledelsen manglet en samlet oversikt.",
          "Which IT systems do we use, what do we pay for them and who manages the contracts? At Seagems, the answers were scattered across departments and individual employees. Management had no single view of the company’s IT systems.",
        ),
        copy(
          "Da ledelsen så hvor mye tid AI-agentene frigjorde, ba de oss kartlegge IT-landskapet. På ti uker gikk vi gjennom alle 46 systemene sammen med Seagems. Nå kan de slå opp hvert system og se avtalen, prisen, hvem som har ansvaret og når fristen for oppsigelse går ut.",
          "When management saw how much time the AI agents saved, they asked us to map the company’s IT systems. Over ten weeks, we reviewed all 46 systems with Seagems. The team can now look up any system and see its contract, cost, owner and cancellation deadline.",
        ),
      ],
    },
    {
      id: "extend",
      nav: copy("IT-besparelsene", "IT savings"),
      title: copy("15 dager før fristen stoppet Seagems en fornyelse til 246 000 kr", "Seagems stopped a NOK 246,000 renewal with 15 days to spare"),
      paragraphs: [
        copy(
          "Gjennomgangen av avtalene avdekket en frist som nærmet seg. Seagems hadde allerede bestemt seg for å avslutte én avtale, men uten skriftlig oppsigelse innen 2. desember ville den løpt et år til. Seagems sendte oppsigelsen 17. november.",
          "The review revealed a looming deadline. Seagems had already decided to end one contract, but without written notice by 2 December it would have renewed for another year. Seagems sent notice on 17 November.",
        ),
      ],
      savings: [
        { amount: 246000, label: copy("Avtale med automatisk fornyelse", "Auto-renewing contract"), status: copy("Sagt opp 17. november", "Cancelled 17 November") },
        { amount: 18600, label: copy("Ubrukt programvarelisens", "Unused software licence"), status: copy("Sagt opp 6. november", "Cancelled 6 November") },
        { amount: 30000, pending: true, label: copy("Lisenser, backup, bredbånd og fakturafeil", "Licences, backup, broadband and billing errors"), status: copy("Under arbeid", "In progress") },
      ],
      takeaway: copy(
        "Seagems har sagt opp avtaler for 264 600 kr i året. Med tiltakene som fortsatt pågår, er det samlede potensialet rundt 295 000 kr i året.",
        "Seagems cancelled contracts worth NOK 264,600 a year. Including work still in progress, potential savings total about NOK 295,000 a year.",
      ),
    },
  ],
  close: {
    title: copy("Klar for å forenkle prosesser i bedriften din?", "Ready to simplify your business processes?"),
    lead: copy(
      "Sammen ser vi på verdikjeden og IT-landskapet i bedriften din. Deretter kommer vi med en skreddersydd plan for digitalisering og effektivisering.",
      "Together, we’ll review your value chain and IT systems. We’ll then put together a tailored plan to digitise and streamline your processes.",
    ),
  },
  meta: {
    title: copy(`${title.no} | Incrementi`, `${title.en} | Incrementi`),
    description: copy(
      "Slik automatiserte Seagems labrapporter og analysesertifikater. En gjennomgang av 46 IT-systemer avdekket i tillegg rundt 295 000 kr i mulige årlige besparelser.",
      "See how Seagems automated lab reports and certificates of analysis. A review of 46 IT systems also identified around NOK 295,000 in potential annual savings.",
    ),
  },
};

export const publishedCases: readonly CaseStudy[] = [seagems];

export function casePath(slug: string) {
  return `/cases/${slug}`;
}

export function getPublishedCase(slug: string) {
  return publishedCases.find((item) => item.slug === slug);
}

export const caseLibrary = {
  meta: {
    title: copy("Kundehistorier | Incrementi", "Case studies | Incrementi"),
    description: copy(
      "Se hvordan kundene våre frigjør tid og får bedre oversikt over kostnadene med teknologi de allerede bruker.",
      "See how our clients free up time and take control of costs with technology they already use.",
    ),
  },
  read: copy("Les kundehistorien", "Read the case study"),
  byline: copy("Forfattere og rådgivere i prosjektet", "Authors and project advisers"),
  chapterNav: copy("I denne historien", "In this story"),
};
