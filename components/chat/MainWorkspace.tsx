'use client'

import { useState, useEffect } from 'react'
import Topbar from './Topbar'
import ChatPanel from './ChatPanel'
import OutputPanel from './OutputPanel'
import RightPanel from './RightPanel'

import { WorkspaceProvider, useWorkspace } from './WorkspaceContext'

function WorkspaceLayout() {
  const [leftWidth, setLeftWidth] = useState(28) // percentage
  const [isDragging, setIsDragging] = useState(false)
  const [showWidthIndicator, setShowWidthIndicator] = useState(false)
  
  const { state, updateState } = useWorkspace()
  const { activePanel } = state

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      const newWidth = (e.clientX / window.innerWidth) * 100
      if (newWidth >= 15 && newWidth <= 50) {
        setLeftWidth(newWidth)
      }
    }
    
    const handleMouseUp = () => {
      setIsDragging(false)
      setTimeout(() => setShowWidthIndicator(false), 1000)
    }
    
    if (isDragging) {
      setShowWidthIndicator(true)
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.body.style.userSelect = 'none'
    } else {
      document.body.style.userSelect = ''
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  return (
    <div className="flex flex-col h-screen app-glass-shell overflow-hidden font-sans">
      <Topbar />
      
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Panel - Chat */}
        <div 
          style={{ width: `${leftWidth}%` }} 
          className={`app-glass-sidebar flex-shrink-0 flex flex-col relative min-w-[280px] transition-opacity duration-300 ${activePanel === 'chat' ? 'opacity-100' : 'opacity-90'}`}
          onClick={() => updateState({ activePanel: 'chat' })}
        >
          <ChatPanel />
        </div>
        
        {/* Resize Handle */}
        <div 
          className={`w-px cursor-col-resize z-20 relative flex-shrink-0 bg-white/35 hover:bg-orange-400/60 active:bg-orange-500 transition-colors group`}
          onMouseDown={() => setIsDragging(true)}
        >
          {/* Extended hit area for easier dragging */}
          <div className="absolute inset-y-0 -left-2 -right-2 cursor-col-resize group-hover:bg-white/10" />
          
          {/* Width Indicator */}
          {showWidthIndicator && (
            <div className="absolute top-1/2 left-4 -translate-y-1/2 glass-card-strong text-stone-800 text-[10px] px-2 py-1 rounded-md shadow-lg font-mono whitespace-nowrap pointer-events-none z-50 animate-in fade-in zoom-in duration-200">
              Chat: {Math.round(leftWidth)}%
            </div>
          )}
        </div>
        
        {/* Center Panel - Output */}
        <div 
          className={`flex-1 flex flex-col min-w-[400px] relative transition-opacity duration-300 ${activePanel === 'output' ? 'opacity-100' : 'opacity-90'}`}
          onClick={() => updateState({ activePanel: 'output' })}
        >
          <OutputPanel />
        </div>
        
        {/* Right Panel - Explorer / Agent Activity */}
        <div 
          className={`app-glass-sidebar w-[280px] lg:w-[320px] flex-shrink-0 flex flex-col border-l transition-opacity duration-300 ${activePanel === 'explorer' ? 'opacity-100' : 'opacity-90'}`}
          onClick={() => updateState({ activePanel: 'explorer' })}
        >
          <RightPanel />
        </div>
      </div>
    </div>
  )
}

export default function MainWorkspace() {
  return (
    <WorkspaceProvider>
      <WorkspaceLayout />
    </WorkspaceProvider>
  )
}
