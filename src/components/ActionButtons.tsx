import { serif } from '@/lib/fonts'
import { Button } from './ui/button'
import BookTableLink from './BookTableLink'

// The navy "Menu" + orange "Book a table" pair used in the hero, welcome and chef sections.
const ActionButtons = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a
        href="/menu"
      >
        <Button
          className="bg-[#121b2b] text-white shadow-lg shadow-[#121b2b]/20 hover:bg-[#121b2b]/90 rounded-bl-none rounded-tr-none px-6 py-6"
        >

          Menu
        </Button>
      </a>
      <BookTableLink
        className="bg-[#ee7125] text-white shadow-lg shadow-[#ee7125]/20 hover:bg-[#ee7125]/90"
      />
    </div>
  )
}

export default ActionButtons
