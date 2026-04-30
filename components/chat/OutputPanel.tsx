'use client'

import { useState, useEffect } from 'react'
import { Code2, MonitorPlay, Maximize2, FileCode2 } from 'lucide-react'
import CodeEditor from './CodeEditor'
import PreviewPanel from './PreviewPanel'
import { useWorkspace } from './WorkspaceContext'

export default function OutputPanel() {
  const { state } = useWorkspace()
  const { activeFile, fileContentUpdatedAt, previewUpdatedAt } = state

  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('preview')
  const [flashCode, setFlashCode] = useState(false)
  const [flashPreview, setFlashPreview] = useState(false)

  useEffect(() => {
    if (fileContentUpdatedAt) {
      setActiveTab('code')
      setFlashCode(true)
      const timer = setTimeout(() => setFlashCode(false), 500)
      return () => clearTimeout(timer)
    }
  }, [fileContentUpdatedAt])

  useEffect(() => {
    if (previewUpdatedAt) {
      setActiveTab('preview')
      setFlashPreview(true)
      const timer = setTimeout(() => setFlashPreview(false), 800)
      return () => clearTimeout(timer)
    }
  }, [previewUpdatedAt])

  return (
    <div className="flex flex-col h-full">
      {/* Header Tabs */}
      <div
        className="flex items-center justify-between px-4 h-12 shrink-0 z-10 backdrop-blur-xl"
        style={{ borderBottom: '1px solid var(--glass-border)', background: 'var(--glass-bg)' }}
      >
        <div
          className="flex items-center gap-1 p-1 rounded-lg border shadow-inner"
          style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
        >
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-300 ${
              activeTab === 'code'
                ? 'neutral-primary shadow-sm ring-1 ring-white/40'
                : ''
            }`}
            style={activeTab !== 'code' ? { color: 'var(--text-muted)' } : undefined}
            onMouseEnter={(e) => { if (activeTab !== 'code') e.currentTarget.style.color = 'var(--text-heading)' }}
            onMouseLeave={(e) => { if (activeTab !== 'code') e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            <Code2 size={14} className={flashCode && activeTab !== 'code' ? 'text-blue-400 animate-pulse' : ''} />
            Code
            {activeTab === 'code' && <span className="text-[10px] text-white/80 ml-1 font-normal opacity-90">Editing</span>}
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-300 ${
              activeTab === 'preview'
                ? 'neutral-primary shadow-sm ring-1 ring-white/40'
                : ''
            }`}
            style={activeTab !== 'preview' ? { color: 'var(--text-muted)' } : undefined}
            onMouseEnter={(e) => { if (activeTab !== 'preview') e.currentTarget.style.color = 'var(--text-heading)' }}
            onMouseLeave={(e) => { if (activeTab !== 'preview') e.currentTarget.style.color = 'var(--text-muted)' }}
          >
            <MonitorPlay size={14} className={flashPreview && activeTab !== 'preview' ? 'text-purple-400 animate-pulse' : ''} />
            Preview
            {activeTab === 'preview' && <span className="text-[10px] text-white/80 ml-1 font-normal opacity-90">Live</span>}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="p-1.5 rounded-md transition-all duration-200"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-heading)'; e.currentTarget.style.background = 'var(--glass-bg)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}
          >
            <Maximize2 size={14} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.04)' }}>
        {!activeFile && !fileContentUpdatedAt && !previewUpdatedAt ? (
          <div className="flex flex-col items-center justify-center gap-4 animate-in fade-in duration-500" style={{ color: 'var(--text-muted)' }}>
            <div className="glass-card w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/28 to-transparent translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000" />
              <FileCode2 size={24} style={{ color: 'var(--text-muted)' }} />
            </div>
            <p className="text-sm tracking-wide" style={{ color: 'var(--text-body)' }}>Select a file to start editing</p>
          </div>
        ) : (
          <div className="absolute inset-4">
            <div
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                activeTab === 'code' ? 'opacity-100 translate-y-0 z-10 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none z-0'
              }`}
            >
              <div className={`w-full h-full transition-all duration-300 ${flashCode ? 'ring-2 ring-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)] rounded-xl' : ''}`}>
                <CodeEditor file={activeFile} />
              </div>
            </div>

            <div
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                activeTab === 'preview' ? 'opacity-100 translate-y-0 z-10 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none z-0'
              }`}
            >
              <div className={`w-full h-full transition-all duration-500 ${flashPreview ? 'brightness-125' : 'brightness-100'}`}>
                <PreviewPanel />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
