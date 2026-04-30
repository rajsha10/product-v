'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ProgressHeader from '@/components/wizard/ProgressHeader'
import TemplateSelector from '@/components/wizard/TemplateSelector'
import RecommendationBanner from '@/components/wizard/RecommendationBanner'
import NavigationButtons from '@/components/wizard/NavigationButtons'

function WizardContent() {
  const router = useRouter()
  const params = useSearchParams()
  const prompt = params.get('prompt') ?? ''

  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  function handlePrevious() {
    router.push('/')
  }

  function handleNext() {
    if (!selectedTemplate) return
    router.push(`/wizard/chain?prompt=${encodeURIComponent(prompt)}`)
  }

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-8 overflow-y-auto main-panel">
      <div className="w-full max-w-3xl">
        <ProgressHeader
          title="Choose how you want to start"
          subtitle="Start from a base or build from scratch. You can customize everything later."
          step={1}
          totalSteps={5}
          stepName="Define Idea"
        />

        <RecommendationBanner prompt={prompt} />

        <div className="my-8">
          <TemplateSelector onSelect={(id) => setSelectedTemplate(id)} />
        </div>

        <div className="mt-12">
          <NavigationButtons
            onPrevious={handlePrevious}
            onNext={handleNext}
            nextDisabled={!selectedTemplate}
          />
        </div>
      </div>
    </main>
  )
}

export default function WizardPage() {
  return (
    <Suspense>
      <WizardContent />
    </Suspense>
  )
}
