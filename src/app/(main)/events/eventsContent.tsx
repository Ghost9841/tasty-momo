import { Cake, CupSoda, PartyPopper, Users } from 'lucide-react'

/* Everything on the Events page lives here. Edit the text, not the page. */

export const events = [
  {
    Icon: Users,
    title: 'Group parties',
    text: 'Coming with a big group? Tell us how many you are and we will get a table ready.',
  },
  {
    Icon: Cake,
    title: 'Birthday parties',
    text: 'Celebrate your birthday over a table full of momo and your favourite dishes.',
  },
  {
    Icon: PartyPopper,
    title: 'Get-together parties',
    text: 'Friends, family or colleagues: a get-together is better around good food.',
  },
]

// Percentage discounts
export const discounts = [
  { label: 'Student discount', value: '10%' },
  { label: 'Army discount', value: '10%' },
  { label: 'NHS discount', value: '10%' },
]

// TODO confirm the exact wording with the owner: "Offer - 10 ota group, 5 momo ma aauta coke".
// Read as: for a group of 10, a Coke with 5 momo. Is the Coke free? Is it "per 5 plates"? "10 or more"?
export const groupOffer = {
  Icon: CupSoda,
  kicker: 'Group offer',
  title: 'Groups of 10',
  text: 'Get a Coke with 5 momo.',
}