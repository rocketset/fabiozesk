import { useEffect } from 'react'
import { X, Printer, Mail, Phone, Linkedin, MapPin, Github, Globe } from 'lucide-react'

export default function PrintResume({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handlePrint = () => window.print()

  return (
    <>
      {/* Screen overlay — hidden on print */}
      <div className="print:hidden fixed inset-0 z-[200] bg-gray-300/95 overflow-y-auto">
        {/* Toolbar */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-5 py-3 flex items-center justify-between shadow-sm">
          <span className="text-sm text-gray-500 font-medium">Pré-visualização do Currículo</span>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-500 active:scale-95 transition-all"
            >
              <Printer size={14} /> Imprimir / Salvar PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
              aria-label="Fechar"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* A4 preview */}
        <div className="flex justify-center py-10 px-4">
          <ResumeContent />
        </div>
      </div>

      {/* Print-only version — only rendered when printing */}
      <div className="hidden print:block">
        <ResumeContent />
      </div>
    </>
  )
}

/* ─── Palette ──────────────────────────────────────────── */
const accent   = '#4338ca' // indigo-700
const accentLt = '#e0e7ff' // indigo-100
const text     = '#111827' // gray-900
const textMid  = '#374151' // gray-700
const textSoft = '#6b7280' // gray-500
const border   = '#e5e7eb' // gray-200
const bgSection = '#f9fafb' // gray-50

/* ─── Resume content ───────────────────────────────────── */
function ResumeContent() {
  return (
    <div
      id="resume-page"
      style={{
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        background: '#ffffff',
        color: text,
        width: '794px',
        minHeight: '1123px',
        boxShadow: '0 4px 40px rgba(0,0,0,0.18)',
        fontSize: '13px',
        lineHeight: '1.55',
        padding: '56px 52px',
        boxSizing: 'border-box',
      }}
    >
      {/* ── HEADER ─────────────────────────────────────── */}
      <header style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 900, color: text, letterSpacing: '-0.5px', margin: 0, lineHeight: 1.1 }}>
              Luis Fabio
            </h1>
            <p style={{ fontSize: '14px', fontWeight: 600, color: accent, marginTop: '5px', marginBottom: 0 }}>
              Programador Full Stack &amp; Empreendedor Digital
            </p>
          </div>

          {/* Contact chips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', alignItems: 'flex-end', flexShrink: 0 }}>
            {[
              { icon: '✉', text: 'fabiozesk@gmail.com' },
              { icon: '📱', text: '(83) 99173-6111' },
              { icon: '📸', text: '@fabiozesk' },
              { icon: '🔗', text: 'linkedin.com/in/fabiozesk' },
              { icon: '📍', text: 'João Pessoa, PB — Brasil' },
              { icon: '🌐', text: 'leadspj.com' },
            ].map(({ icon, text: t }) => (
              <span key={t} style={{ fontSize: '11.5px', color: textSoft, display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span>{icon}</span> {t}
              </span>
            ))}
          </div>
        </div>

        {/* Accent bar */}
        <div style={{ height: '3px', background: `linear-gradient(to right, ${accent}, #7c3aed, #2563eb)`, borderRadius: '2px', marginTop: '18px' }} />
      </header>

      {/* ── PERFIL ─────────────────────────────────────── */}
      <Section title="Perfil Profissional">
        <p style={{ color: textMid, margin: 0 }}>
          Programador desde <strong>2014</strong>, com sólida experiência em desenvolvimento web, sistemas
          SaaS e automação de processos. Perfil <strong>empreendedor</strong>, tendo fundado e liderado empresas e
          produtos digitais que atendem clientes reais. Atualmente cursa <strong>Psicologia</strong>,
          integrando comportamento humano à criação de experiências digitais mais eficientes e intuitivas.
          Busca constante por inovação, escalabilidade e resultados mensuráveis.
        </p>
      </Section>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.72fr', gap: '28px', alignItems: 'start' }}>

        {/* ── LEFT COLUMN ─────────────────────────────── */}
        <div>
          {/* Experiência */}
          <Section title="Experiência Profissional">
            <ExpItem
              role="CEO &amp; Fundador"
              company="Leads PJ"
              period="2022 — Presente"
              url="leadspj.com"
              bullets={[
                'Fundou e lidera plataforma SaaS de geração de leads empresariais (CNPJ).',
                'Arquitetura completa: backend Node.js, banco MySQL, frontend React, API REST.',
                'Base ativa de clientes com assinaturas recorrentes (MRR).',
                'Gestão de produto, suporte, vendas e roadmap de funcionalidades.',
              ]}
            />
            <ExpItem
              role="Engenheiro de Produto &amp; IA"
              company="Zesk"
              period="2023 — Presente"
              url="zesk.com.br"
              bullets={[
                'Desenvolveu sistema de atendimento automatizado via WhatsApp com IA.',
                'Integração com LLMs para respostas inteligentes e fluxos de triagem.',
                'Painel administrativo para gestão de atendimentos em tempo real.',
              ]}
            />
            <ExpItem
              role="CEO &amp; Fundador"
              company="Inicode — Empresa de Programação"
              period="2018 — Presente"
              bullets={[
                'Fundação e liderança de empresa de programação para PMEs.',
                'Entrega de sistemas web, e-commerce, APIs e automações sob demanda.',
                'Gestão de equipe, prospecção de clientes e relacionamento comercial.',
              ]}
            />
            <ExpItem
              role="Desenvolvedor Freelancer"
              company="Projetos Independentes"
              period="2014 — 2018"
              bullets={[
                'Desenvolvimento de sites institucionais, landing pages e sistemas PHP/MySQL.',
                'Atendimento a clientes de diferentes segmentos: saúde, comércio, serviços.',
                'Aperfeiçoamento de habilidades em HTML, CSS, JS e WordPress.',
              ]}
            />
          </Section>

          {/* Projetos */}
          <Section title="Projetos em Destaque">
            <ProjectItem
              name="Leads PJ"
              url="leadspj.com"
              desc="SaaS B2B para geração e qualificação de leads usando dados de CNPJ. Filtros avançados, exportação e painel analítico."
              tech="React · Node.js · MySQL · REST API"
            />
            <ProjectItem
              name="Zesk"
              url="zesk.com.br"
              desc="Plataforma de atendimento inteligente via WhatsApp com IA. Fluxos automatizados, classificação de clientes e CRM integrado."
              tech="Node.js · IA/LLM · WhatsApp API · MongoDB"
            />
            <ProjectItem
              name="Hotel Manaira"
              url="hotelmanaira.com.br"
              desc="Site institucional com foco em conversão de reservas e navegação mobile-first."
              tech="React · Tailwind CSS · Vite · SEO"
            />
            <ProjectItem
              name="Construtora Litoral"
              url="construtoralitoral.com"
              desc="Site corporativo destacando empreendimentos e facilitando contato comercial."
              tech="React · Tailwind CSS · Performance"
            />
          </Section>
        </div>

        {/* ── RIGHT COLUMN ────────────────────────────── */}
        <div>
          {/* Habilidades */}
          <Section title="Habilidades Técnicas">
            <SkillGroup label="Frontend" skills={['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'HTML5 / CSS3', 'Tailwind CSS', 'Vite']} />
            <SkillGroup label="Backend" skills={['Node.js', 'PHP', 'Express.js', 'REST API', 'Python (básico)']} />
            <SkillGroup label="Banco de Dados" skills={['MySQL', 'PostgreSQL', 'MongoDB', 'Redis']} />
            <SkillGroup label="DevOps / Ferramentas" skills={['Git / GitHub', 'Linux', 'Docker', 'AWS (básico)', 'Nginx']} />
            <SkillGroup label="Outros" skills={['IA / LLM Integration', 'WhatsApp API', 'SaaS Architecture', 'SEO Técnico', 'Automação']} />
          </Section>

          {/* Formação */}
          <Section title="Formação Acadêmica">
            <EduItem
              degree="Psicologia"
              institution="FPB — Faculdade Paraibana"
              period="Cursando"
              status="cursando"
            />
            <EduItem
              degree="Ciência da Computação"
              institution="UNIPÊ"
              period="Incompleto"
              status="incompleto"
            />
            <EduItem
              degree="Programação e Webdesign"
              institution="Prepara Cursos"
              period="Concluído"
              status="completo"
            />
            <EduItem
              degree="Ensino Médio"
              institution="Escola Estadual"
              period="Concluído"
              status="completo"
            />
          </Section>

          {/* Competências */}
          <Section title="Competências">
            {[
              'Visão estratégica de produto',
              'Liderança e gestão de equipes',
              'Arquitetura de sistemas escaláveis',
              'Resolução criativa de problemas',
              'Foco em UX e experiência do usuário',
              'Aprendizado autodidata acelerado',
              'Integração tecnologia + comportamento',
            ].map((c) => (
              <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '5px' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: accent, flexShrink: 0, marginTop: '1px' }} />
                <span style={{ color: textMid, fontSize: '12px' }}>{c}</span>
              </div>
            ))}
          </Section>

          {/* Idiomas */}
          <Section title="Idiomas">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <LangItem lang="Português" level="Nativo" pct={100} />
              <LangItem lang="Inglês" level="Leitura técnica" pct={65} />
            </div>
          </Section>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: '28px', paddingTop: '14px', borderTop: `1px solid ${border}`, textAlign: 'center', color: textSoft, fontSize: '11px' }}>
        E-mail: <strong>fabiozesk@gmail.com</strong> · LinkedIn: <strong>linkedin.com/in/fabiozesk</strong> · GitHub: <strong>github.com/fabiozesk</strong> · Instagram: <strong>@fabiozesk</strong>
      </div>
    </div>
  )
}

