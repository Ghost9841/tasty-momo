'use client'

import { useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ease, stagger, viewportOnce } from '@/lib/motion'

const topics = ['General question', 'Table booking', 'Events & catering', 'Feedback']

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#121b2b] outline-none transition placeholder:text-slate-400 focus:border-[#121b2b] focus:ring-2 focus:ring-[#121b2b]/10'
const label = 'mb-2 block text-xs font-medium text-[#121b2b]'

const fieldIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      // TODO: this does NOT send anything yet. Replace the delay below with a real call, e.g.
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(Object.fromEntries(new FormData(form))),
      // })
      await new Promise((r) => setTimeout(r, 900))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === 'sent' ? (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="flex min-h-[26rem] flex-col items-center justify-center text-center"
        >
          <CheckCircle2 size={44} className="text-[#ee7125]" aria-hidden />
          <h3 className="mt-5 text-xl font-semibold text-[#121b2b]">Message sent</h3>
          <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
            Thanks for getting in touch. We&rsquo;ll get back to you soon.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-6"
            onClick={() => setStatus('idle')}
          >
            Send another message
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="grid gap-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <motion.div variants={fieldIn}>
              <label htmlFor="name" className={label}>Your name</label>
              <input id="name" name="name" required autoComplete="name" placeholder="Jane Doe" className={field} />
            </motion.div>
            <motion.div variants={fieldIn}>
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
            </motion.div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <motion.div variants={fieldIn}>
              <label htmlFor="phone" className={label}>Phone <span className="text-slate-400">(optional)</span></label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+44 ..." className={field} />
            </motion.div>
            <motion.div variants={fieldIn}>
              <label htmlFor="topic" className={label}>What is it about?</label>
              <select id="topic" name="topic" defaultValue={topics[0]} className={field}>
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </motion.div>
          </div>

          <motion.div variants={fieldIn}>
            <label htmlFor="message" className={label}>Message</label>
            <textarea id="message" name="message" required rows={5} placeholder="How can we help?" className={`${field} resize-none`} />
          </motion.div>

          <motion.div variants={fieldIn} className="flex flex-wrap items-center gap-4">
            <Button
              type="submit"
              disabled={status === 'sending'}
              className="gap-2 rounded-bl-none rounded-tr-none bg-[#ee7125] p-6 text-white shadow-lg shadow-[#ee7125]/20 hover:bg-[#d9631d]"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <Send size={16} aria-hidden />
            </Button>
            <p role="status" className="text-sm text-red-600">
              {status === 'error' && 'Something went wrong. Please try again.'}
            </p>
          </motion.div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}