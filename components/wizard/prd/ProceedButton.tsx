'use client'

interface ProceedButtonProps {
  onClick: () => void
  disabled?: boolean
}

export default function ProceedButton({ onClick, disabled }: ProceedButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-6 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-300
        flex items-center gap-2 group
        ${disabled 
          ? 'bg-white/12 text-stone-400 cursor-not-allowed border border-white/25' 
          : 'neutral-primary border border-white/45 hover:scale-[1.02]'
        }
      `}
    >
      <span>Looks good, proceed</span>
      <svg 
        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    </button>
  )
}
