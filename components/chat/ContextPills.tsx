import { useWorkspace } from './WorkspaceContext'
import { CheckCircle2, FileCode2, MonitorPlay } from 'lucide-react'

export default function ContextPills() {
  const { state } = useWorkspace()
  const { activeFile, fileContentUpdatedAt, previewUpdatedAt } = state

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-white/[0.05] bg-transparent backdrop-blur-2xl shrink-0 min-h-[44px]">
      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)] shadow-sm">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
        Working on: Smart Contract
      </div>
      
      {activeFile && (
        <div key={fileContentUpdatedAt} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)] animate-in fade-in slide-in-from-left-2 duration-500">
          <FileCode2 size={12} className="text-blue-400 opacity-70" />
          {activeFile} updated
        </div>
      )}
      
      {previewUpdatedAt && (
        <div key={previewUpdatedAt} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)] animate-in fade-in slide-in-from-left-2 duration-500">
          <MonitorPlay size={12} className="text-purple-400 opacity-70" />
          Preview synced
        </div>
      )}
    </div>
  )
}
