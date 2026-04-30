'use client'

export default function StatusBadge({ status }: { status: string }) {
  return (
    <div className="px-2 py-0.5 rounded-full bg-white/10 border border-white/20 flex items-center gap-1.5 backdrop-blur-md">
      <div 
        className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_rgba(255,75,75,0.4)]" 
        style={{ background: 'var(--status-red)' }}
      />
      <span className="text-[10px] font-medium text-[var(--text-primary)] uppercase tracking-wider">{status}</span>
    </div>
  )
}
