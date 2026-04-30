'use client'

import { Terminal } from "lucide-react"
import Link from "next/link"
import { useWorkspace } from './WorkspaceContext'

export default function Topbar() {
  const { state, updateState } = useWorkspace()
  const { mode } = state

  return (
    <header
      className="app-glass-topbar h-14 border-b flex items-center justify-between px-4 shrink-0 z-10 relative"
      style={{ borderColor: 'var(--glass-border)' }}
    >
      <Link
        href="/"
        className="flex items-center gap-3 group rounded-lg px-2 py-1 -mx-2 -my-1 active:opacity-80 transition-all duration-200"
        style={{ ['--hover-bg' as string]: 'var(--glass-bg)' }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--glass-bg)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
      >
        <div
          className="relative z-10 w-7 h-7 rounded-md flex items-center justify-center border shadow-inner backdrop-blur-xl transition-all duration-200"
          style={{
            background: 'var(--glass-bg)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <span className="font-bold text-sm tracking-tighter" style={{ color: 'var(--text-heading)' }}>U</span>
        </div>
        <span
          className="relative z-10 text-sm font-semibold tracking-wide transition-colors duration-200"
          style={{ color: 'var(--text-heading)' }}
        >
          Unknown
        </span>
      </Link>

      <div
        className="relative z-10 flex items-center rounded-lg p-1 border shadow-inner backdrop-blur-xl"
        style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
      >
        <button
          onClick={() => updateState({ mode: 'agentic' })}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
            mode === 'agentic'
              ? 'neutral-primary shadow-sm border border-white/40'
              : ''
          }`}
          style={mode !== 'agentic' ? { color: 'var(--text-muted)' } : undefined}
          onMouseEnter={(e) => { if (mode !== 'agentic') e.currentTarget.style.color = 'var(--text-heading)' }}
          onMouseLeave={(e) => { if (mode !== 'agentic') e.currentTarget.style.color = 'var(--text-muted)' }}
        >
          Agentic
        </button>
        <button
          onClick={() => updateState({ mode: 'manual' })}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
            mode === 'manual'
              ? 'neutral-primary shadow-sm border border-white/40'
              : ''
          }`}
          style={mode !== 'manual' ? { color: 'var(--text-muted)' } : undefined}
          onMouseEnter={(e) => { if (mode !== 'manual') e.currentTarget.style.color = 'var(--text-heading)' }}
          onMouseLeave={(e) => { if (mode !== 'manual') e.currentTarget.style.color = 'var(--text-muted)' }}
        >
          Manual
        </button>
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <button
          className="text-xs font-semibold px-4 py-2 rounded-lg border shadow-sm flex items-center gap-2 backdrop-blur-xl transition-colors"
          style={{ color: 'var(--text-body)', background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
          onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.2)' }}
          onMouseLeave={(e) => { e.currentTarget.style.filter = 'brightness(1)' }}
        >
          <Terminal size={14} />
          Connect wallet
        </button>
      </div>
    </header>
  )
}
