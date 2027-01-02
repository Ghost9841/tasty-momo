'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { Reveal, ease } from '@/lib/motion'
import { GalleryPhoto } from './galleryData'

// Different tile shapes give the grid a masonry look without knowing the real photo sizes
// (photos are cropped to fit; the full photo shows in the viewer).
const ratios = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[5/4]', 'aspect-square', 'aspect-[4/5]']
// Leaf-shaped corners, alternating, like the rest of the site
const corners = [
  'rounded-tl-[44px] rounded-tr-[12px] rounded-br-[44px] rounded-bl-[12px]',
  'rounded-tl-[12px] rounded-tr-[44px] rounded-br-[12px] rounded-bl-[44px]',
]

const slide: Variants = {
  enter: (d: number) => ({ opacity: 0, x: d * 60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
  exit: (d: number) => ({ opacity: 0, x: d * -60, transition: { duration: 0.25 } }),
}

const round =
  'absolute z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export default function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const [dir, setDir] = useState(1)
  const lenis = useLenis() // undefined if SmoothScroll isn't mounted
  const dialogRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const n = photos.length
  const isOpen = open !== null

  const go = useCallback(
    (step: number) => {
      setDir(step)
      setOpen((i) => (i === null ? i : (i + step + n) % n))
    },
    [n]
  )
  const close = useCallback(() => setOpen(null), [])

  function openAt(i: number, trigger: HTMLElement) {
    returnFocus.current = trigger
    setDir(1)
    setOpen(i)
  }

  // Lock page scrolling while the viewer is open
  useEffect(() => {
    if (!isOpen) return
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      document.body.style.overflow = prev
    }
  }, [isOpen, lenis])

  // Move focus into the viewer, and back to the photo you clicked when it closes
  useEffect(() => {
    if (isOpen) dialogRef.current?.focus()
    else returnFocus.current?.focus()
  }, [isOpen])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'Tab') {
      // keep Tab inside the viewer
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('button')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  const photo = open !== null ? photos[open] : null

  return (
    <>
      <ul className="columns-2 gap-4 md:columns-3 md:gap-6">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-4 break-inside-avoid md:mb-6">
            <Reveal delay={(i % 3) * 0.08}>
              <button
                type="button"
                onClick={(e) => openAt(i, e.currentTarget)}
                aria-label={`Open photo ${i + 1} of ${n}`}
                className={`group relative block w-full overflow-hidden shadow-[0_20px_40px_-24px_rgba(18,27,43,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-[#121b2b] ${corners[i % 2]}`}
              >
                <span className={`relative block ${ratios[i % ratios.length]}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    loading={i < 4 ? 'eager' : undefined}
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#121b2b] opacity-0 transition duration-500 group-hover:opacity-100">
                  <Maximize2 size={16} aria-hidden />
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Viewer */}
      <AnimatePresence>
        {photo && open !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            tabIndex={-1}
            onKeyDown={onKeyDown}
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 outline-none backdrop-blur-sm"
          >
            <button type="button" aria-label="Close" onClick={close} className={`${round} right-4 top-4`}>
              <X size={22} />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className={`${round} left-3 top-1/2 -translate-y-1/2 sm:left-6`}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className={`${round} right-3 top-1/2 -translate-y-1/2 sm:right-6`}
            >
              <ChevronRight size={24} />
            </button>

            <div
              className="relative h-[80vh] w-[min(92vw,1100px)]"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence initial={false} custom={dir} mode="wait">
                <motion.div
                  key={open}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) go(1)
                    else if (info.offset.x > 80) go(-1)
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="92vw"
                    className="pointer-events-none object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80" aria-live="polite">
              {open + 1} / {n}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}