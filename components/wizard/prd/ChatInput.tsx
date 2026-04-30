'use client'

import { useState, useRef, useEffect } from 'react'

interface ChatInputProps {
  onSend: (message: string) => void
  placeholder?: string
  disabled?: boolean
}

export default function ChatInput({ onSend, placeholder = "Type your response...", disabled }: ChatInputProps) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }, [value])

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleSend() {
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue('')
  }

  return (
    <div
      className={`
        relative group transition-all duration-300
        ${focused ? 'scale-[1.005]' : ''}
      `}
    >
      <div
        className={`
          absolute -inset-[1px] bg-white/5 rounded-2xl blur-[2px] transition-opacity duration-500
          ${focused ? 'opacity-100' : 'opacity-0'}
        `}
      />

      <div className={`
        relative flex items-center gap-3 px-4 h-12 bg-white/[0.03] backdrop-blur-2xl border rounded-2xl transition-all duration-300
        ${focused ? 'border-white/20 shadow-[0_0_40px_-12px_rgba(0,0,0,0.5)]' : 'border-white/10'}
        ${disabled ? 'opacity-50 grayscale' : ''}
      `}>
        {/* Subtle red highlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-[var(--status-red)] opacity-40 rounded-full" />

        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); handleSend() }
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 bg-transparent outline-none text-[14px] text-[var(--text-primary)] placeholder:text-white/20"
        />

        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled}
          className={`shrink-0 p-2 rounded-xl transition-all duration-300 border ${value.trim() && !disabled ? 'bg-white/10 border-white/20 text-[var(--text-primary)] shadow-lg' : 'text-[var(--text-muted)] bg-transparent border-transparent cursor-not-allowed'}`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
    </div>
  )
}
