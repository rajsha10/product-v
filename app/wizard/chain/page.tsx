'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import DiscoveryChat from '@/components/wizard/DiscoveryChat'
import ChainSelector from '@/components/wizard/ChainSelector'
import NetworkSelector from '@/components/wizard/NetworkSelector'
import AdvancedConfig from '@/components/wizard/AdvancedConfig'
import GenerateButton from '@/components/wizard/GenerateButton'
import ProgressHeader from '@/components/wizard/ProgressHeader'

function ChainStepContent() {
  const router = useRouter()
  const params = useSearchParams()
  const prompt = params.get('prompt') ?? ''

  const [selectedChain, setSelectedChain] = useState<string | null>(null)
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null)
  const [rpcUrl, setRpcUrl] = useState('')
  const [explorerUrl, setExplorerUrl] = useState('')

  function handleGenerate() {
    if (!selectedChain || !selectedNetwork) return
    router.push(`/wizard/prd?prompt=${encodeURIComponent(prompt)}`)
  }

  return (
    <main className="flex-1 flex flex-col md:flex-row min-h-0 p-4 md:p-6 gap-4 md:gap-6 overflow-hidden">
      <div className="app-glass-panel flex-1 min-h-0 p-6 md:p-10 overflow-y-auto flex flex-col">
        <div className="relative z-10 max-w-2xl w-full mx-auto flex flex-col">
          <ProgressHeader
            title="Choose where your app will run"
            subtitle="We’ll configure contracts and deployment based on your choice."
            step={2}
            totalSteps={5}
            stepName="Choose Base"
          />

          <div className="flex-1 flex flex-col gap-8">
            <ChainSelector
              selectedChain={selectedChain}
              onSelect={(chain) => {
                setSelectedChain(chain)
                setSelectedNetwork(null)
              }}
            >
              <div className="flex flex-col gap-6 pt-2 border-t border-stone-200/50 mt-4">
                <NetworkSelector
                  selectedChain={selectedChain}
                  selectedNetwork={selectedNetwork}
                  onSelect={setSelectedNetwork}
                />

                {selectedNetwork && (
                  <AdvancedConfig
                    rpcUrl={rpcUrl}
                    explorerUrl={explorerUrl}
                    onRpcChange={setRpcUrl}
                    onExplorerChange={setExplorerUrl}
                  />
                )}
              </div>
            </ChainSelector>
          </div>

          <div className="mt-12 flex justify-end">
            <GenerateButton
              onClick={handleGenerate}
              disabled={!selectedChain || !selectedNetwork}
            />
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/3 md:min-w-75 flex flex-col justify-end">
        <DiscoveryChat />
      </div>
    </main>
  )
}

export default function ChainPage() {
  return (
    <Suspense>
      <ChainStepContent />
    </Suspense>
  )
}
