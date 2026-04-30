'use client'

import React from 'react'
import { motion, LayoutGroup } from 'framer-motion'

const CHAINS = [
  { id: 'evm', title: 'EVM', description: 'Ethereum Virtual Machine compatible networks' },
  { id: 'svm', title: 'SVM', description: 'Solana Virtual Machine networks' },
  { id: 'aptos', title: 'Aptos', description: 'Move-based layer 1 blockchain' },
  { id: 'stellar', title: 'Stellar', description: 'Open network for money and data' },
]

interface ChainSelectorProps {
  selectedChain: string | null
  onSelect: (id: string) => void
  children?: React.ReactNode
}

export default function ChainSelector({ selectedChain, onSelect, children }: ChainSelectorProps) {
  const selectedChainData = CHAINS.find((c) => c.id === selectedChain)
  const unselectedChains = CHAINS.filter((c) => c.id !== selectedChain)

  return (
    <div className="space-y-4">
      <h3 className="text-[13px] uppercase tracking-widest font-semibold mb-6" style={{ color: 'var(--text-muted)' }}>
        1. Select Ecosystem
      </h3>

      <LayoutGroup>
        <div className="relative">
          {!selectedChain ? (
            <motion.div className="grid grid-cols-2 gap-4" layout>
              {CHAINS.map((chain) => (
                <motion.div
                  layoutId={`card-${chain.id}`}
                  key={chain.id}
                  layout
                  onClick={() => onSelect(chain.id)}
                  className="glass-card relative group cursor-pointer p-5 rounded-2xl border transition-colors duration-300"
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  style={{ borderColor: 'var(--glass-border)' }}
                  whileHover={{ borderColor: 'rgba(255,255,255,0.25)' }}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-30" style={{ mixBlendMode: 'overlay' }} />

                  <motion.div layout="position" className="relative z-10 flex flex-col gap-2">
                    <motion.h4 layout="position" className="text-base font-semibold transition-colors" style={{ color: 'var(--text-primary)' }}>
                      {chain.title}
                    </motion.h4>
                    <motion.p layout="position" className="text-[12px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {chain.description}
                    </motion.p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div className="flex flex-row items-start gap-4" layout>
              {/* EXPANDED CARD */}
              <motion.div
                key={`expanded-${selectedChainData?.id}`}
                layoutId={`card-${selectedChainData?.id}`}
                layout
                className="glass-card relative w-[75%] p-6 rounded-2xl border overflow-hidden flex flex-col"
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                style={{ borderColor: 'var(--text-primary)', boxShadow: '0 16px 34px rgba(255,255,255,0.08)' }}
              >


                <motion.div layout="position" className="relative z-10 flex flex-col gap-2">
                  <motion.h4 layout="position" className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {selectedChainData?.title}
                  </motion.h4>
                  <motion.p layout="position" className="text-[12px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {selectedChainData?.description}
                  </motion.p>
                </motion.div>

                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="relative z-10 w-full"
                >
                  {children}
                </motion.div>

                <motion.div
                  layoutId={`indicator-${selectedChainData?.id}`}
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[var(--text-primary)] shadow-[0_0_10px_rgba(255,255,255,0.4)]"
                />
              </motion.div>

              {/* PILLS */}
              <motion.div className="flex-1 flex flex-col gap-3" layout>
                {unselectedChains.map((chain) => (
                  <motion.div
                    layoutId={`card-${chain.id}`}
                    key={chain.id}
                    onClick={() => onSelect(chain.id)}
                    className="glass-card cursor-pointer px-4 py-3 rounded-xl border flex items-center justify-between group transition-colors duration-300"
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    style={{ borderColor: 'var(--glass-border)' }}
                    whileHover={{ borderColor: 'rgba(255,255,255,0.20)' }}
                  >
                    <motion.div layout="position" className="flex flex-col gap-0.5">
                      <motion.span layout="position" className="text-[13px] font-semibold transition-colors" style={{ color: 'var(--text-primary)' }}>
                        {chain.title}
                      </motion.span>
                      <motion.span layout="position" className="text-[10px] transition-colors" style={{ color: 'var(--text-muted)' }}>
                        {chain.id.toUpperCase()}
                      </motion.span>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </div>
      </LayoutGroup>
    </div>
  )
}
