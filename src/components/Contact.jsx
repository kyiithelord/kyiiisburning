import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const sending = useRef(false)

  async function sendEmail(event) {
    event.preventDefault()
    if (sending.current) return

    const form = event.currentTarget
    if (!serviceId || !templateId || !publicKey) {
      setStatus('unavailable')
      return
    }

    sending.current = true
    setStatus('sending')

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="shell contact-layout">
        <div className="contact-copy">
          <h2 id="contact-title"><span className="section-number section-number--block" aria-hidden="true">06</span>Let’s talk<span>.</span></h2>
          <p>Tell me what you’re building and where you could use a hand.</p>
          <div className="social-links">
            <a href="https://github.com/kyiithelord" target="_blank" rel="noopener noreferrer">GitHub <span className="arrow" aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/thetzkyii" target="_blank" rel="noopener noreferrer">LinkedIn <span className="arrow" aria-hidden="true">↗</span></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={sendEmail}>
          <div className="contact-fields">
            <label htmlFor="from_name">
              Your name
              <input id="from_name" name="from_name" autoComplete="name" placeholder="Jane Doe" required readOnly={status === 'sending'} />
            </label>
            <label htmlFor="from_email">
              Email address
              <input type="email" id="from_email" name="from_email" autoComplete="email" placeholder="jane@example.com" required readOnly={status === 'sending'} />
            </label>
          </div>
          <label htmlFor="message">
            Project details
            <textarea id="message" name="message" rows="5" placeholder="What would you like to build?" required minLength={10} readOnly={status === 'sending'} />
          </label>
          <button type="submit" className="button button--primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
            <span className="arrow" aria-hidden="true">↗</span>
          </button>
          <div className="form-status" role="status">
            {status === 'sending' && <p className="sr-only">Sending your message…</p>}
            {status === 'sent' && <p>Message sent. Thanks for reaching out!</p>}
            {status === 'error' && <p>Couldn’t send your message. Please try again or reach out on LinkedIn.</p>}
            {status === 'unavailable' && <p>The form is currently unavailable. You can reach me on LinkedIn.</p>}
          </div>
        </form>
      </div>
      <div className="shell">
        <a className="contact-email" href="mailto:thetzinkyaw9727@gmail.com">thetzinkyaw9727@gmail.com</a>
      </div>
    </section>
  )
}
