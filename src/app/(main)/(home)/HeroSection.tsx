
'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Gelasio, Inter } from 'next/font/google'
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa'

import { Reveal, MaskText, ease } from '@/lib/motion'
import ActionButtons from '@/components/ActionButtons'

// Fonts
const serif = Gelasio({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

const sans = Inter({
  subsets: ['latin'],
})

// Social links
const socials = [
  {
    label: 'Tasty Momos Facebook',
    Icon: FaFacebook,
    href: 'https://www.facebook.com/profile.php?id=61583526064691',
  },
  {
    label: 'Tasty Momos Instagram',
    Icon: FaInstagram,
    href: 'https://www.instagram.com/tastymomos25',
  },
  {
    label: 'Tasty Momos Twitter',
    Icon: FaTiktok,
    href: 'https://www.tiktok.com/@tasty.momos.staff',
  },
]

// Reusable decorative image settings
const decorativeImageStyle = {
  width: 'auto',
  height: 'auto',
} as const

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className={`${sans.className} relative isolate overflow-hidden bg-white`}
    >
      {/* Decorative circular arcs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-100 -z-10 h-160 w-160 text-gray-300"
        viewBox="0 0 640 640"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {[300, 360, 420].map((radius, index) => (
          <motion.circle
            key={radius}
            cx="320"
            cy="320"
            r={radius}
            initial={
              shouldReduceMotion
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }
            }
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 2.4,
              ease,
              delay: shouldReduceMotion ? 0 : index * 0.25,
            }}
          />
        ))}
      </svg>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-28">

        {/* LEFT CONTENT */}
        <div className="relative">

          {/* Rotating circular badge */}
          <Reveal immediate from="scale" className="w-fit">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="mb-4 h-24 w-24 text-[#121b2b]"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 24,
                ease: 'linear',
              }}
            >
              <defs>
                <path
                  id="badge-circle"
                  d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"
                />
              </defs>

              <text
                fontSize="16"
                fontWeight="600"
                letterSpacing="5"
                fill="currentColor"
              >
                <textPath href="#badge-circle">
                  FOODSDELICIOSE
                </textPath>
              </text>
            </motion.svg>
          </Reveal>

          {/* Main heading */}
          <MaskText
            as="h1"
            immediate
            delay={0.2}
            lines={['We provide the', 'best food for you']}
            className={`${serif.className} text-5xl font-semibold leading-[1.1] tracking-tight text-[#121b2b] md:text-6xl`}
          />

          {/* Description */}
          <Reveal immediate delay={0.7}>
            <p className="mt-12 max-w-sm text-sm leading-7 text-slate-500">
              Discover delicious food, fresh ingredients, and unforgettable
              dining experiences. Every dish is prepared with passion and
              served with love.
            </p>
          </Reveal>

          {/* Action buttons */}
          <Reveal
            immediate
            delay={0.9}
            className="mt-10 flex flex-wrap gap-2"
          >
            <ActionButtons/>
          </Reveal>

          {/* Social media links */}
          <Reveal
            immediate
            delay={1.1}
            className="mt-16 flex items-center gap-3"
          >
            {socials.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={`Visit our ${label} page`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#121b2b] text-[#121b2b] transition-colors duration-300 hover:bg-[#121b2b] hover:text-white"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}

            <motion.span
              aria-hidden="true"
              className="ml-3 h-px w-24 origin-left bg-gray-300"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1,
                ease,
                delay: shouldReduceMotion ? 0 : 1.5,
              }}
            />
          </Reveal>
        </div>

        {/* RIGHT IMAGERY */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">

          {/* Botanical decoration: fern */}
          <Reveal
            immediate
            from="scale"
            duration={1.4}
            delay={0.4}
            className="pointer-events-none absolute -top-16 left-0 -z-10"
          >
            <Image
              src="/landingpage/backgrounds/fern.png"
              alt=""
              aria-hidden="true"
              width={260}
              height={200}
              sizes="260px"
              style={decorativeImageStyle}
            />
          </Reveal>

          {/* Botanical decoration: cloverleaf */}
          <Reveal
            immediate
            from="scale"
            duration={1.4}
            delay={0.6}
            className="pointer-events-none absolute -right-20 -top-20 -z-10"
          >
            <Image
              src="/landingpage/backgrounds/cloverleaf.png"
              alt=""
              aria-hidden="true"
              width={200}
              height={260}
              sizes="200px"
              style={decorativeImageStyle}
            />
          </Reveal>

          {/* Botanical decoration: second fern */}
          <Reveal
            immediate
            from="scale"
            duration={1.4}
            delay={0.8}
            className="pointer-events-none absolute -right-44 bottom-16 -z-10"
          >
            <Image
              src="/landingpage/backgrounds/fern-2.png"
              alt=""
              aria-hidden="true"
              width={220}
              height={300}
              sizes="220px"
              style={decorativeImageStyle}
            />
          </Reveal>

          {/* Main restaurant image */}
          <motion.div
            className="relative ml-auto aspect-4/5 w-[78%] overflow-hidden rounded-tl-[100px] rounded-tr-[24px] rounded-br-[100px] rounded-bl-[24px] bg-black"
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 60 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.1,
              ease,
              delay: shouldReduceMotion ? 0 : 0.3,
            }}
          >
            <motion.div
              className="absolute inset-0"
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.8,
                ease,
                delay: shouldReduceMotion ? 0 : 0.3,
              }}
            >
              <Image
                src="/landingpage/restauranttastymomos.png"
                alt="Warmly lit restaurant interior with pendant lamps and wooden chairs"
                fill
                priority
                loading="eager"
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Floating food platter */}
          <motion.div
            className="absolute -left-2 bottom-10 w-[52%] drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)] sm:-left-6 lg:-left-10"
            initial={
              shouldReduceMotion
                ? { opacity: 1, x: 0, rotate: 0 }
                : { opacity: 0, x: -80, rotate: -30 }
            }
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.2,
              ease,
              delay: shouldReduceMotion ? 0 : 0.8,
            }}
          >
            <motion.div
              animate={
                shouldReduceMotion ? undefined : { y: [0, -12, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 2,
              }}
            >
              <Image
                src="/landingpage/momo-dish.png"
                alt="Delicious food platter served with dipping sauce"
                width={420}
                height={420}
                sizes="(min-width: 1024px) 22vw, 42vw"
                className="h-auto w-full"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default HeroSection
