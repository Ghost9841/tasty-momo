// Server-side check for image URLs coming from the dashboard form.
export function isAllowedImageUrl(url: string): boolean {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  const local = url.startsWith('/') && !url.startsWith('//')
  const ours = !!cloud && url.startsWith(`https://res.cloudinary.com/${cloud}/`)
  return local || ours
}