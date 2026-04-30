'use client'

interface ModeCardProps {
  title: string
  description: string
  selected: boolean
  onClick: () => void
}

export default function ModeCard({ title, description, selected, onClick }: ModeCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden cursor-pointer p-6 rounded-2xl border transition-all duration-300 ease-out
        ${selected
          ? 'border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] scale-[1.01]'
          : 'glass-card hover:bg-white/20 hover:border-white/30 hover:scale-[1.008]'
        }
      `}
      style={selected ? {
        background: 'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)',
        backdropFilter: 'blur(24px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
      } : undefined}
    >
      {/* Subtle red highlight */}
      <div className="absolute top-0 left-6 w-4 h-[1px] bg-[var(--status-red)] opacity-40 rounded-full" />
      {/* Top-edge specular shine when selected */}
      {selected && (
        <div
          className="absolute inset-x-0 top-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0.4) 60%, transparent 95%)' }}
        />
      )}

      <div className="relative z-10 flex flex-col gap-1">
        <h3 className={`text-lg font-semibold transition-colors ${selected ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'}`}>
          {title}
        </h3>
        <p className={`text-[13px] transition-colors ${selected ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>
          {description}
        </p>
      </div>

      {/* Layered inner-glow overlay */}
      {selected && (
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, transparent 55%, rgba(255,255,255,0.01) 100%)',
          }}
        />
      )}
    </div>
  )
}
