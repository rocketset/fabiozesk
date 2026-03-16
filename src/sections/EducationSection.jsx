import useScrollReveal from '../hooks/useScrollReveal'
import { GraduationCap, CheckCircle2, Clock, BookOpen } from 'lucide-react'

const education = [
  {
    degree: 'Ensino Médio',
    course: 'Formação Geral',
    institution: 'Escola Estadual',
    period: 'Completo',
    Icon: GraduationCap,
    status: 'complete',
    statusLabel: 'Concluído',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/8',
    border: 'border-emerald-500/20',
  },
  {
    degree: 'Técnico',
    course: 'Programação e Webdesign',
    institution: 'Prepara Cursos',
    period: 'Completo',
    Icon: BookOpen,
    status: 'complete',
    statusLabel: 'Concluído',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/8',
    border: 'border-indigo-500/20',
  },
  {
    degree: 'Graduação',
    course: 'Ciência da Computação',
    institution: 'UNIPÊ',
    period: 'Incompleto',
    Icon: GraduationCap,
    status: 'incomplete',
    statusLabel: 'Incompleto',
    color: 'text-slate-400',
    bg: 'bg-slate-500/8',
    border: 'border-slate-500/20',
  },
  {
    degree: 'Graduação',
    course: 'Psicologia',
    institution: 'FPB — Faculdade Paraibana',
    period: 'Cursando',
    Icon: GraduationCap,
    status: 'ongoing',
    statusLabel: 'Cursando',
    color: 'text-purple-400',
    bg: 'bg-purple-500/8',
    border: 'border-purple-500/20',
  },
]

const statusConfig = {
  complete:   { Icon: CheckCircle2, className: 'text-emerald-400' },
  incomplete: { Icon: CheckCircle2, className: 'text-slate-600' },
  ongoing:    { Icon: Clock,        className: 'text-purple-400 animate-pulse-slow' },
}

export default function EducationSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section id="formacao" className="relative py-28 bg-[#050509] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-purple-700/5 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block px-3 py-1 text-xs font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
            // formacao
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Formação Acadêmica
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Aprendizado contínuo — técnico, científico e humano.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {education.map((edu, i) => {
            const { Icon: StatusIcon, className: statusClass } = statusConfig[edu.status]
            return (
              <div
                key={edu.course}
                className={`group p-6 rounded-2xl glass-card hover:shadow-xl transition-all duration-300 hover:scale-[1.02] reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${0.08 * i}s` }}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${edu.bg} border ${edu.border} mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <edu.Icon size={20} className={edu.color} />
                </div>

                {/* Degree badge */}
                <span
                  className={`inline-block text-xs font-mono font-medium px-2 py-0.5 rounded-md ${edu.bg} border ${edu.border} ${edu.color} mb-3`}
                >
                  {edu.degree}
                </span>

                {/* Course */}
                <h3 className="text-white font-bold text-base mb-1 leading-snug">{edu.course}</h3>
                <p className="text-slate-500 text-sm mb-4">{edu.institution}</p>

                {/* Status */}
                <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                  <StatusIcon size={13} className={statusClass} />
                  <span
                    className={`text-xs font-medium ${
                      edu.status === 'complete'
                        ? 'text-emerald-400'
                        : edu.status === 'ongoing'
                        ? 'text-purple-400'
                        : 'text-slate-600'
                    }`}
                  >
                    {edu.statusLabel}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Note about self-learning */}
        <div
          className={`mt-10 p-5 rounded-xl bg-indigo-500/5 border border-indigo-500/15 flex flex-col sm:flex-row items-start sm:items-center gap-4 reveal ${visible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.35s' }}
        >
          <div className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center flex-shrink-0">
            <BookOpen size={16} className="text-indigo-400" />
          </div>
          <div>
            <p className="text-slate-300 text-sm font-medium mb-0.5">Aprendizado Contínuo</p>
            <p className="text-slate-500 text-xs leading-relaxed">
              Além da formação formal, aprendizado constante em plataformas como Udemy, YouTube, documentações
              oficiais e comunidades de desenvolvimento. A prática diária é o maior professor.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
