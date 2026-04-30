'use client'

import { useState } from 'react'
import { FolderTree, Activity } from 'lucide-react'
import Explorer from './Explorer'
import AgentActivity from './AgentActivity'

export default function RightPanel() {
  const [activeTab, setActiveTab] = useState<'explorer' | 'activity'>('activity')

  return (
    <div className="relative z-10 flex flex-col h-full">
      {/* Header Tabs */}
      <div className="flex items-center gap-6 px-5 h-12 border-b border-white/[0.05] shrink-0 bg-transparent backdrop-blur-2xl">
        <button
          onClick={() => setActiveTab('explorer')}
          className={`relative flex items-center gap-2 h-full text-[11px] font-semibold tracking-wide transition-all duration-300 ${
            activeTab === 'explorer' 
              ? 'text-[var(--text-primary)]' 
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
          }`}
        >
          {activeTab === 'explorer' && (
            <div className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
          )}
          <FolderTree size={13} className={activeTab === 'explorer' ? 'text-white' : 'text-[var(--text-muted)]'} />
          Explorer
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`relative flex items-center gap-2 h-full text-[11px] font-semibold tracking-wide transition-all duration-300 ${
            activeTab === 'activity' 
              ? 'text-[var(--text-primary)]' 
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
          }`}
        >
          {activeTab === 'activity' && (
            <>
              <div className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
              {/* Subtle red highlight dot */}
              <div className="absolute -top-1 -right-1 w-1 h-1 bg-[var(--status-red)] rounded-full shadow-[0_0_6px_var(--status-red)]" />
            </>
          )}
          <Activity size={13} className={activeTab === 'activity' ? 'text-white' : 'text-[var(--text-muted)]'} />
          Agent
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'explorer' ? <Explorer /> : <AgentActivity />}
      </div>
    </div>
  )
}
