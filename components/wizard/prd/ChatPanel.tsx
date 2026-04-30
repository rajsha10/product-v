'use client'

import { useState, useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'

interface Message {
  role: 'ai' | 'user'
  content: string
}

interface ChatPanelProps {
  onAnswer: (answers: string[]) => void
  onComplete: () => void
  onProceed: () => void
  onBack: () => void
}

const QUESTIONS = [
  "Can you describe the overall context and goal of your project? (Overall Context)",
  "What specific logic and functionality should the smart contract handle? (Contract Requirements)",
  "What are the key features and user flows for the frontend interface? (Frontend Requirements)"
]

export default function ChatPanel({ onAnswer, onComplete, onProceed, onBack }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([{ role: 'ai', content: QUESTIONS[0] }])
  const [answers, setAnswers] = useState<string[]>([])
  const [step, setStep] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Scroll to bottom on load
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  async function handleSend(content: string) {
    if (isFinished || isTyping) return
    
    const newAnswers = [...answers, content]
    setAnswers(newAnswers)
    onAnswer(newAnswers) // Update PRD in real-time
    setMessages(prev => [...prev, { role: 'user', content }])
    
    setIsTyping(true)
    await new Promise(r => setTimeout(r, 1000))
    setIsTyping(false)

    const nextStep = step + 1
    if (nextStep < QUESTIONS.length) {
      setStep(nextStep)
      setMessages(prev => [...prev, { role: 'ai', content: QUESTIONS[nextStep] }])
    } else {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: "Perfect! I've organized all your requirements into the PRD on the right. Please review it and click proceed when you're ready." 
      }])
      setIsFinished(true)
      onComplete()
    }
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-2 custom-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className="mb-6 last:mb-0">
            <ChatMessage role={m.role} content={m.content} />
            {m.role === 'ai' && i === messages.length - 1 && isFinished && (
              <div className="mt-4 flex justify-start pl-0">
                <button 
                  onClick={onProceed}
                  className="neutral-primary px-5 py-2 rounded-xl text-[12px] font-bold transition-all hover:scale-[1.02] flex items-center gap-2 group"
                >
                  <span>Proceed to Mode Selection</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start mb-6 animate-in fade-in duration-300">
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 border border-white/35">
                <span className="text-[10px] font-bold text-stone-500">AI</span>
              </div>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 pt-0 flex items-center gap-3">
        <button
          onClick={onBack}
          className="shrink-0 h-12 w-12 flex items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/20 hover:border-white/40 transition-all duration-300 group shadow-lg backdrop-blur-xl"
          title="Go back"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <div className="flex-1">
          <ChatInput onSend={handleSend} disabled={isFinished || isTyping} placeholder={isFinished ? "PRD is ready - proceed or request changes above" : "Type your response..."} />
        </div>
      </div>
    </div>
  )
}
