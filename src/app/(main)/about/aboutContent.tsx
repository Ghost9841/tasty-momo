/* Text and images for the About page. Everything below comes from the menu and the opening year.
   TODO: replace the story with the owner's own words (who started it, why, where the recipes come from). */

export const story = {
  heading: 'Our story',
  paragraphs: [
    'Tasty Momos opened in 2025 to serve Nepalese-style food: momo steamed, pan-fried or in a warm soup, wok-fried noodles, and full daalbhat thali sets.',
    'The menu runs from breakfast and street-food sides to momo, chowmein, thukpa, choila and khaja sets, with hot and cold drinks and desserts to finish.',
    "Come in for a plate of momo, stay for a thali. Whether you're new to Nepalese food or already a fan, we'd love to see you.",
  ],
}

// Images are guessed from the file names in /public/whatsapp. Swap any that don't fit.
export const cook = [
  { title: 'Momo', text: 'Steamed, kothey, jhol or chilli. Veg or chicken.', href: '/menu#momo', image: '/whatsapp/steam momo.webp' },
  { title: 'Chowmein & thukpa', text: 'Wok-fried noodles and Nepalese-style noodle soup.', href: '/menu#chowmein', image: '/whatsapp/chowmein.png' },
  { title: 'Gorkhali thali', text: 'Daalbhat or dhedo sets with rice, daal, curry and achar.', href: '/menu#thali', image: '/whatsapp/khana.png' },
  { title: 'Khaja sets', text: 'Bhutuwa, pagra, choila and sukuti.', href: '/menu#khajja', image: '/whatsapp/khaja set.png' },
  { title: 'Sides & starters', text: 'Chatpate, panipuri, pakori, samosa and wings.', href: '/menu#sides', image: '/whatsapp/pakoda.png' },
  { title: 'Drinks', text: 'Himalayan chai, lassi, milk tea and more.', href: '/menu#drinks', image: '/whatsapp/mango lassi.png' },
]

export const photos = {
  main: '/landingpage/restaurant.jpeg',
  small: '/LocationPictures/location_tastymomo_1.jpeg',
}