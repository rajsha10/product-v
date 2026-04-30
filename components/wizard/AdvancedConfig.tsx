'use client'

import { useState } from 'react'

interface AdvancedConfigProps {
  rpcUrl: string
  explorerUrl: string
  onRpcChange: (val: string) => void
  onExplorerChange: (val: string) => void
}

export default function AdvancedConfig({ rpcUrl, explorerUrl, onRpcChange, onExplorerChange }: AdvancedConfigProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mt-4 pt-4 border-t border-white/35 animate-in fade-in duration-500">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors uppercase tracking-wider font-semibold"
      >
        <svg 
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
        >
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
        Advanced Configuration
      </button>

      {isOpen && (
        <div className="glass-card mt-4 space-y-4 p-5 rounded-xl animate-in slide-in-from-top-2 fade-in duration-300">
          
          <div className="space-y-1.5">
            <label className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider">RPC URL (Optional)</label>
            <input 
              type="text" 
              value={rpcUrl}
              onChange={(e) => onRpcChange(e.target.value)}
              placeholder="https://..."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-[13px] text-[var(--text-primary)] outline-none focus:border-white/40 transition-colors placeholder:text-white/30"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider">Block Explorer URL (Optional)</label>
            <input 
              type="text" 
              value={explorerUrl}
              onChange={(e) => onExplorerChange(e.target.value)}
              placeholder="https://..."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-[13px] text-[var(--text-primary)] outline-none focus:border-white/40 transition-colors placeholder:text-white/30"
            />
          </div>

        </div>
      )}
    </div>
  )
}
