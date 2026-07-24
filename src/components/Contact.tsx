import { FormEvent, useState } from 'react'
import { profile } from '../data/content'
import { googleForm, isGoogleFormConfigured } from '../data/googleForm'
import { useReveal } from '../hooks/useReveal'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const initial = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const ref = useReveal<HTMLElement>()
  const [values, setValues] = useState(initial)
  const [status, setStatus] = useState<Status>('idle')
  const configured = isGoogleFormConfigured()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!configured) {
      setStatus('error')
      return
    }

    setStatus('sending')

    const body = new FormData()
    body.append(googleForm.entries.name, values.name.trim())
    body.append(googleForm.entries.email, values.email.trim())
    body.append(googleForm.entries.subject, values.subject.trim())
    body.append(googleForm.entries.message, values.message.trim())

    try {
      await fetch(googleForm.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body,
      })
      setStatus('sent')
      setValues(initial)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="reveal bg-ink px-5 py-20 text-mist sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-semibold tracking-[0.2em] text-sea-bright uppercase">
          Contact
        </p>
    <h2 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
  Open to Laravel Backend & Full Stack Opportunities
</h2>
     <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist/70">
  I'm open to Laravel Backend and Full Stack opportunities. Whether you have a
  job opportunity, freelance project, or collaboration idea, feel free to get
  in touch. I'd be happy to connect.
</p>

        <div className="mt-12 grid gap-12 border-t border-mist/15 pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <a href={`mailto:${profile.email}`} className="group block">
              <p className="font-display text-xs tracking-[0.16em] text-mist/50 uppercase">
                Email
              </p>
              <p className="font-display mt-2 text-lg text-mist link-draw group-hover:text-sea-bright">
                {profile.email}
              </p>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="group block"
            >
              <p className="font-display text-xs tracking-[0.16em] text-mist/50 uppercase">
                Phone
              </p>
              <p className="font-display mt-2 text-lg text-mist link-draw group-hover:text-sea-bright">
                {profile.phone}
              </p>
            </a>
            
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <p className="font-display text-xs tracking-[0.16em] text-mist/50 uppercase">
                GitHub
              </p>
              <p className="font-display mt-2 text-lg text-mist link-draw group-hover:text-sea-bright">
                {profile.github.replace('https://github.com/', '')}
              </p>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <p className="font-display text-xs tracking-[0.16em] text-mist/50 uppercase">
                LinkedIn
              </p>
              <p className="font-display mt-2 text-lg text-mist link-draw group-hover:text-sea-bright">
                {profile.linkedin.replace('https://www.linkedin.com/in/', '')}
              </p>
            </a>
            <p className="font-display text-xs tracking-[0.16em] text-mist/50 uppercase">
  Location
</p>

<p className="font-display mt-2 text-lg text-mist">
  {profile.location}
</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-sea-bright uppercase">
             Get In Touch
            </h3>

            {status === 'sent' ? (
              <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/85">
                Thank you for reaching out! I've received your message and will get back to you as soon as possible.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-display text-xs tracking-[0.14em] text-mist/55 uppercase">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                      className="mt-2 w-full border border-mist/25 bg-transparent px-3 py-3 text-base text-mist outline-none transition placeholder:text-mist/35 focus:border-sea-bright"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block">
                    <span className="font-display text-xs tracking-[0.14em] text-mist/55 uppercase">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, email: e.target.value }))
                      }
                      className="mt-2 w-full border border-mist/25 bg-transparent px-3 py-3 text-base text-mist outline-none transition placeholder:text-mist/35 focus:border-sea-bright"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-display text-xs tracking-[0.14em] text-mist/55 uppercase">
                    Subject
                  </span>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={values.subject}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, subject: e.target.value }))
                    }
                    className="mt-2 w-full border border-mist/25 bg-transparent px-3 py-3 text-base text-mist outline-none transition placeholder:text-mist/35 focus:border-sea-bright"
                    placeholder="Job Opportunity / Freelance Project / Collaboration"
                  />
                </label>

                <label className="block">
                  <span className="font-display text-xs tracking-[0.14em] text-mist/55 uppercase">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                    className="mt-2 w-full resize-y border border-mist/25 bg-transparent px-3 py-3 text-base text-mist outline-none transition placeholder:text-mist/35 focus:border-sea-bright"
                    placeholder="Tell me about your project, job opportunity, or how I can help..."
                  />
                </label>

                {status === 'error' && (
                  <p className="text-sm text-brass" role="alert">
                    {configured
                      ? 'Something went wrong. Please email me directly or try again.'
                      : 'Contact form is not connected yet. Create the Google Form (see src/data/googleForm.ts) or email me directly.'}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="font-display inline-flex items-center bg-sea px-6 py-3 text-sm font-semibold tracking-wide text-mist transition hover:bg-sea-bright disabled:cursor-wait disabled:opacity-70"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
