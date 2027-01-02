import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/ui/bar/Footer'
import BookTableLink from '@/components/BookTableLink'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { serif, sans } from '@/lib/fonts'
import { MotionProvider, Reveal, MaskText } from '@/lib/motion'
import { eventMessage, site } from '@/lib/site'
import { discounts, events, groupOffer } from './eventsContent'

export const metadata: Metadata = {
  title: 'Events & offers | Tasty Momos',
  description:
    'Group, birthday and get-together parties at Tasty Momos, plus student, army and NHS discounts.',
}

const corners = [
  'rounded-tl-[44px] rounded-tr-[12px] rounded-br-[44px] rounded-bl-[12px]',
  'rounded-tl-[12px] rounded-tr-[44px] rounded-br-[12px] rounded-bl-[44px]',
]

export default function EventsPage() {
  const GroupIcon = groupOffer.Icon

  return (
    <MotionProvider>
      <main className={sans.className}>
        {/* ───────── Heading + event types ───────── */}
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
              lines={['Events']}
              immediate
              className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-6 text-sm leading-7 text-slate-500">
                Group, birthday and get-together parties at Tasty Momos.
              </p>
            </Reveal>
          </div>

          <ul className="mx-auto mt-16 grid max-w-6xl gap-6 px-6 md:grid-cols-3 lg:px-12">
            {events.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.1} className="h-full">
                  <div
                    className={`h-full bg-white p-8 text-center shadow-[0_20px_40px_-24px_rgba(18,27,43,0.25)] transition-transform duration-300 hover:-translate-y-1 ${corners[i % 2]}`}
                  >
                    <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#ee7125] text-white">
                      <Icon size={24} aria-hidden />
                    </span>
                    <h2 className={`${serif.className} mt-5 text-lg font-semibold text-[#121b2b]`}>{title}</h2>
                    <p className="mx-auto mt-3 max-w-[16rem] text-xs leading-6 text-slate-500">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Discounts & offers ───────── */}
        <section className="relative isolate overflow-hidden bg-white py-24">
          <Reveal
            from="scale"
            duration={1.4}
            className="pointer-events-none absolute -right-10 top-4 -z-10 hidden md:block"
          >
            <Image src="/landingpage/backgrounds/garlic-2.png" alt="" aria-hidden width={119} height={124} />
          </Reveal>

          <div className="mx-auto max-w-lg px-6 text-center">
            <MaskText
              lines={['Discounts & offers']}
              className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
            />
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-6 lg:px-12">
            <ul className="grid gap-6 sm:grid-cols-3">
              {discounts.map((d, i) => (
                <li key={d.label}>
                  <Reveal delay={i * 0.1} className="h-full">
                    <div
                      className={`flex h-full flex-col items-center bg-[#f3f5f4] p-8 text-center ${corners[i % 2]}`}
                    >
                      <span
                        className={`${serif.className} flex size-24 items-center justify-center rounded-full bg-[#ee7125] text-3xl font-semibold text-white shadow-lg shadow-[#ee7125]/25`}
                      >
                        {d.value}
                      </span>
                      <p className={`${serif.className} mt-5 text-lg font-semibold text-[#121b2b]`}>{d.label}</p>
                      <p className="mt-1 text-xs text-slate-500">10% off</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            {/* Group offer: the highlighted one */}
            <Reveal delay={0.2} className="mt-6">
              <div
                className={`flex flex-col items-center gap-6 bg-[#121b2b] p-8 text-center text-white sm:flex-row sm:text-left md:p-10 ${corners[0]}`}
              >
                <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#ee7125]">
                  <GroupIcon size={28} aria-hidden />
                </span>
                <div>
                  <p className="text-xs text-white/70">{groupOffer.kicker}</p>
                  <h3 className={`${serif.className} mt-1 text-2xl font-semibold`}>{groupOffer.title}</h3>
                  <p className="mt-2 text-sm text-white/80">{groupOffer.text}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── Plan your event ───────── */}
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
                Planning a party?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/80">
                Message us on WhatsApp with the date and how many of you are coming, or call{' '}
                <a href={`tel:${site.phone.tel}`} className="underline underline-offset-4">
                  {site.phone.display}
                </a>
                .
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <BookTableLink
                  message={eventMessage}
                  className="rounded-bl-none rounded-tr-none bg-[#ee7125] px-6 py-6 text-white shadow-sm hover:bg-[#d96019]"
                >
                  Plan your event
                </BookTableLink>
                <Link
                  href="/menu"
                  className={cn(buttonVariants(), 'border border-white/40 bg-transparent px-6 py-6 text-white hover:bg-white/10')}
                >
                  See the menu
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