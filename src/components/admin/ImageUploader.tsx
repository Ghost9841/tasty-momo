'use client'

import { CldUploadWidget } from 'next-cloudinary'

/* Opens Cloudinary's upload window and hands back the finished image URL.
   Signed: every upload is approved by /api/cloudinary/sign first. */
export default function ImageUploader({
  onUploaded,
  label = 'Change photo',
}: {
  onUploaded: (url: string) => void
  label?: string
}) {
  return (
    <CldUploadWidget
      signatureEndpoint="/api/cloudinary/sign"
      options={{
        sources: ['local', 'camera'],
        multiple: false,
        maxFiles: 1,
        maxFileSize: 10_000_000, // 10 MB
        folder: 'tasty-momos',
        clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'],
      }}
      onSuccess={(result) => {
        const info = result?.info
        if (info && typeof info === 'object' && 'secure_url' in info) {
          onUploaded(info.secure_url as string)
        }
      }}
    >
      {({ open }) => (
        <button
          type="button"
          onClick={() => open()}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-[#121b2b] transition hover:border-[#ee7125] hover:text-[#ee7125]"
        >
          {label}
        </button>
      )}
    </CldUploadWidget>
  )
}