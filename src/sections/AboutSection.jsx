import useScrollReveal from '../hooks/useScrollReveal'
import { Code2, Rocket, Brain, Calendar, Users, Layers, Target } from 'lucide-react'

const highlights = [
  {
    Icon: Code2,
    title: 'Desenvolvedor Full Stack',
    desc: 'Especialista em aplicações web modernas, APIs robustas e sistemas escaláveis com foco em performance e qualidade.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/8',
    border: 'border-indigo-500/20',
    glow: 'hover:shadow-indigo-500/10',
  },
  {
    Icon: Rocket,
    title: 'Empreendedor Digital',
    desc: 'Fundou e liderou empresas de tecnologia com produtos SaaS ativos no mercado, gerando impacto real para clientes reais.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/8',
    border: 'border-purple-500/20',
    glow: 'hover:shadow-purple-500/10',
  },
  {
    Icon: Brain,
    title: 'Visão Humanizada',
    desc: 'Cursando Psicologia para integrar ciência do comportamento e tecnologia, criando experiências digitais mais intuitivas e eficientes.',
    color: 'text-sky-400',
    bg: 'bg-sky-500/8',
    border: 'border-sky-500/20',
    glow: 'hover:shadow-sky-500/10',
  },
]

const stats = [
  { Icon: Calendar, value: '2014', label: 'Início na Programação', color: 'text-indigo-400' },
  { Icon: Layers,   value: '2+',   label: 'Empresas Fundadas',     color: 'text-purple-400' },
  { Icon: Users,    value: '30+',  label: 'Clientes Atendidos',    color: 'text-sky-400'    },
  { Icon: Target,   value: '50+',  label: 'Projetos Entregues',    color: 'text-emerald-400'},
]

const tags = ['Autodidata', 'Full Stack', 'SaaS Builder', 'Empreendedor', 'Líder Técnico', 'UX-Focused', 'Estrategista']

export default function AboutSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="sobre" className="relative py-28 bg-[#050509] overflow-hidden">
      {/* BG decoration */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-700/6 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block px-3 py-1 text-xs font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
            // sobre_mim
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Quem sou eu
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Uma jornada de mais de uma década construindo soluções digitais que fazem diferença.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left — Bio */}
          <div className={`reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div className="space-y-5 mb-8">
              <p className="text-slate-300 text-lg leading-relaxed">
                Programador desde{' '}
                <span className="text-white font-semibold">2014</span>, Luis Fabio atua no
                desenvolvimento de sistemas web, plataformas SaaS e soluções digitais para
                empresas de diferentes segmentos.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Com{' '}
                <span className="text-slate-200 font-medium">perfil empreendedor</span>, fundou e
                liderou projetos tecnológicos que atendem clientes reais e geram impacto no
                mercado. A <span className="text-indigo-300">Inicode</span>, sua empresa de
                programação, e o{' '}
                <span className="text-indigo-300">Leads PJ</span>, seu sistema SaaS de geração de
                leads, são exemplos concretos dessa trajetória.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Atualmente cursa{' '}
                <span className="text-slate-200 font-medium">Psicologia</span>, ampliando a
                compreensão sobre comportamento humano para criar experiências digitais mais
                eficientes. Essa integração entre{' '}
                <span className="text-indigo-300">tecnologia, negócios e psicologia</span> é o
                diferencial que orienta cada projeto.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium text-slate-400 bg-white/4 border border-white/8 rounded-full hover:border-indigo-500/40 hover:text-indigo-300 cursor-default transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map(({ Icon, value, label, color }, i) => (
                <div
                  key={label}
                  className={`p-4 rounded-xl glass-card hover:shadow-lg transition-all duration-300 reveal ${visible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${0.2 + i * 0.08}s` }}
                >
                  <Icon size={16} className={`${color} mb-2`} />
                  <div className={`text-xl font-black ${color}`}>{value}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Cards + code snippet */}
          <div className="space-y-4">
            {highlights.map(({ Icon, title, desc, color, bg, border, glow }, i) => (
              <div
                key={title}
                className={`p-5 rounded-xl glass-card hover:shadow-xl ${glow} transition-all duration-300 reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${0.15 + i * 0.12}s` }}
              >
                <div className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${bg} border ${border} mb-3`}>
                  <Icon size={18} className={color} />
                </div>
                <h3 className="text-white font-semibold mb-1">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}

            {/* Code snippet decoration */}
            <div
              className={`rounded-xl bg-[#0a0a14] border border-white/5 overflow-hidden reveal ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: '0.5s' }}
            >
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="text-xs text-slate-600 ml-2 font-mono">profile.js</span>
              </div>
              <div className="p-4 font-mono text-xs leading-6 select-none">
                <div>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-indigo-300">developer</span>{' '}
                  <span className="text-slate-500">=</span>{' '}
                  <span className="text-slate-500">{'{'}</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">name</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-300">"Luis Fabio"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">since</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-amber-300">2014</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">role</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-300">"Full Stack + CEO"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">passion</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-300">"Solving real problems"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">studying</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-300">"Psicologia @ FPB"</span>
                </div>
                <div>
                  <span className="text-slate-500">{'}'}</span>
                  <span className="text-slate-600">;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
