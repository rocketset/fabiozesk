import { useState, useEffect, useMemo } from 'react'
import { ArrowDown, Github, Linkedin, Mail, Zap } from 'lucide-react'

const ROLES = [
  'Desenvolvedor Full Stack',
  'Empreendedor Digital',
  'Especialista em SaaS',
  'Arquiteto de Sistemas',
  'Criador de Produtos',
]

function Particles() {
  const items = useMemo(
    () =>
      Array.from({ length: 45 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 2.5 + 0.8,
        dur: `${Math.random() * 18 + 12}s`,
        delay: `${-(Math.random() * 20)}s`,
        op: (Math.random() * 0.35 + 0.05).toFixed(2),
      })),
    [],
  )
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--dur': p.dur,
            '--delay': p.delay,
            '--op': p.op,
          }}
        />
      ))}
    </div>
  )
}

function TypingText() {
  const [roleIdx, setRoleIdx]   = useState(0)
  const [text, setText]         = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = ROLES[roleIdx]
    let timer
    if (!deleting && text.length < full.length) {
      timer = setTimeout(() => setText(full.slice(0, text.length + 1)), 75)
    } else if (!deleting && text.length === full.length) {
      timer = setTimeout(() => setDeleting(true), 2400)
    } else if (deleting && text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), 38)
    } else {
      setDeleting(false)
      setRoleIdx((i) => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timer)
  }, [text, deleting, roleIdx])

  return (
    <span className="text-slate-200 font-mono">
      {text}
      <span className="inline-block w-0.5 h-5 bg-indigo-400 ml-0.5 align-middle animate-pulse" />
    </span>
  )
}

export default function HeroSection() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050509]"
    >
      {/* Gradient orbs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-20 w-[520px] h-[520px] rounded-full bg-indigo-700/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-0 w-[380px] h-[380px] rounded-full bg-purple-700/12 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-10 right-1/3 w-[240px] h-[240px] rounded-full bg-blue-600/8 blur-2xl pointer-events-none"
      />

      {/* Grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Particles */}
      <Particles />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Available badge */}
        <div className="hero-anim-1 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-8">
          <Zap size={13} className="text-indigo-400" />
          Disponível para novos projetos
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        {/* Name */}
        <h1 className="hero-anim-2 text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-5">
          <span className="text-white">Luis </span>
          <span className="text-gradient">Fabio</span>
        </h1>

        {/* Typing role */}
        <div className="hero-anim-3 h-9 flex items-center justify-center mb-6 text-lg sm:text-xl">
          <TypingText />
        </div>

        {/* Subtitle */}
        <p className="hero-anim-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
          Transformando ideias em sistemas reais e escaláveis.{' '}
          <span className="text-slate-200 font-medium">Mais de uma década</span> construindo
          soluções digitais que geram resultado de verdade.
        </p>

        {/* CTA buttons */}
        <div className="hero-anim-5 flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => scrollTo('#projetos')}
            className="px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-500 hover:to-purple-500 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/50"
          >
            Ver Projetos
          </button>
          <button
            onClick={() => scrollTo('#contato')}
            className="px-8 py-4 text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-200 backdrop-blur-sm"
          >
            Entrar em Contato
          </button>
        </div>

        {/* Social icons */}
        <div className="hero-anim-5 flex items-center justify-center gap-3 mb-20">
          {[
            { href: 'https://github.com/fabiozesk', Icon: Github, label: 'GitHub', hover: 'hover:text-white hover:border-white/30' },
            { href: 'https://linkedin.com/in/fabiozesk', Icon: Linkedin, label: 'LinkedIn', hover: 'hover:text-[#0ea5e9] hover:border-[#0ea5e9]/40' },
            { href: 'mailto:fabiozesk@gmail.com', Icon: Mail, label: 'Email', hover: 'hover:text-indigo-300 hover:border-indigo-400/40' },
          ].map(({ href, Icon, label, hover }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              aria-label={label}
              className={`p-3 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:scale-110 transition-all duration-200 ${hover}`}
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        {/* Stats row */}
        <div className="hero-anim-6 grid grid-cols-3 gap-8 max-w-sm mx-auto border-t border-white/5 pt-8">
          {[
            { value: '10+', label: 'Anos' },
            { value: '50+', label: 'Projetos' },
            { value: '30+', label: 'Clientes' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-black text-white">{value}</div>
              <div className="text-xs text-slate-600 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#sobre')}
        aria-label="Scroll para baixo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 hover:text-slate-400 transition-colors animate-float"
      >
        <span className="text-[10px] font-mono tracking-widest">SCROLL</span>
        <ArrowDown size={14} />
      </button>
    </section>
  )
}
