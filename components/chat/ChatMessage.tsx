import { Bot, User, Check, Loader2, ArrowRight } from 'lucide-react'
import { ExecutionBlock } from './WorkspaceContext'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content?: string
  execution?: ExecutionBlock
  isTyping?: boolean
  loadingText?: string
}

export default function ChatMessage({ message }: { message: Message }) {
  const isAssistant = message.role === 'assistant'

  return (
    <div className="flex gap-3 py-4 animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out">
      <div className="flex-shrink-0 mt-0.5">
        {isAssistant ? (
          <div
            className="w-7 h-7 rounded-md border flex items-center justify-center shadow-sm relative overflow-hidden backdrop-blur-xl"
            style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'var(--text-body)' }}
          >
            <Bot size={14} className="z-10 relative" />
            {message.isTyping && <div className="absolute inset-0 animate-pulse" style={{ background: 'var(--glass-bg)' }} />}
          </div>
        ) : (
          <div className="w-7 h-7 rounded-md neutral-primary border border-white/40 flex items-center justify-center shadow-sm">
            <User size={14} />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>
          {isAssistant ? 'Unknown' : 'You'}
        </div>

        {message.isTyping ? (
          <div className="flex items-center gap-2 text-[13px] py-1" style={{ color: 'var(--text-muted)' }}>
            <Loader2 size={14} className="animate-spin" />
            <span className="animate-pulse">{message.loadingText || 'Thinking...'}</span>
          </div>
        ) : (
          <div className="space-y-3">
            {message.content && (
              <div className="text-[14px] leading-relaxed whitespace-pre-wrap break-words" style={{ color: 'var(--text-heading)' }}>
                {message.content}
              </div>
            )}

            {message.execution && (
              <div className="glass-card rounded-lg p-3 space-y-3">
                <div
                  className="flex items-center gap-2 text-[13px] font-semibold pb-2"
                  style={{ color: 'var(--text-heading)', borderBottom: '1px solid var(--glass-border)' }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)] animate-pulse" />
                  {message.execution.intent}
                </div>

                {message.execution.actions.length > 0 && (
                  <div className="space-y-1.5">
                    {message.execution.actions.map((action, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[13px]">
                        {action.done ? (
                          <Check size={14} className="mt-0.5 text-green-500/80 shrink-0" />
                        ) : (
                          <Loader2 size={14} className="mt-0.5 text-blue-400 shrink-0 animate-spin" />
                        )}
                        <span style={{ color: action.done ? 'var(--text-muted)' : 'var(--text-heading)' }}>
                          {action.text}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {message.execution.results.length > 0 && (
                  <div className="pt-2 mt-2" style={{ borderTop: '1px solid var(--glass-border)' }}>
                    <div className="text-[11px] uppercase tracking-wider mb-1.5 font-semibold" style={{ color: 'var(--text-muted)' }}>
                      Results
                    </div>
                    {message.execution.results.map((res, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 text-[13px] cursor-default transition-colors"
                        style={{ color: 'var(--text-body)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-heading)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-body)' }}
                      >
                        <ArrowRight size={12} style={{ color: 'var(--text-muted)' }} />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
