import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPublishedCase } from "@/lib/content/caseStudies";
import { getRequestLocale } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/types";

export const alt = "Seagems customer story";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function CaseOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getPublishedCase(slug);
  const locale = await getRequestLocale().catch(() => "no" as const);
  const [medium, bold, photo] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/DMSans-Medium.ttf")),
    readFile(join(process.cwd(), "app/fonts/DMSans-Bold.ttf")),
    study
      ? readFile(join(process.cwd(), "public", study.hero.src.replace(/^\//, "")))
      : Promise.resolve(null),
  ]);
  const photoUri = photo
    ? `data:image/jpeg;base64,${photo.toString("base64")}`
    : "";
  const eyebrow = locale === "no" ? "Kundehistorie" : "Case study";
  const title = study
    ? t(study.title, locale)
    : "Incrementi";
  const figures = study
    ? study.kpis.map((kpi) => t(kpi.value, locale)).join("  ·  ")
    : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#E8E3DE",
          color: "#1E1B1C",
          fontFamily: "DM Sans",
        }}
      >
        <div
          style={{
            width: 700,
            height: 630,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {photoUri ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUri} alt="" width={640} height={364} />
          ) : null}
        </div>
        <div
          style={{
            width: 500,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "48px 48px 48px 12px",
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#446449",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 22,
              fontWeight: 500,
              color: "#5E5759",
            }}
          >
            {figures}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DM Sans", data: medium, weight: 500, style: "normal" },
        { name: "DM Sans", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
