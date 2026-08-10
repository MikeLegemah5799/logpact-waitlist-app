import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "LogPact — Walk Into Your Next Promo Case Already Written";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_DIR = join(process.cwd(), "node_modules/@fontsource/inter/files");

export default async function OgImage() {
  const [interMedium, interSemibold] = await Promise.all([
    readFile(join(FONT_DIR, "inter-latin-500-normal.woff")),
    readFile(join(FONT_DIR, "inter-latin-600-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#f7f6f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg
            width={72}
            height={72}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f34213"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 4v3m-4 -3v6m8 -6v6" />
            <path d="M12 18.5l-3 1.5l.5 -3.5l-2 -2l3 -.5l1.5 -3l1.5 3l3 .5l-2 2l.5 3.5l-3 -1.5" />
          </svg>
          <div
            style={{
              fontFamily: "Inter",
              fontWeight: 600,
              fontSize: 68,
              letterSpacing: -1.5,
              color: "#0f1626",
            }}
          >
            LogPact
          </div>
        </div>
        <div
          style={{
            marginTop: 32,
            maxWidth: 840,
            textAlign: "center",
            fontFamily: "Inter",
            fontWeight: 500,
            fontSize: 32,
            lineHeight: 1.35,
            color: "#56585c",
          }}
        >
          Walk into your next promo case, already written.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interMedium, weight: 500, style: "normal" },
        { name: "Inter", data: interSemibold, weight: 600, style: "normal" },
      ],
    }
  );
}
