'use client'

interface TemplateCardProps {
  title: string
  description: string
  disabled?: boolean
  selected?: boolean
  onClick?: () => void
}

export default function TemplateCard({
  title,
  description,
  disabled = false,
  selected = false,
  onClick,
}: TemplateCardProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`
        group relative text-left w-full h-full rounded-2xl overflow-hidden
        transition-all duration-300 ease-out p-6 flex flex-col gap-1.5
        ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${!disabled && !selected ? 'hover:translate-y-[-2px]' : ''}
      `}
      style={{
        background: selected
          ? 'rgba(255, 255, 255, 0.12)'
          : disabled
          ? 'rgba(255, 255, 255, 0.02)'
          : 'rgba(255, 255, 255, 0.08)',
        border: selected
          ? '1px solid var(--text-primary)'
          : '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: selected
          ? '0 0 30px -10px rgba(255, 255, 255, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
          : '0 12px 40px -20px rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
      }}
      onMouseEnter={(e) => {
        if (disabled || selected) return
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.24)'
      }}
      onMouseLeave={(e) => {
        if (disabled || selected) return
        e.currentTarget.style.background = 'var(--glass-bg)'
        e.currentTarget.style.borderColor = 'var(--glass-border)'
      }}
    >
      {/* Subtle red highlight */}
      <div className="absolute top-0 left-8 w-4 h-[1px] bg-[var(--status-red)] opacity-40 rounded-full" />
      <span 
        className={`text-[17px] font-bold tracking-tight transition-colors duration-300 ${
          selected 
            ? 'text-[var(--text-primary)]' 
            : 'text-[var(--text-primary)]'
        }`}
      >
        {title}
      </span>
      <p 
        className={`text-[13px] font-medium leading-relaxed transition-colors duration-300 ${
          selected 
            ? 'text-[var(--text-primary)] opacity-80' 
            : 'text-[var(--text-secondary)]'
        }`}
      >
        {description}
      </p>


      {/* Selected Indicator */}
      {selected && (
        <div className="absolute top-4 right-4">
          <div className="w-2 h-2 rounded-full bg-[var(--text-primary)] shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
        </div>
      )}
      

    </button>
  )
}
