import { useWorkspace, AgentStep } from './WorkspaceContext'
import { Loader2, CheckCircle2, CircleDashed } from 'lucide-react'

export default function AgentActivity() {
  const { state } = useWorkspace()
  const { agentSteps } = state

  const activeSteps = agentSteps.filter(s => s.status === 'active')
  const doneSteps = agentSteps.filter(s => s.status === 'done')
  const pendingSteps = agentSteps.filter(s => s.status === 'pending')

  const StepItem = ({ step, isLast }: { step: AgentStep, isLast?: boolean }) => (
    <div className={`relative pl-8 flex flex-col gap-1 pb-5 group`}>
      {/* Connector Line */}
      {!isLast && (
        <div className="absolute left-[7px] top-5 bottom-0 w-px bg-white/[0.05]" />
      )}
      
      {/* Status Icon */}
      <div className="absolute left-0 top-1 z-10 flex items-center justify-center">
        {step.status === 'done' && (
          <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <CheckCircle2 size={10} className="text-emerald-400" />
          </div>
        )}
        {step.status === 'active' && (
          <div className="relative">
            <Loader2 size={16} className="text-white/80 animate-spin" />
            <div className="absolute inset-0 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.3)] animate-pulse" />
          </div>
        )}
        {step.status === 'pending' && (
          <div className="w-4 h-4 rounded-full border border-white/10 flex items-center justify-center">
             <CircleDashed size={10} className="text-[var(--text-muted)]" />
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className={`text-[13px] font-medium tracking-tight transition-all duration-300 ${
        step.status === 'active' 
          ? 'text-[var(--text-primary)]' 
          : step.status === 'done'
            ? 'text-[var(--text-muted)] line-through opacity-60'
            : 'text-[var(--text-muted)]'
      }`}>
        {step.text}
        {step.status === 'active' && (
          <span className="ml-2 inline-block w-1 h-1 rounded-full bg-[var(--status-red)] shadow-[0_0_6px_var(--status-red)]" />
        )}
      </div>
      
      {step.time && step.status === 'done' && (
        <div className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5 opacity-50">
          {step.time}
        </div>
      )}
    </div>
  )

  return (
    <div className="h-full flex flex-col">
      <div className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] p-5 border-b border-white/[0.05] shrink-0">
        Agent Progress
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        {activeSteps.length > 0 && (
          <div className="mb-8 animate-in fade-in slide-in-from-top-2 duration-500">
            <h3 className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider mb-4 font-semibold opacity-70">Current Task</h3>
            {activeSteps.map(step => <StepItem key={step.id} step={step} isLast />)}
          </div>
        )}

        {doneSteps.length > 0 && (
          <div className="mb-8">
            <h3 className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-4 font-semibold opacity-50">Completed</h3>
            {doneSteps.map((step, idx) => (
              <StepItem key={step.id} step={step} isLast={idx === doneSteps.length - 1 && pendingSteps.length === 0} />
            ))}
          </div>
        )}

        {pendingSteps.length > 0 && (
          <div className="opacity-40 hover:opacity-100 transition-opacity duration-300">
            <h3 className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-4 font-semibold opacity-50">Upcoming</h3>
            {pendingSteps.map((step, idx) => (
              <StepItem key={step.id} step={step} isLast={idx === pendingSteps.length - 1} />
            ))}
          </div>
        )}

        {agentSteps.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-30 grayscale mt-[-20%]">
             <Activity size={32} className="mb-4 text-[var(--text-muted)]" />
             <div className="text-[12px] text-[var(--text-muted)]">Waiting for tasks...</div>
          </div>
        )}
      </div>
    </div>
  )
}
