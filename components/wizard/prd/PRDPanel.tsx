'use client'

import GlassContainer from '@/components/GlassContainer'
import StatusBadge from './StatusBadge'
import PRDSection from './PRDSection'
import ProceedButton from './ProceedButton'

interface PRDPanelProps {
  isVisible: boolean
  showProceed: boolean
  onProceed: () => void
  answers: string[]
}

export default function PRDPanel({ isVisible, showProceed, onProceed, answers }: PRDPanelProps) {
  return (
    <GlassContainer 
      className={`
        h-full flex flex-col transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        bg-transparent border-white/10
      `}
    >
      <div className="p-6 border-b border-white/10 flex items-center justify-between shrink-0">
        <h2 className="text-[17px] font-semibold text-[var(--text-primary)] tracking-tight">Live PRD</h2>
        <StatusBadge status={isVisible ? "Ready" : "Drafting"} />
      </div>

      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <PRDSection title="1. Overall Project Context">
          <p className="text-[var(--text-secondary)]">{answers[0] || "Drafting based on your input..."}</p>
        </PRDSection>

        <PRDSection title="2. Contract Requirements">
          <p className="text-[var(--text-secondary)]">{answers[1] || "Awaiting contract details..."}</p>
        </PRDSection>

        <PRDSection title="3. Frontend Requirements">
          <p className="text-[var(--text-secondary)]">{answers[2] || "Awaiting frontend specifications..."}</p>
        </PRDSection>

        {showProceed && (
          <PRDSection title="Full Project Summary">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-4 backdrop-blur-xl">
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <h4 className="text-[11px] uppercase text-[var(--text-muted)] mb-1 font-bold tracking-wider">Overall Context</h4>
                <p className="text-[var(--text-secondary)] leading-relaxed">{answers[0]}</p>
              </div>
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-150 fill-mode-both">
                <h4 className="text-[11px] uppercase text-[var(--text-muted)] mb-1 font-bold tracking-wider">Contract Requirements</h4>
                <p className="text-[var(--text-secondary)] leading-relaxed">{answers[1]}</p>
              </div>
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
                <h4 className="text-[11px] uppercase text-[var(--text-muted)] mb-1 font-bold tracking-wider">Frontend Requirements</h4>
                <p className="text-[var(--text-secondary)] leading-relaxed">{answers[2]}</p>
              </div>
            </div>
          </PRDSection>
        )}
      </div>

      {showProceed && (
        <div className="p-6 border-t border-white/30 flex justify-end shrink-0">
          <ProceedButton onClick={onProceed} />
        </div>
      )}
    </GlassContainer>
  )
}
