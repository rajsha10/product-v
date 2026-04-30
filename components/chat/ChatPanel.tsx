'use client'

import { useState, useRef, useEffect } from 'react'
import ChatMessage, { Message } from './ChatMessage'
import ChatInput from './ChatInput'
import ContextPills from './ContextPills'
import { useWorkspace } from './WorkspaceContext'

export default function ChatPanel() {
  const { updateState, triggerCodeUpdate, triggerPreviewUpdate } = useWorkspace()
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to Unknown! I'm ready to help you build.",
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [loadingText, setLoadingText] = useState('Thinking...')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping, loadingText])

  const handleSend = (text: string) => {
    // Add user message
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    
    // Simulate AI response execution block
    setIsTyping(true)
    setLoadingText('Reading project structure...')
    
    updateState({ 
      activeFile: 'contract.sol',
      agentSteps: [
        { id: 't1', status: 'active', text: 'Reading project structure...' },
        { id: 't2', status: 'pending', text: 'Generating contract...' },
        { id: 't3', status: 'pending', text: 'Updating UI...' }
      ]
    })
    
    // Step 1
    setTimeout(() => {
      setLoadingText('Generating contract...')
      updateState({ 
        agentSteps: [
          { id: 't1', status: 'done', text: 'Reading project structure...' },
          { id: 't2', status: 'active', text: 'Generating contract...' },
          { id: 't3', status: 'pending', text: 'Updating UI...' }
        ]
      })
    }, 1500)
    
    // Step 2
    setTimeout(() => {
      setLoadingText('Updating UI...')
      triggerCodeUpdate() // Flash code panel
      updateState({ 
        agentSteps: [
          { id: 't1', status: 'done', text: 'Reading project structure...' },
          { id: 't2', status: 'done', text: 'Generating contract...' },
          { id: 't3', status: 'active', text: 'Updating UI...' }
        ]
      })
    }, 3000)

    // Step 3 (Final)
    setTimeout(() => {
      setIsTyping(false)
      triggerPreviewUpdate() // Flash preview panel
      updateState({ 
        agentSteps: [
          { id: 't1', status: 'done', text: 'Reading project structure...' },
          { id: 't2', status: 'done', text: 'Generating contract...' },
          { id: 't3', status: 'done', text: 'Updating UI...' }
        ]
      })
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        execution: {
          intent: 'Creating Smart Contract',
          actions: [
            { text: 'Created contract.sol', done: true },
            { text: 'Added staking logic', done: true },
            { text: 'Connecting frontend...', done: true }
          ],
          results: [
            'contract.sol updated',
            'Preview synced'
          ]
        }
      }
      setMessages(prev => [...prev, aiMsg])
    }, 4500)
  }

  return (
    <div className="relative z-10 flex flex-col h-full">
      <ContextPills />
      
      <div className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar" ref={scrollRef}>
        <div className="max-w-3xl mx-auto flex flex-col gap-2">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <ChatMessage 
              message={{ id: 'typing', role: 'assistant', isTyping: true, loadingText }} 
            />
          )}
        </div>
      </div>
      
      <div className="shrink-0 relative z-10 border-t border-white/30">
        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}
