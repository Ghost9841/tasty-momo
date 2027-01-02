export type GalleryPhoto = { src: string; alt: string }

// public/LocationPictures/location_tastymomo_1.jpeg ... _18.jpeg
// Keep the capitalisation exactly as the folder/file names: Vercel (Linux) is case-sensitive,
// even though Windows isn't.
// TODO: replace each alt with a real description of the photo (helps screen readers and Google).
export const PHOTOS: GalleryPhoto[] = Array.from({ length: 18 }, (_, i) => ({
  src: `/LocationPictures/location_tastymomo_${i + 1}.jpeg`,
  alt: `Tasty Momos restaurant, photo ${i + 1}`,
}))