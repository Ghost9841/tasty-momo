'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ChefHat,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { signOut } from '../(auth)/actions'

/* Add new dashboard pages here and they appear in the sidebar (desktop) and the drawer (phone). */
const groups: { title?: string; links: { href: string; label: string; Icon: LucideIcon }[] }[] = [
  { links: [{ href: '/dashboard', label: 'Overview', Icon: LayoutDashboard }] },
  {
    title: 'Content',
    links: [
      { href: '/dashboard/menu', label: 'Menu', Icon: UtensilsCrossed },
      { href: '/dashboard/hero', label: 'Hero dishes', Icon: Sparkles },
      { href: '/dashboard/special', label: 'Special dishes', Icon: ChefHat },
    ],
  },
]

const itemBase = 'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors'
const itemIdle = 'text-slate-600 hover:bg-slate-100 hover:text-[#121b2b]'

function NavItem({
  href,
  label,
  Icon,
  active,
  inSheet,
}: {
  href: string
  label: string
  Icon: LucideIcon
  active: boolean
  inSheet: boolean
}) {
  const link = (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(itemBase, active ? 'bg-[#ee7125]/10 font-medium text-[#ee7125]' : itemIdle)}
    >
      <Icon size={18} aria-hidden />
      {label}
    </Link>
  )
  // inside the drawer, tapping a link also closes it
  return inSheet ? <SheetClose nativeButton={false} render={link} /> : link
}

function SidebarBody({ inSheet }: { inSheet: boolean }) {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-6 pt-7">
        {inSheet ? (
          <SheetTitle className="text-lg font-semibold">Tasty Momos</SheetTitle>
        ) : (
          <p className="text-lg font-semibold">Tasty Momos</p>
        )}
        <p className="mt-0.5 text-xs text-slate-500">Dashboard</p>
      </div>

      <nav aria-label="Dashboard" className="flex-1 space-y-6 overflow-y-auto px-3">
        {groups.map((g, gi) => (
          <div key={gi}>
            {g.title && <p className="mb-2 px-3 text-xs font-medium text-slate-400">{g.title}</p>}
            <div className="space-y-1">
              {g.links.map((l) => (
                <NavItem key={l.href} {...l} active={isActive(l.href)} inSheet={inSheet} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="space-y-1 border-t border-black/5 p-3">
        <a href="/" target="_blank" rel="noopener noreferrer" className={cn(itemBase, itemIdle)}>
          <ExternalLink size={18} aria-hidden />
          View live site
        </a>
        <form action={signOut}>
          <button type="submit" className={cn(itemBase, itemIdle)}>
            <LogOut size={18} aria-hidden />
            Sign out
          </button>
        </form>
      </div>
    </div>
  )
}

export default function AdminSidebar() {
  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-black/5 bg-white lg:block">
        <SidebarBody inSheet={false} />
      </aside>

      {/* Phone / tablet: top bar with a slide-out drawer */}
      <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-black/5 bg-white px-4 py-3 lg:hidden">
        <Sheet>
          <SheetTrigger
            className="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:bg-slate-100"
            aria-label="Open dashboard menu"
          >
            <Menu size={22} />
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <SidebarBody inSheet />
          </SheetContent>
        </Sheet>
        <span className="font-semibold">Tasty Momos · Dashboard</span>
      </div>
    </>
  )
}