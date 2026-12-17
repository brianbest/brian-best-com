import { describe, expect, it } from "vitest"
import { careerProfile } from "./career-profile"
import { formatYears } from "./roles"

describe("formatYears", () => {
  it("shows only the years of a finished role", () => {
    expect(formatYears("Feb 2022", "Feb 2026")).toBe("2022 – 2026")
  })

  it("marks a role with no end date as present", () => {
    expect(formatYears("Feb 2026", null)).toBe("2026 – present")
  })

  it("collapses a role that started and ended in the same year", () => {
    expect(formatYears("Jan 2017", "Nov 2017")).toBe("2017")
  })

  it("formats every role in the career profile", () => {
    for (const role of careerProfile.experiences) {
      expect(formatYears(role.startDate, role.endDate)).toMatch(/^\d{4}( – (\d{4}|present))?$/)
    }
  })
})
