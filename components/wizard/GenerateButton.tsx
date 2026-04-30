'use client'

interface GenerateButtonProps {
  onClick: () => void
  disabled: boolean
}

export default function GenerateButton({ onClick, disabled }: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden px-8 py-3 rounded-full font-medium text-[14px] transition-all duration-500
        ${disabled 
          ? 'bg-white/12 text-stone-400 border border-white/25 cursor-not-allowed backdrop-blur-xl' 
          : 'neutral-primary border border-white/45 hover:scale-[1.02] group'
        }
      `}
    >
      <span className="relative z-10 flex items-center gap-2">
        Generate
        {!disabled && (
          <svg 
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        )}
      </span>

      {!disabled && (
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]" />
      )}
    </button>
  )
}
