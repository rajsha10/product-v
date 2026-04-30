'use client'

interface PRDSectionProps {
  title: string
  children: React.ReactNode
}

export default function PRDSection({ title, children }: PRDSectionProps) {
  return (
    <div className="space-y-3 mb-8 last:mb-0">
      <h3 className="text-[15px] font-semibold text-[var(--text-primary)] tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-4 bg-white/20 rounded-full border-l border-white/30" />
        {title}
      </h3>
      <div className="text-[13px] text-[var(--text-secondary)] leading-relaxed font-normal pl-3.5 space-y-2">
        {children}
      </div>
    </div>
  )
}