/* ─── Sub-components ───────────────────────────────────── */

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: '22px' }}>
      <h2 style={{
        fontSize: '11px',
        fontWeight: 700,
        color: accent,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        margin: '0 0 10px 0',
        paddingBottom: '5px',
        borderBottom: `1.5px solid ${accentLt}`,
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function ExpItem({ role, company, period, url, bullets }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
        <div>
          <span style={{ fontWeight: 700, color: text, fontSize: '13px' }}>{role}</span>
          <span style={{ color: accent, fontWeight: 600 }}> · {company}</span>
          {url && <span style={{ color: textSoft, fontSize: '11px' }}> — {url}</span>}
        </div>
        <span style={{ fontSize: '11px', color: textSoft, flexShrink: 0, fontStyle: 'italic' }}>{period}</span>
      </div>
      <ul style={{ margin: '5px 0 0 0', paddingLeft: '16px' }}>
        {bullets.map((b) => (
          <li key={b} style={{ color: textMid, marginBottom: '3px', fontSize: '12.5px' }}>{b}</li>
        ))}
      </ul>
    </div>
  )
}

function ProjectItem({ name, url, desc, tech }) {
  return (
    <div style={{ marginBottom: '11px', paddingLeft: '10px', borderLeft: `2px solid ${accentLt}` }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
        <span style={{ fontWeight: 700, color: text, fontSize: '12.5px' }}>{name}</span>
        <span style={{ color: textSoft, fontSize: '11px' }}>{url}</span>
      </div>
      <p style={{ margin: '2px 0 3px', color: textMid, fontSize: '12px' }}>{desc}</p>
      <div style={{ fontSize: '11px', color: accent, fontFamily: 'monospace' }}>{tech}</div>
    </div>
  )
}

function SkillGroup({ label, skills }) {
  return (
    <div style={{ marginBottom: '9px' }}>
      <span style={{ fontWeight: 600, color: textMid, fontSize: '11.5px', display: 'block', marginBottom: '4px' }}>{label}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {skills.map((s) => (
          <span key={s} style={{
            fontSize: '11px',
            padding: '2px 8px',
            background: accentLt,
            color: accent,
            borderRadius: '4px',
            fontWeight: 500,
          }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

function EduItem({ degree, institution, period, status }) {
  const statusColor = status === 'completo' ? '#059669' : status === 'cursando' ? '#7c3aed' : textSoft
  return (
    <div style={{ marginBottom: '9px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontWeight: 600, color: text, fontSize: '12.5px' }}>{degree}</span>
        <span style={{ fontSize: '11px', color: statusColor, fontStyle: 'italic', fontWeight: 600 }}>{period}</span>
      </div>
      <span style={{ fontSize: '11.5px', color: textSoft }}>{institution}</span>
    </div>
  )
}

function LangItem({ lang, level, pct }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: textMid }}>{lang}</span>
        <span style={{ fontSize: '11px', color: textSoft }}>{level}</span>
      </div>
      <div style={{ height: '4px', background: '#e5e7eb', borderRadius: '99px', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: accent, borderRadius: '99px' }} />
      </div>
    </div>
  )
}
