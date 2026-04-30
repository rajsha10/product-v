'use client'

interface ChatMessageProps {
  role: 'ai' | 'user'
  content: string
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isAI = role === 'ai'

  return (
    <div className={`flex ${isAI ? 'justify-start' : 'justify-end'} mb-6 last:mb-0`}>
      <div className={`flex gap-3 max-w-[90%] ${isAI ? 'flex-row items-start' : 'flex-row-reverse items-center'}`}>
        {isAI && (
          <div className="shrink-0 w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-md mt-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
              <circle cx="9" cy="14" r="1" fill="white" stroke="none"/>
              <circle cx="15" cy="14" r="1" fill="white" stroke="none"/>
            </svg>
          </div>
        )}
        <div
          className={`
            relative px-6 py-4 text-[14px] leading-relaxed transition-all duration-300 overflow-hidden
            ${isAI
              ? 'rounded-2xl text-[var(--text-primary)] w-full'
              : 'neutral-primary rounded-2xl text-[13px] font-semibold shadow-xl'
            }
          `}
          style={isAI ? {
            background: 'linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)',
            backdropFilter: 'blur(24px) saturate(140%) brightness(1)',
            WebkitBackdropFilter: 'blur(24px) saturate(140%) brightness(1)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px -8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
          } : undefined}
        >
          {isAI && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'linear-gradient(120deg, rgba(255,255,255,0.05) 0%, transparent 40%)',
              }}
            />
          )}
          {content}
        </div>
      </div>
    </div>
  )
}
