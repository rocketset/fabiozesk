import useScrollReveal from '../hooks/useScrollReveal'
import { ExternalLink, Globe, Zap, BarChart2, MessageCircle, Building2 } from 'lucide-react'

const projects = [
  {
    id: 'leadspj',
    name: 'Leads PJ',
    category: 'SaaS Ativo',
    tagline: 'Sistema de Geração de Leads Empresariais',
    description:
      'Plataforma SaaS completa para geração e qualificação de leads CNPJ. Permite que empresas encontrem clientes B2B com filtros avançados, dados atualizados e exportação inteligente.',
    url: 'https://leadspj.com',
    Icon: BarChart2,
    gradient: 'from-indigo-600 to-blue-600',
    glow: 'shadow-indigo-500/20',
    tech: ['React', 'Node.js', 'MySQL', 'REST API', 'SaaS'],
    badge: { label: 'Online', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  },
  {
    id: 'zesk',
    name: 'Zesk',
    category: 'IA + Atendimento',
    tagline: 'Atendimento Inteligente com IA',
    description:
      'Sistema de atendimento automatizado via WhatsApp com inteligência artificial. Responde clientes 24/7, classifica atendimentos, e integra com CRM e notificações em tempo real.',
    url: 'https://zesk.com.br',
    Icon: MessageCircle,
    gradient: 'from-purple-600 to-pink-600',
    glow: 'shadow-purple-500/20',
    tech: ['Node.js', 'IA / LLM', 'WhatsApp API', 'React', 'MongoDB'],
    badge: { label: 'Online', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  },
  {
    id: 'hotelmanaira',
    name: 'Hotel Manaira',
    category: 'Site Institucional',
    tagline: 'Presença Digital para Hospitalidade',
    description:
      'Site institucional moderno para o Hotel Manaira, com foco em conversão de reservas, apresentação dos apartamentos e experiência de navegação fluida em dispositivos móveis.',
    url: 'https://hotelmanaira.com.br/',
    Icon: Globe,
    gradient: 'from-sky-600 to-teal-600',
    glow: 'shadow-sky-500/20',
    tech: ['React', 'Tailwind CSS', 'Vite', 'SEO', 'Responsivo'],
    badge: { label: 'Online', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  },
  {
    id: 'construtoralitoral',
    name: 'Construtora Litoral',
    category: 'Site Institucional',
    tagline: 'Identidade Digital para Construtora',
    description:
      'Desenvolvimento do site corporativo da Construtora Litoral, destacando empreendimentos, diferenciais e facilitando o contato de potenciais compradores com a equipe comercial.',
    url: 'https://www.construtoralitoral.com/',
    Icon: Building2,
    gradient: 'from-amber-600 to-orange-600',
    glow: 'shadow-amber-500/20',
    tech: ['React', 'Tailwind CSS', 'SEO Técnico', 'Performance'],
    badge: { label: 'Online', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  },
  {
    id: 'inicode',
    name: 'Inicode',
    category: 'Empresa Própria',
    tagline: 'Empresa de Desenvolvimento de Software',
    description:
      'Empresa de programação fundada e liderada por Luis Fabio. Oferece desenvolvimento web, sistemas sob demanda, automações e consultoria para negócios de pequeno e médio porte.',
    url: '#',
    Icon: Zap,
    gradient: 'from-violet-600 to-indigo-600',
    glow: 'shadow-violet-500/20',
    tech: ['Full Stack', 'Sistemas SaaS', 'Automação', 'Consultoria'],
    badge: { label: 'CEO & Fundador', color: 'text-violet-400 bg-violet-500/10 border-violet-500/20' },
  },
]

export default function ProjectsSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="projetos" className="relative py-28 bg-[#050509] overflow-hidden">
      {/* BG deco */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-700/6 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block px-3 py-1 text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
            // projetos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Projetos em Destaque
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Soluções reais construídas com tecnologia, estratégia e foco em resultado.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={0.05 * i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, delay, visible }) {
  const { name, category, tagline, description, url, Icon, gradient, glow, tech, badge } = project
  const isExternal = url.startsWith('http')

  return (
    <article
      className={`group flex flex-col rounded-2xl glass-card hover:shadow-xl ${glow} hover:scale-[1.02] transition-all duration-300 overflow-hidden reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {/* Card header with gradient */}
      <div className={`relative h-36 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        {/* Grid texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />
        <Icon size={44} className="text-white/80 relative z-10 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
        <span className={`absolute top-3 right-3 px-2 py-0.5 text-xs font-medium rounded-full border ${badge.color}`}>
          {badge.label}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="mb-1">
          <span className="text-xs font-mono text-slate-600">{category}</span>
        </div>
        <h3 className="text-white font-bold text-lg mb-1">{name}</h3>
        <p className="text-slate-300 text-sm font-medium mb-3">{tagline}</p>
        <p className="text-slate-500 text-xs leading-relaxed flex-1 mb-4">{description}</p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-xs font-mono text-slate-400 bg-white/5 border border-white/8 rounded-md"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Link */}
        {isExternal ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-medium text-white bg-white/6 border border-white/10 hover:bg-indigo-500/15 hover:border-indigo-500/40 hover:text-indigo-300 transition-all duration-200"
          >
            Ver Projeto <ExternalLink size={13} />
          </a>
        ) : (
          <span className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-medium text-slate-600 bg-white/3 border border-white/5 cursor-default">
            Empresa Própria
          </span>
        )}
      </div>
    </article>
  )
}
