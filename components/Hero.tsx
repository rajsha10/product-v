'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import PromptInput from './PromptInput'
import SuggestionChips from './SuggestionChips'
import HeroPreview from './HeroPreview'

export default function Hero() {
  const [prompt, setPrompt] = useState('')
  const router = useRouter()

  function handleSubmit() {
    if (!prompt.trim()) return
    router.push(`/wizard?prompt=${encodeURIComponent(prompt.trim())}`)
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-20">
      <div className="w-full max-w-3xl flex flex-col items-center gap-8 sm:gap-9">
        <div className="text-center space-y-6 overflow-visible">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 hero-title"
          >
            Build what you imagine.
            <span className="block mt-1">
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 bg-clip-text text-transparent">
                Deploy
              </span>
              {' '}what actually works.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-xl hero-sub"
          >
            Describe your idea. We generate contracts, UI, and deployment —
            <span className="block mt-1 font-medium">
              step by step, with full control.
            </span>
          </motion.p>

        </div>

        <div className="w-full space-y-4">
          <PromptInput
            value={prompt}
            onChange={setPrompt}
            onSubmit={handleSubmit}
          />
          <SuggestionChips onSelect={setPrompt} />
        </div>

        <HeroPreview />
      </div>
    </main>
  )
}
