import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Dhruv Ramu, healthcare and biotech strategy, UC San Diego";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview image for LinkedIn, iMessage, Slack and search. */
export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public", "dhruv-ramu-headshot.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: "#121417",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 72px",
          }}
        >
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>Dhruv Ramu</div>
          <div style={{ marginTop: 20, fontSize: 36, color: "#2f343a" }}>
            Healthcare &amp; biotech strategy
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#5b626b", lineHeight: 1.4 }}>
            UC San Diego, Business Economics and Molecular &amp; Cell Biology
          </div>
          <div style={{ marginTop: 8, fontSize: 28, color: "#5b626b" }}>
            Incoming at ClearView Healthcare Partners
          </div>
          <div style={{ marginTop: 44, fontSize: 26, color: "#1d4e89", fontWeight: 600 }}>
            dhruvramu.com
          </div>
        </div>
        <img src={photoSrc} alt="" width={420} height={630} style={{ objectFit: "cover", objectPosition: "top" }} />
      </div>
    ),
    size
  );
}
