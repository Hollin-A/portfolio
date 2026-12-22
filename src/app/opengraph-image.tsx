import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.metadata.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dark theme tokens from DESIGN.md.
const background = "#0a0a0a";
const text = "#ededed";
const muted = "#a3a3a3";
const accent = "#4ade80";

export default async function Image() {
  // Read from the installed `geist` package; no network fetch at build time.
  const fontDir = join(process.cwd(), "node_modules/geist/dist/fonts");
  const [geistMono, geistRegular, geistSemiBold] = await Promise.all([
    readFile(join(fontDir, "geist-mono/GeistMono-Regular.ttf")),
    readFile(join(fontDir, "geist-sans/Geist-Regular.ttf")),
    readFile(join(fontDir, "geist-sans/Geist-SemiBold.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 96,
        fontFamily: "Geist",
        background,
        color: text,
      }}
    >
      {/* Same paths as src/app/icon.svg, without the rounded square. */}
      <svg
        width="120"
        height="120"
        viewBox="4 4 26 26"
        role="img"
        aria-label="h_"
      >
        <path
          d="M8 6V24M8 15C8 12 10 11 12.5 11C15.2 11 17 12.4 17 15V24"
          fill="none"
          stroke={text}
          strokeWidth="3"
        />
        <path d="M19.5 24H27" fill="none" stroke={accent} strokeWidth="3" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 88, fontWeight: 600, lineHeight: 1.1 }}>
          {profile.name}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 40,
            lineHeight: 1.3,
            color: accent,
          }}
        >
          {profile.hero.title}
        </div>
      </div>
      <div style={{ fontFamily: "Geist Mono", fontSize: 32, color: muted }}>
        hollin.dev
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistRegular, style: "normal", weight: 400 },
        { name: "Geist", data: geistSemiBold, style: "normal", weight: 600 },
        {
          name: "Geist Mono",
          data: geistMono,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
