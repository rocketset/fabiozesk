import { useState } from 'react'
import emailjs from '@emailjs/browser'
import useScrollReveal from '../hooks/useScrollReveal'
import {
  Mail,
  MessageCircle,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Github,
  Instagram,
  Phone,
} from 'lucide-react'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const contactInfo = [
  {
    Icon: Mail,
    label: 'E-mail',
    value: 'fabiozesk@gmail.com',
    href: 'mailto:fabiozesk@gmail.com',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/8',
    border: 'border-indigo-500/20',
  },
  {
    Icon: Phone,
    label: 'Telefone / WhatsApp',
    value: '(83) 99173-6111',
    href: 'https://wa.me/5583991736111?text=Olá%20Luis%20Fabio,%20vim%20pelo%20seu%20portfólio!',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/8',
    border: 'border-emerald-500/20',
  },
  {
    Icon: Instagram,
    label: 'Instagram',
    value: '@fabiozesk',
    href: 'https://instagram.com/fabiozesk',
    color: 'text-pink-400',
    bg: 'bg-pink-500/8',
    border: 'border-pink-500/20',
  },
  {
    Icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/fabiozesk',
    href: 'https://linkedin.com/in/fabiozesk',
    color: 'text-sky-400',
    bg: 'bg-sky-500/8',
    border: 'border-sky-500/20',
  },
  {
    Icon: Github,
    label: 'GitHub',
    value: 'github.com/fabiozesk',
    href: 'https://github.com/fabiozesk',
    color: 'text-slate-400',
    bg: 'bg-slate-500/8',
    border: 'border-slate-500/20',
  },
  {
    Icon: MapPin,
    label: 'Localização',
    value: 'João Pessoa/PB — Brasil',
    href: null,
    color: 'text-rose-400',
    bg: 'bg-rose-500/8',
    border: 'border-rose-500/20',
  },
]

const INITIAL = { name: '', email: '', subject: '', message: '' }

export default function ContactSection() {
  const [ref, visible] = useScrollReveal()
  const [form, setForm]       = useState(INITIAL)
  const [status, setStatus]   = useState('idle') // idle | sending | success | error
  const [errors, setErrors]   = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Nome é obrigatório'
    if (!form.email.trim())   e.email   = 'E-mail é obrigatório'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'E-mail inválido'
    if (!form.message.trim()) e.message = 'Mensagem é obrigatória'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setStatus('sending')

    // If EmailJS keys are configured, send via EmailJS
    if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
        && !EMAILJS_SERVICE_ID.includes('xxxxxxx')) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name:  form.name,
            from_email: form.email,
            subject:    form.subject || `Contato via portfólio — ${form.name}`,
            message:    form.message,
            to_email:   'fabiozesk@gmail.com',
          },
          EMAILJS_PUBLIC_KEY,
        )
        setStatus('success')
        setForm(INITIAL)
      } catch {
        setStatus('error')
      }
    } else {
      // Fallback: open email client
      const subject = encodeURIComponent(form.subject || `Contato via portfólio — ${form.name}`)
      const body    = encodeURIComponent(
        `Nome: ${form.name}\nE-mail: ${form.email}\n\n${form.message}`,
      )
      window.location.href = `mailto:fabiozesk@gmail.com?subject=${subject}&body=${body}`
      setTimeout(() => { setStatus('success'); setForm(INITIAL) }, 800)
    }
  }

  return (
    <section id="contato" className="relative py-28 bg-[#050509] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-700/6 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-purple-700/5 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block px-3 py-1 text-xs font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
            // contato
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Vamos Conversar
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Tem um projeto em mente? Precisa de um sistema, SaaS ou automação? Entre em contato —
            respondo rápido.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Contact info */}
          <div
            className={`lg:col-span-2 space-y-3 reveal ${visible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.1s' }}
          >
            {contactInfo.map(({ Icon, label, value, href, color, bg, border }) => (
              <div key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('mailto') || href.startsWith('https://wa') || href.startsWith('https://linked') || href.startsWith('https://github') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-xl glass-card hover:shadow-lg group transition-all duration-200`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${bg} border ${border} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={17} className={color} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-0.5">{label}</div>
                      <div className={`text-sm font-medium ${color}`}>{value}</div>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl glass-card">
                    <div className={`w-10 h-10 rounded-lg ${bg} border ${border} flex items-center justify-center flex-shrink-0`}>
                      <Icon size={17} className={color} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-0.5">{label}</div>
                      <div className="text-sm font-medium text-slate-300">{value}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Form */}
          <div
            className={`lg:col-span-3 p-7 rounded-2xl glass-card reveal ${visible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.18s' }}
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 size={48} className="text-emerald-400 mb-4" />
                <h3 className="text-white font-bold text-xl mb-2">Mensagem enviada!</h3>
                <p className="text-slate-400 text-sm mb-6">
                  Sua mensagem foi enviada com sucesso. Responderei em breve, obrigado pelo contato!
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField
                    label="Nome"
                    name="name"
                    type="text"
                    placeholder="Luis Fabio"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <FormField
                    label="E-mail"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </div>
                <FormField
                  label="Assunto"
                  name="subject"
                  type="text"
                  placeholder="Projeto, orçamento, parceria..."
                  value={form.subject}
                  onChange={handleChange}
                  error={errors.subject}
                />
                <FormField
                  label="Mensagem"
                  name="message"
                  type="textarea"
                  placeholder="Descreva seu projeto ou necessidade..."
                  value={form.message}
                  onChange={handleChange}
                  error={errors.message}
                  rows={5}
                />

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-lg px-4 py-3">
                    <AlertCircle size={15} />
                    Ocorreu um erro. Por favor, tente novamente.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-500 hover:to-purple-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-indigo-500/25 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Enviar Mensagem
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function FormField({ label, name, type, placeholder, value, onChange, error, rows }) {
  const base = 'w-full rounded-xl px-4 py-3 text-sm form-input'
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-medium text-slate-400 mb-1.5">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows={rows || 4}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={base}
          autoComplete={name === 'email' ? 'email' : name === 'name' ? 'name' : 'off'}
        />
      )}
      {error && (
        <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  )
}
