interface ProgressHeaderProps {
  title: string
  subtitle: string
  step: number
  totalSteps: number
  stepName?: string
}

export default function ProgressHeader({ 
  title, 
  subtitle, 
  step, 
  totalSteps,
  stepName 
}: ProgressHeaderProps) {
  const pct = (step / totalSteps) * 100

  return (
    <div className="flex flex-col mb-10 w-full animate-fade-in">
      <div className="flex items-end justify-between mb-3">
        <h1
          className="text-[32px] md:text-[40px] font-bold tracking-tight leading-none"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h1>
        <span
          className="text-[13px] font-medium tabular-nums pb-1"
          style={{ color: 'var(--text-muted)' }}
        >
          Step {step} of {totalSteps} {stepName && <span className="ml-1">— {stepName}</span>}
        </span>
      </div>

      {/* Thin progress bar */}
      <div className="h-px w-full mb-8 relative" style={{ background: 'var(--glass-border)' }}>
        <div
          className="h-px bg-white transition-all duration-1000 ease-in-out shadow-[0_0_8px_rgba(255,255,255,0.2)] relative"
          style={{ width: `${pct}%` }}
        >
          {/* Subtle red highlight at the tip */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[var(--status-red)] shadow-[0_0_10px_var(--status-red)]" />
        </div>
      </div>

      <p className="text-[16px] md:text-[18px] font-medium leading-relaxed opacity-90" style={{ color: 'var(--text-secondary)' }}>
        {subtitle}
      </p>
    </div>
  )
}
