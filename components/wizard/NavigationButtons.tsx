'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'

function GlassButton({
  children,
  onClick,
  disabled,
  primary,
  iconLeft,
  iconRight,
}: {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  primary?: boolean
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center gap-2 px-8 py-3 rounded-2xl text-[14px] font-bold tracking-tight
        transition-all duration-300 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50
        disabled:opacity-30 disabled:cursor-not-allowed
        ${primary 
          ? 'active:scale-95' 
          : 'hover:bg-white/[0.08] dark:hover:bg-white/[0.05] active:bg-white/[0.12]'}
      `}
      style={{
        background: primary 
          ? 'linear-gradient(135deg, #fbbf24, #f97316, #f43f5e)' 
          : 'transparent',
        border: primary 
          ? '1px solid rgba(255, 255, 255, 0.25)' 
          : '1px solid transparent',
        color: primary 
          ? 'white' 
          : 'var(--text-muted)',
        boxShadow: primary
          ? '0 12px 24px -12px rgba(234, 88, 12, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
          : 'none',
      }}
    >
      {iconLeft && <span className="transition-transform group-hover:-translate-x-1">{iconLeft}</span>}
      {children}
      {iconRight && <span className="transition-transform group-hover:translate-x-1">{iconRight}</span>}
    </button>
  )
}

interface NavigationButtonsProps {
  onPrevious?: () => void
  onNext?: () => void
  nextDisabled?: boolean
  nextLabel?: string
  backLabel?: string
}

export default function NavigationButtons({
  onPrevious,
  onNext,
  nextDisabled,
  nextLabel = 'Continue',
  backLabel = 'Back',
}: NavigationButtonsProps) {
  return (
    <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/10 dark:border-white/5">
      <div>
        {onPrevious && (
          <GlassButton 
            onClick={onPrevious}
            iconLeft={<ArrowLeft className="w-4 h-4" />}
          >
            {backLabel}
          </GlassButton>
        )}
      </div>
      
      <div>
        {onNext && (
          <GlassButton 
            primary 
            onClick={onNext} 
            disabled={nextDisabled}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            {nextLabel}
          </GlassButton>
        )}
      </div>
    </div>
  )
}
