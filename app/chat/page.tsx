import { Suspense } from 'react'
import MainWorkspace from '@/components/chat/MainWorkspace'

export const metadata = {
  title: 'Unknown - Agentic IDE',
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full app-glass-shell flex items-center justify-center text-stone-600">Loading workspace...</div>}>
      <MainWorkspace />
    </Suspense>
  )
}
