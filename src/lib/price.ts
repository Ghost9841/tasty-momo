// 799 -> "£7.99"
export const formatPrice = (pence: number) => `£${(pence / 100).toFixed(2)}`

// "7.99" or "£7.99" typed in the admin form -> 799 (returns null if it isn't a valid price)
export function parsePrice(input: string): number | null {
  const text = input.replace(/[£\s]/g, '')
  if (text === '') return null
  const n = Number(text)
  return Number.isFinite(n) && n >= 0 && n < 10000 ? Math.round(n * 100) : null
}

// For small badges: 1200 -> "£12", 799 -> "£7.99"
export const formatPriceShort = (pence: number) =>
  pence % 100 === 0 ? `£${pence / 100}` : `£${(pence / 100).toFixed(2)}`
