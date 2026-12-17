// Dates in lib/career-profile.ts look like "Feb 2026". The page only shows years.
function yearOf(date: string): string {
  return date.trim().split(" ").at(-1) ?? date
}

/** "Feb 2022", "Feb 2026" → "2022 – 2026". A null end date means the role is current. */
export function formatYears(startDate: string, endDate: string | null): string {
  const start = yearOf(startDate)
  const end = endDate === null ? "present" : yearOf(endDate)
  return start === end ? start : `${start} – ${end}`
}
