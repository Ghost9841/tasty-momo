import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/ui/bar/Footer'
import BookTableLink from '@/components/BookTableLink'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { serif, sans } from '@/lib/fonts'
import { MotionProvider, Reveal, MaskText } from '@/lib/motion'
import { site } from '@/lib/site'
import { cook, photos, story } from './aboutContent'
import EstBadge from './EstBadge'

export const metadata: Metadata = {
  title: 'About us | Tasty Momos',
  description: 'Tasty Momos opened in 2025, serving Nepalese-style momo, noodles and thali.',
}

// Files in /public/whatsapp have spaces in their names, so encode the path
const src = (p: string) => encodeURI(p)

const corners = [
  'rounded-tl-[44px] rounded-tr-[12px] rounded-br-[44px] rounded-bl-[12px]',
  'rounded-tl-[12px] rounded-tr-[44px] rounded-br-[12px] rounded-bl-[44px]',
]

export default function AboutPage() {
  return (
    <MotionProvider>
      <main className={sans.className}>
        {/* ───────── Heading + story ───────── */}
        <section className="relative isolate overflow-hidden bg-[#f3f5f4] pb-24 pt-20">
          <Reveal
            from="scale"
            duration={1.4}
            className="pointer-events-none absolute left-[8%] top-6 -z-10 hidden md:block"
          >
            <Image src="/landingpage/backgrounds/clover-leaf-2.png" alt="" aria-hidden width={260} height={190} />
          </Reveal>
          <Reveal
            from="scale"
            duration={1.4}
            delay={0.2}
            className="pointer-events-none absolute right-[10%] top-0 -z-10 hidden md:block"
          >
            <Image src="/landingpage/backgrounds/leaf-grass.png" alt="" aria-hidden width={180} height={250} />
          </Reveal>

          <div className="mx-auto max-w-lg px-6 text-center">
            <MaskText
              as="h1"
              lines={['About Us']}
              immediate
              className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-6 text-sm leading-7 text-slate-500">
                Nepalese-style food, open since 2025.
              </p>
            </Reveal>
          </div>

          <div className="mx-auto mt-20 grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2 lg:px-12">
            {/* Photos: a big one, a small one overlapping, and the badge */}
            <Reveal from="left" className="relative mx-auto w-full max-w-lg pb-16 pr-10">
              <div className={`relative aspect-[4/5] overflow-hidden bg-slate-200 ${corners[0]}`}>
                <Image
                  src={photos.main}
                  alt="Inside Tasty Momos"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div
                className={`absolute -bottom-0 -right-0 aspect-square w-[46%] overflow-hidden border-4 border-[#f3f5f4] bg-slate-200 ${corners[1]}`}
              >
                <Image
                  src={photos.small}
                  alt="Tasty Momos restaurant"
                  fill
                  sizes="(min-width: 768px) 20vw, 40vw"
                  className="object-cover"
                />
              </div>
              <EstBadge className="absolute -left-4 top-10 size-28 sm:-left-8 sm:size-32" />
            </Reveal>

            {/* Story */}
            <div className="md:pl-6">
              <MaskText
                lines={[story.heading]}
                className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
              />
              <div className="mt-6 space-y-4">
                {story.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={0.15 + i * 0.1}>
                    <p className="max-w-md text-sm leading-7 text-slate-500">{p}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.5} className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className={cn(buttonVariants(), 'bg-[#121b2b] text-white shadow-lg shadow-[#121b2b]/20 hover:bg-[#121b2b]/90')}
                >
                  See the menu
                </Link>
                <BookTableLink className="bg-[#ee7125] text-white shadow-lg shadow-[#ee7125]/20 hover:bg-[#ee7125]/90" />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── What we cook ───────── */}
        <section className="relative isolate overflow-hidden bg-white py-24">
          <Reveal
            from="scale"
            duration={1.4}
            className="pointer-events-none absolute -left-10 top-4 -z-10 hidden md:block"
          >
            <Image src="/landingpage/backgrounds/garlic-2.png" alt="" aria-hidden width={119} height={124} />
          </Reveal>

          <div className="mx-auto max-w-lg px-6 text-center">
            <MaskText
              lines={['What we cook']}
              className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
            />
            <Reveal delay={0.2}>
              <p className="mt-6 text-sm leading-7 text-slate-500">
                A taste of what&rsquo;s on the menu.
              </p>
            </Reveal>
          </div>

          <ul className="mx-auto mt-16 grid max-w-6xl gap-x-6 gap-y-8 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-12">
            {cook.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={(i % 3) * 0.1}>
                  <Link
                    href={c.href}
                    className={`group flex h-full flex-col items-center bg-[#f3f5f4] p-8 text-center outline-none transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(18,27,43,0.35)] focus-visible:ring-2 focus-visible:ring-[#121b2b] ${corners[i % 2]}`}
                  >
                    <span className="relative block size-36">
                      <Image
                        src={src(c.image)}
                        alt=""
                        fill
                        sizes="144px"
                        className="object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.18)] transition duration-500 group-hover:scale-105 group-hover:-rotate-3"
                      />
                    </span>
                    <h3 className={`${serif.className} mt-5 text-lg font-semibold text-[#121b2b]`}>{c.title}</h3>
                    <p className="mt-2 max-w-[16rem] text-xs leading-6 text-slate-500">{c.text}</p>
                    <span className="mt-4 text-xs font-medium text-[#ee7125]">View on the menu →</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Visit us ───────── */}
        <section className="bg-[linear-gradient(to_bottom,#ffffff_50%,#f3f5f4_50%)] px-6 pb-24">
          <Reveal from="scale" className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl">
            <Image
              src="/landingpage/cta-img-bg-1.png"
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-black/55" />
            <div className="px-6 py-14 text-center sm:px-12">
              <h2 className={`${serif.className} mx-auto max-w-xl text-3xl font-semibold leading-snug text-white md:text-4xl`}>
                Come and eat with us
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/80">
                Book a table on WhatsApp, or call us on{' '}
                <a href={`tel:${site.phone.tel}`} className="underline underline-offset-4">
                  {site.phone.display}
                </a>
                .
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <BookTableLink className="bg-[#ee7125] text-white hover:bg-[#d96019] rounded-bl-none rounded-tr-none px-6 py-6 shadow-sm" />
                <Link
                  href="/contact"
                  className={cn(buttonVariants(), 'border border-white/40 bg-transparent px-6 py-6 text-white hover:bg-white/10')}
                >
                  Contact us
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        <Footer />
      </main>
    </MotionProvider>
  )
}