import { ImageResponse } from "next/og"
import { readFile } from "fs/promises"
import { join } from "path"

// Favicon: a hand-lettered "B" in a black box.
export const size = { width: 32, height: 32 }
export const contentType = "image/png"

export default async function Icon() {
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
          border: "3px solid #111",
          borderRadius: 4,
          color: "#111",
          fontFamily: "Hand",
          fontSize: 26,
          lineHeight: 1,
        }}
      >
        B
      </div>
    ),
    { ...size, fonts: [{ name: "Hand", data: hand, weight: 400, style: "normal" }] },
  )
}
