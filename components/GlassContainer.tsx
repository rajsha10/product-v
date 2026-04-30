import { ReactNode } from 'react'

interface GlassContainerProps {
  children: ReactNode
  className?: string
}

export default function GlassContainer({ children, className = '' }: GlassContainerProps) {
  return (
    <div
      className={`
        relative overflow-hidden
        backdrop-blur-[34px] backdrop-saturate-[155%] backdrop-brightness-[1.08]
        rounded-[16px]
        ${className}
      `}
      style={{
        background: 'var(--glass-bg)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: `
          0 18px 60px -24px var(--glass-shadow),
          0 8px 24px -14px var(--glass-glow),
          inset 0 1px 1px rgba(255, 255, 255, 0.02)
        `,
      }}
    >
      {/* Sunlight Reflection Layer - Subtle Highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[16px]"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.01) 0%, transparent 58%)',
        }}
      >
      </div>

      {/* Surface Sheen / Refraction Blur Spread */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[100%] opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle at 30% 30%, white 0%, transparent 66%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  )
}
