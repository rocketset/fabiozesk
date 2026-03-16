import { useEffect, useRef, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const skillCategories = [
  {
    label: 'Frontend',
    color: 'text-indigo-400',
    border: 'border-indigo-500/20',
    barColor: 'bg-gradient-to-r from-indigo-500 to-indigo-400',
    skills: [
      { name: 'JavaScript / TypeScript', level: 90 },
      { name: 'React.js',               level: 88 },
      { name: 'HTML + CSS',             level: 92 },
      { name: 'Tailwind CSS',           level: 85 },
      { name: 'Next.js',               level: 72 },
    ],
  },
  {
    label: 'Backend',
    color: 'text-purple-400',
    border: 'border-purple-500/20',
    barColor: 'bg-gradient-to-r from-purple-500 to-purple-400',
    skills: [
      { name: 'Node.js',    level: 87 },
      { name: 'PHP',        level: 80 },
      { name: 'Express.js', level: 84 },
      { name: 'REST APIs',  level: 90 },
      { name: 'Python',     level: 60 },
    ],
  },
  {
    label: 'Banco de Dados',
    color: 'text-sky-400',
    border: 'border-sky-500/20',
    barColor: 'bg-gradient-to-r from-sky-500 to-sky-400',
    skills: [
      { name: 'MySQL',      level: 85 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MongoDB',    level: 72 },
      { name: 'Redis',      level: 60 },
    ],
  },
  {
    label: 'DevOps & Tools',
    color: 'text-emerald-400',
    border: 'border-emerald-500/20',
    barColor: 'bg-gradient-to-r from-emerald-500 to-emerald-400',
    skills: [
      { name: 'Git / GitHub', level: 88 },
      { name: 'Linux',        level: 75 },
      { name: 'Docker',       level: 65 },
      { name: 'Vite',         level: 85 },
      { name: 'AWS / Cloud',  level: 60 },
    ],
  },
]

const softSkills = [
  'Resolução de Problemas',
  'Liderança Técnica',
  'Visão de Negócios',
  'Comunicação Clara',
  'Gestão de Projetos',
  'Aprendizado Rápido',
  'Pensamento Sistêmico',
  'Empreendedorismo',
  'IA & Automação',
  'SaaS Architecture',
  'WhatsApp API',
  'UX / Usabilidade',
]

function SkillBar({ name, level, barColor, visible, delay }) {
  const barRef = useRef(null)

  useEffect(() => {
    if (!visible || !barRef.current) return
    const timer = setTimeout(() => {
      if (barRef.current) {
        barRef.current.style.width = `${level}%`
      }
    }, delay * 1000 + 100)
    return () => clearTimeout(timer)
  }, [visible, level, delay])

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="text-xs text-slate-600 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className={`h-full rounded-full progress-bar ${barColor}`}
          style={{ '--target-width': `${level}%` }}
        />
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section
      id="habilidades"
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, #050509, #070710, #050509)' }}
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-purple-700/6 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block px-3 py-1 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
            // habilidades
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Stack Técnica
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Ferramentas e tecnologias utilizadas no dia a dia para construir produtos reais.
          </p>
        </div>

        {/* Skill bar grids */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.label}
              className={`p-6 rounded-2xl glass-card reveal ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.08 * ci}s` }}
            >
              <h3 className={`text-sm font-bold font-mono ${cat.color} mb-5 pb-3 border-b ${cat.border}`}>
                {cat.label}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    barColor={cat.barColor}
                    visible={visible}
                    delay={ci * 0.1 + si * 0.06}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills / extra tags */}
        <div
          className={`p-6 rounded-2xl glass-card reveal ${visible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.36s' }}
        >
          <h3 className="text-sm font-bold font-mono text-slate-400 mb-5 pb-3 border-b border-white/5">
            Competências & Diferenciais
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {softSkills.map((s, i) => (
              <span
                key={s}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-white/4 border border-white/8 rounded-lg hover:border-indigo-500/40 hover:text-indigo-300 hover:bg-indigo-500/8 transition-all duration-200 cursor-default"
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
