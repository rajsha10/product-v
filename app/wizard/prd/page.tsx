'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ChatPanel from '@/components/wizard/prd/ChatPanel'
import PRDPanel from '@/components/wizard/prd/PRDPanel'
import ProgressHeader from '@/components/wizard/ProgressHeader'

function PRDStepContent() {
  const router = useRouter()
  const params = useSearchParams()
  const prompt = params.get('prompt') ?? ''

  const [prdVisible, setPrdVisible] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])

  function handleProceed() {
    router.push(`/wizard/choose?prompt=${encodeURIComponent(prompt)}`)
  }

  return (
    <main className="flex-1 flex flex-col overflow-hidden px-4 pt-6 pb-4 md:px-8 md:pt-8 md:pb-6">
      <ProgressHeader
        title="Let's architect your vision together"
        subtitle="Chat with AI to define your project's technical specifications and plan."
        step={3}
        totalSteps={5}
        stepName="Generate Plan"
      />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden gap-4 md:gap-5">
        <div className="app-glass-panel flex-1 overflow-hidden flex flex-col">
          <div className="relative z-10 h-full">
            <ChatPanel
              onAnswer={setAnswers}
              onComplete={() => setPrdVisible(true)}
              onProceed={handleProceed}
              onBack={() => router.push(`/wizard/chain?prompt=${encodeURIComponent(prompt)}`)}
            />
          </div>
        </div>

        <div className="w-full md:w-[38%] flex flex-col h-64 md:h-full overflow-hidden">
          <PRDPanel
            isVisible={true}
            showProceed={prdVisible}
            onProceed={handleProceed}
            answers={answers}
          />
        </div>
      </div>
    </main>
  )
}

export default function PRDPage() {
  return (
    <Suspense>
      <PRDStepContent />
    </Suspense>
  )
}
