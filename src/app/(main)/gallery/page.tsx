import type { Metadata } from 'next'
import Image from 'next/image'
import Footer from '@/components/ui/bar/Footer'
import { serif, sans } from '@/lib/fonts'
import { MotionProvider, Reveal, MaskText } from '@/lib/motion'
import GalleryGrid from './GalleryGrid'
import { PHOTOS } from './galleryData'

export const metadata: Metadata = {
  title: 'Gallery | Tasty Momos',
  description: 'Take a look around Tasty Momos.',
}

const GalleryPage = () => {
  return (
    <MotionProvider>
      <main className={`${sans.className}`}>
        <section className="relative isolate overflow-hidden bg-[#f3f5f4] pb-24 pt-20">
          {/* Faint sketches, same as the landing page */}
          <Reveal
            from="scale"
            duration={1.4}
            className="pointer-events-none absolute left-[8%] top-6 -z-10 hidden md:block"
          >
            <Image src="/landingpage/clover-leaf-2.png" alt="" aria-hidden width={260} height={190} />
          </Reveal>
          <Reveal
            from="scale"
            duration={1.4}
            delay={0.2}
            className="pointer-events-none absolute right-[10%] top-0 -z-10 hidden md:block"
          >
            <Image src="/landingpage/leaf-grass.png" alt="" aria-hidden width={180} height={250} />
          </Reveal>

          {/* Heading */}
          <div className="mx-auto max-w-lg px-6 text-center">
            <MaskText
              as="h1"
              lines={['Gallery']}
              immediate
              className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-6 text-sm leading-7 text-slate-500">
                Take a look around Tasty Momos.
              </p>
            </Reveal>
          </div>

          {/* Photos */}
          <div className="mx-auto mt-16 max-w-6xl px-6">
            <GalleryGrid photos={PHOTOS} />
          </div>
        </section>

        <Footer />
      </main>
    </MotionProvider>
  )
}

export default GalleryPage