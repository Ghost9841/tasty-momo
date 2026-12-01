'use client'

import { useState } from 'react'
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
import { ChevronUp, Headset } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { ease } from '@/lib/motion'

const SHOW_AFTER = 400 // px scrolled before the pill appears

const btn =
  'flex size-10 items-center justify-center rounded-full text-[#121b2b] transition hover:bg-[#ee7125]/10 hover:text-[#ee7125] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee7125]'

/* Floating pill, bottom-right on every page. Appears after you scroll down.
   Top button = back to top. Headset = link to /contact (hidden on the contact page itself;
   delete that block if you only want the arrow). */
export default function BackToTop() {
  const [show, setShow] = useState(false)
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
            {pathname !== '/contact' && (
              <Link href="/contact" aria-label="Contact us" className={btn}>
                <Headset size={20} />
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}