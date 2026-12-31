import type { Metadata } from 'next'
import Image from 'next/image'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import Footer from '@/components/ui/bar/Footer'
import { serif, sans } from '@/lib/fonts'
import { MotionProvider, Reveal, MaskText } from '@/lib/motion'
import { site, whatsappLink } from '@/lib/site'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact us | Tasty Momos',
  description: 'Book a table, ask a question or plan an event with Tasty Momos.',
}

// Phone and WhatsApp come from src/lib/site.ts.
// TODO: replace the address, email and opening hours below with your real details
const info = [
  { Icon: MapPin, title: 'Visit us', lines: ['Your street address', 'City, Postcode'] },
  { Icon: Phone, title: 'Call us', lines: [site.phone.display], href: `tel:${site.phone.tel}` },
  { Icon: FaWhatsapp, title: 'WhatsApp', lines: ['Chat with us on WhatsApp'], href: whatsappLink('Hi Tasty Momos!') },
  { Icon: Mail, title: 'Email us', lines: ['hello@yourdomain.com'], href: 'mailto:hello@yourdomain.com' },
  { Icon: Clock, title: 'Opening hours', lines: ['Mon – Fri: 00:00 – 00:00', 'Sat – Sun: 00:00 – 00:00'] },
]

export default function ContactPage() {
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
              lines={['Contact Us']}
              immediate
              className={`${serif.className} text-4xl font-semibold tracking-tight text-[#121b2b] md:text-5xl`}
            />
            <Reveal immediate delay={0.2}>
              <p className="mt-6 text-sm leading-7 text-slate-500">
                Book a table, ask a question or plan an event. Send us a message
                and we&rsquo;ll get back to you.
              </p>
            </Reveal>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-[5fr_7fr] lg:px-12">
            {/* Details */}
            <div className="grid gap-4">
              {info.map(({ Icon, title, lines, href }, i) => (
                <Reveal key={title} from="left" delay={i * 0.1}>
                  <div className="flex items-start gap-4 rounded-tl-[32px] rounded-tr-[12px] rounded-br-[32px] rounded-bl-[12px] bg-white p-6 shadow-[0_20px_40px_-24px_rgba(18,27,43,0.25)]">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ee7125] text-white">
                      <Icon size={18} aria-hidden />
                    </span>
                    <div>
                      <h2 className={`${serif.className} text-base font-semibold text-[#121b2b]`}>
                        {title}
                      </h2>
                      {lines.map((l) =>
                        href ? (
                          <a
                            key={l}
                            href={href}
                            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="mt-1 block text-sm text-slate-500 transition hover:text-[#ee7125]"
                          >
                            {l}
                          </a>
                        ) : (
                          <p key={l} className="mt-1 text-sm text-slate-500">{l}</p>
                        )
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Form */}
            <Reveal from="bottom" delay={0.2}>
              <div className="rounded-tl-[72px] rounded-tr-[16px] rounded-br-[72px] rounded-bl-[16px] bg-white p-8 shadow-[0_20px_40px_-24px_rgba(18,27,43,0.25)] sm:p-12">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>

        <Footer />
      </main>
    </MotionProvider>
  )
}