/* Contact details used across the site. Change them here, in one place. */
export const site = {
  name: 'Tasty Momos',
  phone: { display: '+44 7793 019149', tel: '+447793019149' },
  // wa.me wants digits only: country code + number, no "+", spaces or leading 0
  whatsapp: '447793019149',
}

// Pre-filled message the customer sees in WhatsApp when they tap "Book a table"
export const bookingMessage =
  "Hi Tasty Momos! I'd like to book a table.\n\nPeople: \nDate: \nTime: "

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}