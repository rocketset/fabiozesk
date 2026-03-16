import { Code2, FileText } from 'lucide-react'

export default function Header({ onOpenResume }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#050509]/90 backdrop-blur-xl border-b border-white/5 shadow-xl shadow-black/30">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/60 transition-shadow duration-300">
            <Code2 size={15} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-white font-mono text-sm tracking-widest">
            LF<span className="text-indigo-400">.</span>dev
          </span>
        </a>

        {/* Currículo button */}
        <button
          onClick={onOpenResume}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:from-indigo-500 hover:to-purple-500 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-indigo-500/25"
        >
          <FileText size={15} />
          Currículo
        </button>
      </nav>
    </header>
  )
}
