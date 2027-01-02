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

// Pre-filled WhatsApp message for party / group enquiries
export const eventMessage =
  "Hi Tasty Momos! I'd like to plan an event.\n\nType (group / birthday / get-together): \nGuests: \nDate: \nTime: "

// Pre-filled WhatsApp message for "Order this" on a menu item
export const orderMessage = (name: string, price: string) =>
  `Hi Tasty Momos! I'd like to order:\n• ${name} (${price})\n\nQuantity: `