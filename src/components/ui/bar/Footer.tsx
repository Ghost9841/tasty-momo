import Image from 'next/image'
import { Soup } from 'lucide-react'
import { serif, sans } from '@/lib/fonts'
import { FaFacebook, FaInstagram, FaTiktok, FaTwitter } from 'react-icons/fa'

import TastyMomoLogo from '@/../public/Tasty_momos_logo.png'
import ActionButtons from '@/components/ActionButtons'


const navigation = [
  { href: '/', label: 'Home', number: '01' },
  { href: '/menu', label: 'Menu', number: '02' },
  { href: '/events', label: 'Events', number: '02' },
  { href: '/about', label: 'About', number: '03' },
  { href: '/gallery', label: 'Gallery', number: '04' },
  { href: '/contact', label: 'Contact', number: '05' },
]

const dishes = ['Fish & Veggies', 'Tofu Chili', 'Egg & Cucumber', 'Lumpia w/Sauce']


const hours = [
  { days: 'Monday - Thursday', time: '12 pm to 9:00 pm' },
  { days: 'Friday & Saturday', time: '12 pm to 9:30 pm' },
  { days: 'Sunday', time: '12:00 pm to 8:00 pm' },
]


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

const Footer = () => {
  return (
    <footer
      id="contact"
      className={`${sans.className} relative isolate overflow-hidden bg-gray-50 pt-20 text-[#121b2b] max-w-7xl mx-auto`}
    >
      <Image src="/landingpage/pan-sketch-1.png" alt="" aria-hidden width={990} height={340}
        className="pointer-events-none absolute -bottom-10 left-[20%] -z-10 hidden opacity-100 md:block" />

      <div className="grid gap-12 px-6 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        {/* Brand + opening hours */}
        <div>

          <a href="/" className={`${serif.className} flex items-center gap-2 text-xl font-bold`}>
            <Image src={TastyMomoLogo} alt="Tasty Momo Logo" height={256} width={128} />
          </a>

          <h1 className="font-bold text-xl">
            Tasty Momo
          </h1>

          <p className="font-semibold text-sm">
            Himalayan Taste in Nepalese Cuisine
          </p>

          <p className="mt-5 max-w-xs text-xs leading-6 text-slate-500">
            Bringing you the authentic taste of Nepal with freshly prepared
            momos, delicious traditional dishes, and rich Himalayan flavours.
            {' '}
            <a href="/about" className="underline underline-offset-2 hover:text-[#121b2b]">
              Learn more
            </a>
          </p>


          <h3 className="mt-8 text-[10px] font-semibold uppercase tracking-wider">Opening hours</h3>
          <dl className="mt-4 flex gap-6 text-xs text-slate-500">
            {hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd className="mt-1">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="text-[10px] font-semibold uppercase tracking-wider">Navigation</h3>
          <ul className="mt-5 space-y-4 text-xs text-slate-500">
            {navigation.map((n) => (
              <li key={n.label}>
                <a href={n.href} className="hover:text-[#121b2b]">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider">Dishes</h3>
          <ul className="mt-5 space-y-4 text-xs text-slate-500">
            {dishes.map((d) => (
              <li key={d}>
                <a href="#special-dishes" className="hover:text-[#121b2b]">{d}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-wider">Follow us</h3>
          <div className="mt-5 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target='_blank'
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#121b2b] transition hover:bg-[#121b2b] hover:text-white"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2411.815062547508!2d-2.1197328!3d52.807672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a71001c25b621%3A0x5766b9fcee01a126!2sTasty%20Momos!5e0!3m2!1sen!2snp!4v1798893403057!5m2!1sen!2snp"
            width="200"
            height="200"
            style={{
              border: "0",
            }}
            allowFullScreen={true}
            aria-hidden="false"
            tabIndex={0}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className='mt-8'
          ></iframe>
          <div className="mt-8 md:mt-16">
            <ActionButtons className="mt-0" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-14 max-w-5xl border-t border-gray-200 px-6 py-6">
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Restaurant. All Right Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#121b2b]">Terms of Service</a>
            <a href="#" className="hover:text-[#121b2b]">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer