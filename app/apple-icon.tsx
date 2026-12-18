import { ImageResponse } from "next/og"
import { readFile } from "fs/promises"
import { join } from "path"

// Home-screen icon for phones and tablets: the favicon, larger.
export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default async function AppleIcon() {
  const hand = await readFile(join(process.cwd(), "assets/fonts/PatrickHand-Regular.ttf"))

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
          border: "12px solid #111",
          color: "#111",
          fontFamily: "Hand",
          fontSize: 140,
          lineHeight: 1,
        }}
      >
        B
      </div>
    ),
    { ...size, fonts: [{ name: "Hand", data: hand, weight: 400, style: "normal" }] },
  )
}
