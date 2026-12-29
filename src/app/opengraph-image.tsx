import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Homaro: Find why your robot failed. Fix it. Don't hit it twice.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/homaro-wordmark-white.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0e1a3a", color: "#f4f6fb" }}>
        <img src={`data:image/svg+xml;base64,${logo}`} width={260} height={70} alt="" />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, lineHeight: 1.15 }}>
          <span>Find why your robot failed.</span>
          <span>Fix it. Don&apos;t hit it twice.</span>
        </div>
      </div>
    ),
    size,
  );
}
