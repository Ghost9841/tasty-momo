// 799 -> "£7.99"
export const formatPrice = (pence: number) => `£${(pence / 100).toFixed(2)}`

// "7.99" or "£7.99" typed in the admin form -> 799 (returns null if it isn't a valid price)
export function parsePrice(input: string): number | null {
  const n = Number(input.replace(/[£\s]/g, ''))
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null
}