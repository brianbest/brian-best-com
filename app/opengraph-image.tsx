import { ImageResponse } from "next/og"
import { readFile } from "fs/promises"
import { join } from "path"
import { StickFigure } from "@/components/stick-figure"

// The preview card shown when the site is shared: the same panel as the home page.
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Brian Best, principal software developer at Axonify in Waterloo, Ontario"

export default async function Image() {
  const hand = await readFile(join(process.cwd(), "assets/fonts/PatrickHand-Regular.ttf"))

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#fff",
          padding: 44,
          fontFamily: "Hand",
          color: "#111",
        }}
      >
        <div
          style={{
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
            border: "6px solid #111",
            borderRadius: 6,
            padding: "0 72px",
          }}
        >
          <StickFigure width={210} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 64 }}>
            <div style={{ display: "flex", fontSize: 148, lineHeight: 1 }}>Brian Best</div>
            <div style={{ display: "flex", fontSize: 50, lineHeight: 1.2, marginTop: 20 }}>
              Principal software developer at Axonify
            </div>
            <div style={{ display: "flex", fontSize: 40, lineHeight: 1.2, marginTop: 14, color: "#555" }}>
              Waterloo, Ontario · brianbest.com
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Hand", data: hand, weight: 400, style: "normal" }] },
  )
}
