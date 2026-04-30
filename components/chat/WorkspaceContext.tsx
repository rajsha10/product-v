'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

export type AgentStepStatus = 'pending' | 'active' | 'done'

export interface AgentStep {
  id: string
  text: string
  status: AgentStepStatus
  time?: string
}

export interface ExecutionBlock {
  intent: string
  actions: { text: string; done: boolean }[]
  results: string[]
}

export interface WorkspaceState {
  activeFile: string | null
  fileContentUpdatedAt: number | null
  previewUpdatedAt: number | null
  agentSteps: AgentStep[]
  activePanel: 'chat' | 'output' | 'explorer'
  mode: 'agentic' | 'manual'
}

interface WorkspaceContextType {
  state: WorkspaceState
  updateState: (updates: Partial<WorkspaceState>) => void
  triggerCodeUpdate: () => void
  triggerPreviewUpdate: () => void
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined)

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WorkspaceState>({
    activeFile: null,
    fileContentUpdatedAt: null,
    previewUpdatedAt: null,
    agentSteps: [
      { id: '1', text: 'Analyzing project requirements', status: 'done', time: '12:00 PM' },
      { id: '2', text: 'Setting up Next.js app router', status: 'done', time: '12:01 PM' },
    ],
    activePanel: 'chat',
    mode: 'agentic'
  })

  const updateState = (updates: Partial<WorkspaceState>) => {
    setState(prev => ({ ...prev, ...updates }))
  }

  const triggerCodeUpdate = () => updateState({ fileContentUpdatedAt: Date.now() })
  const triggerPreviewUpdate = () => updateState({ previewUpdatedAt: Date.now() })

  return (
    <WorkspaceContext.Provider value={{ state, updateState, triggerCodeUpdate, triggerPreviewUpdate }}>
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) throw new Error('useWorkspace must be used within WorkspaceProvider')
  return context
}
