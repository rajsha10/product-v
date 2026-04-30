'use client'

import { useState, useRef, useEffect } from 'react'
import GlassContainer from './GlassContainer'

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

function MicIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  )
}

export default function PromptInput({ value, onChange, onSubmit }: PromptInputProps) {
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const hasPrompt = value.trim().length > 0

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [value])

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSubmit()
    }
  }

  return (
    <GlassContainer
      className={`
        w-full
        transition-all duration-500 ease-in-out
        ${
          focused
            ? 'scale-[1.01] shadow-[0_18px_50px_rgba(234,88,12,0.18)]'
            : 'shadow-[0_12px_42px_rgba(62,39,35,0.08)]'
        }
      `}
    >
      <div className="flex items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Describe your app, protocol, or idea..."
          className="
            flex-1 resize-none bg-transparent outline-none
            text-[15px] leading-[1.6]
            min-h-[24px] max-h-[180px]
            overflow-y-auto
            py-1
          "
          style={{
            color: 'var(--text-primary)',
          }}
        />

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="
              p-1.5 rounded-full
              transition-all duration-200 ease-out
              hover:bg-white/28
              cursor-pointer
            "
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Voice input"
          >
            <MicIcon />
          </button>

          <button
            type="button"
            onClick={onSubmit}
            disabled={!hasPrompt}
            className="
              px-4 py-2 sm:px-5 rounded-xl
              text-[14px] font-semibold
              text-white
              bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500
              shadow-[0_8px_18px_rgba(234,88,12,0.22)]
              transition-all duration-300 ease-out
              enabled:hover:scale-[1.03]
              enabled:hover:shadow-[0_10px_24px_rgba(234,88,12,0.32)]
              active:scale-[0.98]
              disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none
              enabled:cursor-pointer
            "
          >
            Build it
          </button>
        </div>
      </div>
    </GlassContainer>
  )
}
