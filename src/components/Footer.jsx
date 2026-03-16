import { Code2, Heart, Github, Linkedin, Mail } from 'lucide-react'

const quickLinks = [
  { href: '#sobre',       label: 'Sobre' },
  { href: '#projetos',    label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contato',     label: 'Contato' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const goto = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#050509] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-10 pb-10 border-b border-white/5">
          {/* Brand */}
          <div className="sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Code2 size={15} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-white font-mono text-sm tracking-widest">
                LF<span className="text-indigo-400">.</span>dev
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Transformando ideias em sistemas reais e escaláveis desde 2014.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://github.com/fabiozesk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/fabiozesk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg text-slate-500 hover:text-[#0077b5] hover:bg-[#0077b5]/10 border border-transparent hover:border-[#0077b5]/20 transition-all duration-200"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:fabiozesk@gmail.com"
                aria-label="Email"
                className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 border border-transparent hover:border-indigo-500/20 transition-all duration-200"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wide">Navegação</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => goto(e, href)}
                    className="text-slate-500 hover:text-indigo-300 text-sm transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wide">Contato</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <a href="mailto:fabiozesk@gmail.com" className="hover:text-indigo-300 transition-colors duration-200">
                  fabiozesk@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5583991736111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors duration-200"
                >
                  (83) 99173-6111
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/fabiozesk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  @fabiozesk
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/fabiozesk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0077b5] transition-colors duration-200"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© {year} Luis Fabio. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5">
            Feito com <Heart size={11} className="text-indigo-500" fill="currentColor" /> usando React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
