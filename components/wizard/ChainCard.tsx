'use client'

interface ChainCardProps {
  title: string
  description: string
  selected: boolean
  onClick: () => void
}

export default function ChainCard({ title, description, selected, onClick }: ChainCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        glass-card relative group cursor-pointer p-5 rounded-2xl border transition-all duration-300
        ${selected 
          ? 'bg-white/28 border-orange-400/45 shadow-[0_16px_34px_rgba(234,88,12,0.12)] translate-y-[-2px]' 
          : 'hover:bg-white/24 hover:border-white/55 hover:translate-y-[-1px]'
        }
      `}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-white/30 to-transparent opacity-0 transition-opacity duration-500 ${selected ? 'opacity-100' : 'group-hover:opacity-50'}`} style={{ mixBlendMode: 'overlay' }} />
      
      <div className="relative z-10 flex flex-col gap-2">
        <h4 className={`text-base font-semibold transition-colors ${selected ? 'text-stone-950' : 'text-stone-800 group-hover:text-stone-950'}`}>
          {title}
        </h4>
        <p className="text-[12px] text-stone-600 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Selection indicator */}
      {selected && (
        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
      )}
    </div>
  )
}
