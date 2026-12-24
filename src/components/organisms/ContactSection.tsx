import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { Button } from '../atoms/Button'
import { Container } from '../atoms/Container'
import { SectionHeading } from '../molecules/SectionHeading'
import { TextField } from '../molecules/TextField'

/** Copy-only draft form. Nothing is sent or stored until a real backend exists. */
export function ContactSection() {
  const [status, setStatus] = useState('')
  const [fallbackDraft, setFallbackDraft] = useState<string | null>(null)
  const fallbackRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (fallbackDraft === null) return
    fallbackRef.current?.focus()
    fallbackRef.current?.select()
  }, [fallbackDraft])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const draft = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      '',
      data.get('message'),
    ].join('\n')

    try {
      await navigator.clipboard.writeText(draft)
      setFallbackDraft(null)
      setStatus('Message copied. Nothing was sent.')
    } catch {
      setFallbackDraft(draft)
      setStatus(
        'Clipboard access is unavailable. You can copy the selected text manually.'
      )
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <Container className="grid gap-5 border-t border-line pt-8 pb-12 md:grid-cols-5 md:items-start md:pb-16 lg:pb-20">
        <div className="grid gap-3 md:col-span-2">
          <SectionHeading
            id="contact-title"
            tag="Contact"
            title="Let’s talk."
          />
          <p className="max-w-sm text-muted">
            Have a project in mind, or a process you’d like to make easier? Tell
            me a bit about it.
          </p>
        </div>
        <form
          className="grid min-w-0 gap-3 rounded-2xl border border-line bg-surface p-4 md:col-span-3 md:p-6"
          aria-describedby="form-note"
          onSubmit={handleSubmit}
        >
          <p className="text-sm text-muted">All fields are required.</p>
          <div className="grid gap-3 md:grid-cols-2">
            <TextField
              label="Your name"
              name="name"
              autoComplete="name"
              maxLength={100}
            />
            <TextField
              label="Your email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={200}
            />
          </div>
          <TextField
            label="What are you working on?"
            name="message"
            maxLength={3000}
            multiline
          />
          <p className="text-sm text-muted" id="form-note">
            Preview only. This form doesn’t send or store messages.
          </p>
          <div>
            <Button variant="secondary">Copy message</Button>
          </div>
          <p className="text-sm text-muted" role="status">
            {status}
          </p>
          {fallbackDraft !== null && (
            <textarea
              ref={fallbackRef}
              className="w-full resize-y rounded-lg border border-line-strong bg-page px-3 py-2"
              readOnly
              value={fallbackDraft}
              aria-label="Message ready to copy"
            />
          )}
        </form>
      </Container>
    </section>
  )
}
