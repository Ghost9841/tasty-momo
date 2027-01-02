import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { bookingMessage, whatsappLink } from '@/lib/site'

/* A real link (not a button inside a link) that opens WhatsApp with a pre-filled message.
   Pass the same classes you used on the old <Button>. */
export default function BookTableLink({
  className,
  children = 'Book a table',
  message = bookingMessage,
}: {
  className?: string
  children?: React.ReactNode
  message?: string
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants(), className)}
    >
      {children}
    </a>
  )
}