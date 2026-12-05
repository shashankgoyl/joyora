import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUrl = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "public", "brand", file))).toString("base64")}`;

export default async function OgImage() {
  const [emblem, wordmark] = await Promise.all([dataUrl("emblem.png"), dataUrl("wordmark-light.png")]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 70,
          padding: "0 110px",
          background: "radial-gradient(70% 90% at 25% 50%, #3a1735 0%, #140a16 70%)",
          color: "#f6efe6",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={emblem} width={300} height={402} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wordmark} width={436} height={160} alt="" />
          <div style={{ fontSize: 40, marginTop: 30, maxWidth: 560, lineHeight: 1.2 }}>{site.tagline}</div>
          <div style={{ fontSize: 26, marginTop: 16, color: "#c9a063" }}>Lights and décor for homes and celebrations</div>
        </div>
      </div>
    ),
    size,
  );
}
