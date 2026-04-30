'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ProgressHeader from '@/components/wizard/ProgressHeader'
import ModeSelector from '@/components/wizard/ModeSelector'
import NavigationButtons from '@/components/wizard/NavigationButtons'

function ChooseModeContent() {
  const router = useRouter()
  const params = useSearchParams()
  const prompt = params.get('prompt') ?? ''
  const [selectedMode, setSelectedMode] = useState<string | null>(null)

  function handlePrevious() {
    router.push(`/wizard/prd?prompt=${encodeURIComponent(prompt)}`)
  }

  function handleNext() {
    if (!selectedMode) return
    router.push(`/chat?prompt=${encodeURIComponent(prompt)}&mode=${selectedMode}`)
  }

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-8 lg:p-12 overflow-y-auto">
      <div className="w-full max-w-2xl opacity-0 animate-slide-up">
        <ProgressHeader
          title="How would you like to build?"
          subtitle="Choose the experience that fits your flow"
          step={4}
          totalSteps={5}
          stepName="Configure"
        />

        <div className="mt-8 mb-12">
          <ModeSelector
            selectedMode={selectedMode}
            onSelect={setSelectedMode}
          />
        </div>

        <div className="pt-8">
          <NavigationButtons
            onPrevious={handlePrevious}
            onNext={handleNext}
            nextDisabled={!selectedMode}
            nextLabel="Build & Deploy"
          />
        </div>
      </div>
    </main>
  )
}

export default function ChooseModePage() {
  return (
    <Suspense>
      <ChooseModeContent />
    </Suspense>
  )
}
