import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { useStore, useTitle } from '../lib/store'

/** EmailJS identifiers are public by design; field names match the existing template. */
const EMAILJS = { service: 'achraf_gasbi', template: 'template_evu2wpy', publicKey: '_Iv6kFj6Qr4fyFzwu' }

export function Contact() {
  const { t } = useStore()
  const c = t.contact
  useTitle(c.title)
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'ko'>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    try {
      await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form, { publicKey: EMAILJS.publicKey })
      form.reset()
      setState('ok')
    } catch {
      setState('ko')
    }
  }
  const field = (name: string, label: string, type: string, auto: string) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}</label>
      <input id={name} name={name} type={type} autoComplete={auto} required className="field" />
    </div>
  )
  return (
    <div className="wrap max-w-2xl pt-10">
      <h1 className="text-4xl sm:text-5xl">{c.title}</h1>
      <p className="mt-3 text-lg">{c.text}</p>
      <form onSubmit={submit} className="mt-8 grid gap-5">
        {field('user_name', c.name, 'text', 'name')}
        {field('user_email', c.email, 'email', 'email')}
        {field('from_name', c.phone, 'tel', 'tel')}
        <div>
          <label htmlFor="message" className="mb-1.5 block font-semibold">{c.message}</label>
          <textarea id="message" name="message" required rows={5} className="field py-2.5" />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={state === 'sending'} className="btn">{state === 'sending' ? c.sending : c.send}</button>
          <p role="status" className={state === 'ko' ? 'text-coral-dark' : ''}>{state === 'ok' ? c.ok : state === 'ko' ? c.ko : ''}</p>
        </div>
      </form>
    </div>
  )
}
