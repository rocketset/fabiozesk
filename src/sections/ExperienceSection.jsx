import useScrollReveal from '../hooks/useScrollReveal'
import { Briefcase, Rocket, Code2, Zap, Brain, Star } from 'lucide-react'

const timeline = [
  {
    year: '2014',
    role: 'Início na Programação',
    company: 'Autodidata',
    desc: 'Primeiros passos no desenvolvimento web. Aprendizado de HTML, CSS, JavaScript e PHP de forma autodidata, com projetos pessoais e de amigos.',
    Icon: Code2,
    color: 'text-slate-400',
    bg: 'bg-slate-500/10',
    border: 'border-slate-500/20',
    side: 'left',
  },
  {
    year: '2016',
    role: 'Desenvolvedor Freelancer',
    company: 'Projetos Independentes',
    desc: 'Início na carreira freelance com desenvolvimento de sites institucionais e sistemas para pequenas empresas. Consolidação das habilidades em PHP, MySQL e JavaScript.',
    Icon: Briefcase,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/20',
    side: 'right',
  },
  {
    year: '2018',
    role: 'CEO & Fundador',
    company: 'Inicode',
    desc: 'Fundação da Inicode, empresa de programação especializada em sistemas web, aplicações customizadas e soluções digitais para negócios.',
    Icon: Rocket,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    side: 'left',
  },
  {
    year: '2020',
    role: 'Desenvolvedor de Produtos SaaS',
    company: 'Inicode',
    desc: 'Transição para desenvolvimento de produtos próprios com modelo SaaS. Foco em arquitetura escalável, autenticação, billing e experiência do usuário.',
    Icon: Zap,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    side: 'right',
  },
  {
    year: '2022',
    role: 'CEO — Leads PJ',
    company: 'Leads PJ · leadspj.com',
    desc: 'Lançamento do Leads PJ, plataforma SaaS de geração de leads empresariais com foco em dados CNPJ. Produto ativo com base de clientes recorrentes.',
    Icon: Star,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    side: 'left',
  },
  {
    year: '2023',
    role: 'Engenheiro de IA — Zesk',
    company: 'Zesk · zesk.com.br',
    desc: 'Desenvolvimento do Zesk, sistema de atendimento automatizado com IA via WhatsApp. Integração com LLMs, fluxos de atendimento inteligente e painel de gestão.',
    Icon: Zap,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    side: 'right',
  },
  {
    year: '2024+',
    role: 'Full Stack + Psicologia',
    company: 'FPB · Expansão Profissional',
    desc: 'Expansão das operações e início do curso de Psicologia. Integração entre tecnologia e comportamento humano para criar experiências digitais mais humanizadas.',
    Icon: Brain,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    side: 'left',
  },
]

export default function ExperienceSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section
      id="experiencia"
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, #050509, #070710, #050509)' }}
    >
      {/* BG deco */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-700/5 blur-3xl pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-20 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block px-3 py-1 text-xs font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
            // experiencia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Trajetória Profissional
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            De programador autodidata a fundador de produtos digitais ativos no mercado.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative timeline-line">
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} visible={visible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ item, index, visible }) {
  const { year, role, company, desc, Icon, color, bg, border, side } = item
  const isLeft = side === 'left'

  return (
    <div
      className={`relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 pb-12 last:pb-0 reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${0.05 * index}s` }}
    >
      {/* Left column — content or empty */}
      <div className={`${isLeft ? 'md:text-right' : 'md:contents'} hidden md:block`}>
        {isLeft ? (
          <TimelineCard item={item} color={color} bg={bg} border={border} Icon={Icon} align="right" />
        ) : (
          <div />
        )}
      </div>

      {/* Center dot */}
      <div className="hidden md:flex flex-col items-center">
        <div
          className={`w-10 h-10 rounded-full ${bg} border-2 ${border} flex items-center justify-center flex-shrink-0 shadow-lg relative z-10`}
        >
          <Icon size={16} className={color} />
        </div>
        <div className="w-px flex-1 bg-gradient-to-b from-white/10 to-transparent mt-2" />
      </div>

      {/* Right column — content or empty */}
      <div className={`${!isLeft ? '' : 'hidden md:block'}`}>
        {!isLeft ? (
          <TimelineCard item={item} color={color} bg={bg} border={border} Icon={Icon} align="left" />
        ) : (
          <div className="hidden md:block" />
        )}
      </div>

      {/* Mobile: always show full card */}
      <div className="md:hidden">
        <TimelineCard item={item} color={color} bg={bg} border={border} Icon={Icon} align="left" mobile />
      </div>
    </div>
  )
}

function TimelineCard({ item, color, bg, border, Icon, align, mobile }) {
  const { year, role, company, desc } = item
  return (
    <div
      className={`glass-card rounded-xl p-5 hover:shadow-lg transition-all duration-300 ${
        align === 'right' ? 'text-right' : 'text-left'
      }`}
    >
      <div className={`flex items-center gap-2 mb-2 ${align === 'right' ? 'justify-end' : 'justify-start'} ${mobile ? 'justify-start' : ''}`}>
        {mobile && (
          <div className={`w-7 h-7 rounded-lg ${bg} border ${border} flex items-center justify-center flex-shrink-0`}>
            <Icon size={13} className={color} />
          </div>
        )}
        <span className={`text-xs font-mono font-bold ${color} px-2 py-0.5 rounded ${bg} border ${border}`}>
          {year}
        </span>
      </div>
      <h3 className="text-white font-bold text-base mb-0.5">{role}</h3>
      <p className={`text-xs font-medium mb-3 ${color}`}>{company}</p>
      <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
    </div>
  )
}
