import { serif } from '@/lib/fonts'
import { Button } from './ui/button'

// The navy "Menu" + orange "Book a table" pair used in the hero, welcome and chef sections.
const ActionButtons = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a
        href="/menu"
      >
        <Button
          className="bg-[#121b2b] text-white shadow-lg shadow-[#121b2b]/20 hover:bg-[#121b2b]/90 rounded-bl-none rounded-tr-none px-6 py-6 shadow-sm"
        >

          Menu
        </Button>
      </a>
      <a
        href="/booking"
      >
        <Button
          className="bg-[#ee7125] text-white hover:bg-[#d96019] rounded-bl-none rounded-tr-none px-6 py-6 shadow-sm"
        >
          Book a table
        </Button>
      </a>
    </div>
  )
}

export default ActionButtons
