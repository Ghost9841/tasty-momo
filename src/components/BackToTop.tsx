'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion'
import { ChevronUp, FileText, Headset, Mail, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useLenis } from 'lenis/react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ease } from '@/lib/motion'
import { bookingMessage, site, whatsappLink } from '@/lib/site'

const SHOW_AFTER = 400 // px scrolled before the pill appears
const row =
  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#121b2b] transition hover:bg-slate-50'
// public/whatsapp/Menu_Tasty_Momos_2.pdf is served from the site root, without "public"
const MENU_PDF = '/whatsapp/Menu_Tasty_Momos_2.pdf'
const MENU_PDF_SIZE = '2 MB' // update after you compress it
// Optional: a small JPG/WebP of the menu's first page (~100 KB) shown in the popover. null = no preview.
const MENU_PREVIEW: string | null = '/MenuTastyMomos-01.jpeg' // e.g. '/whatsapp/menu-cover.webp'

const btn =
  'flex size-10 items-center justify-center rounded-full text-[#121b2b] transition hover:bg-[#ee7125]/10 hover:text-[#ee7125] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee7125]'

/* Floating pill, bottom-right on every page. Appears after you scroll down.
   Top button = back to top. Document button = popover with "Browse the menu" and the PDF.
   Headset = link to /contact (hidden on the contact page itself). Delete any block you don't want. */
export default function BackToTop() {
  const [show, setShow] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const lenis = useLenis() // undefined if SmoothScroll isn't mounted, we fall back below
  const reduce = useReducedMotion()
  const pathname = usePathname()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > SHOW_AFTER))

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4, immediate: !!reduce })
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.9 }}
            transition={{ duration: 0.4, ease }}
            className="fixed right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_12px_30px_-10px_rgba(18,27,43,0.35)] ring-1 ring-black/5"
          >
            <button type="button" onClick={toTop} aria-label="Back to top" className={btn}>
              <ChevronUp size={20} />
            </button>
            {/* Menu popover: nothing heavy loads until someone chooses the PDF */}
            <Popover open={menuOpen} onOpenChange={setMenuOpen}>
              <PopoverTrigger>
                 <p aria-label="Menu options" title="Menu" className={btn}>
                  <FileText size={20} />
                </p>

              </PopoverTrigger>
              <PopoverContent
                side="left"
                align="end"
                sideOffset={14}
                className="w-72 rounded-2xl border-black/5 bg-white p-4 shadow-[0_20px_40px_-20px_rgba(18,27,43,0.35)]"
              >
                <p className="text-sm font-semibold text-[#121b2b]">Our menu</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Browse it online, or open the printable PDF.
                </p>

                {MENU_PREVIEW && (
                  <a
                    href={MENU_PDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-3 block aspect-3/4 overflow-hidden rounded-xl bg-slate-100"
                  >
                    <Image src={MENU_PREVIEW} alt="Menu preview" fill sizes="256px" className="object-cover" />
                  </a>
                )}

                <div className="mt-4 grid gap-2">
                  {pathname !== '/menu' && (
                    <Link
                      href="/menu"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg bg-[#121b2b] px-4 py-2.5 text-center text-sm text-white transition hover:bg-[#121b2b]/90"
                    >
                      Browse the menu
                    </Link>
                  )}
                  <a
                    href={MENU_PDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm text-[#121b2b] transition hover:border-[#ee7125] hover:text-[#ee7125]"
                  >
                    Open PDF <span className="text-slate-400">({MENU_PDF_SIZE})</span>
                  </a>
                </div>
              </PopoverContent>
            </Popover>
            {/* Talk to us popover: book on WhatsApp, call, or open the contact page */}
            <Popover open={contactOpen} onOpenChange={setContactOpen}>
              <PopoverTrigger>
                <p aria-label="Talk to us" title="Talk to us" className={btn}>
                  <Headset size={20} />
                </p>
              </PopoverTrigger>
              <PopoverContent
                side="left"
                align="end"
                sideOffset={14}
                className="w-64 rounded-2xl border-black/5 bg-white p-2 shadow-[0_20px_40px_-20px_rgba(18,27,43,0.35)]"
              >
                <p className="px-3 pb-1 pt-2 text-sm font-semibold text-[#121b2b]">Talk to us</p>
                <a
                  href={whatsappLink(bookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setContactOpen(false)}
                  className={row}
                >
                  <FaWhatsapp size={18} className="text-[#25D366]" aria-hidden />
                  Book a table on WhatsApp
                </a>
                <a href={`tel:${site.phone.tel}`} onClick={() => setContactOpen(false)} className={row}>
                  <Phone size={18} className="text-[#ee7125]" aria-hidden />
                  Call {site.phone.display}
                </a>
                {pathname !== '/contact' && (
                  <Link href="/contact" onClick={() => setContactOpen(false)} className={row}>
                    <Mail size={18} className="text-[#ee7125]" aria-hidden />
                    Send a message
                  </Link>
                )}
              </PopoverContent>
            </Popover>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}