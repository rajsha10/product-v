'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight, Code, Zap } from 'lucide-react'
import { useState } from 'react'

export default function HeroPreview() {
  const [activeTab, setActiveTab] = useState<'contract' | 'deployment'>('contract')

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto mt-12 overflow-hidden"
    >
      <div className="glass-card-strong rounded-2xl overflow-hidden border-white/25 shadow-2xl">
        {/* Header/Tabs */}
        <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('contract')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-all ${
                activeTab === 'contract' 
                ? 'bg-white/15 text-[var(--text-heading)]' 
                : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300'
              }`}
            >
              Contract.sol
            </button>
            <button
              onClick={() => setActiveTab('deployment')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-all ${
                activeTab === 'deployment' 
                ? 'bg-white/15 text-[var(--text-heading)]' 
                : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300'
              }`}
            >
              Deployment Steps
            </button>
          </div>
          <div className="flex gap-1.5 px-2">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
          </div>
        </div>

        {/* Content Area */}
        <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[160px] bg-black/5 dark:bg-white/5">
          {activeTab === 'contract' ? (
            <div className="space-y-1">
              <div className="text-emerald-600/90 dark:text-emerald-400/80 italic text-[12px] mb-2">// Auto-generated Solidity logic</div>
              <div className="flex gap-4">
                <span className="text-stone-400 dark:text-stone-600 w-4 select-none">1</span>
                <span><span className="text-orange-500 dark:text-orange-400">function</span> <span className="text-blue-500 dark:text-blue-400">stake</span>(uint256 amount) <span className="text-purple-500 dark:text-purple-400">external</span> {"{"}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-stone-400 dark:text-stone-600 w-4 select-none">2</span>
                <span className="pl-4 text-stone-600 dark:text-stone-400">require(amount &gt; 0, "Invalid amount");</span>
              </div>
              <div className="flex gap-4">
                <span className="text-stone-400 dark:text-stone-600 w-4 select-none">3</span>
                <span className="pl-4 text-stone-600 dark:text-stone-400">balances[msg.sender] += amount;</span>
              </div>
              <div className="flex gap-4">
                <span className="text-stone-400 dark:text-stone-600 w-4 select-none">4</span>
                <span>{"}"}</span>
              </div>
              <div className="flex gap-4 pt-1">
                <span className="text-stone-400 dark:text-stone-600 w-4 select-none">5</span>
                <span><span className="text-orange-500 dark:text-orange-400">function</span> <span className="text-blue-500 dark:text-blue-400">withdraw</span>() <span className="text-purple-500 dark:text-purple-400">external</span> {"{"} ... {"}"}</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3 py-1">
              <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                <div className="p-1 rounded bg-emerald-500/10"><Check size={14} /></div>
                <span>Compiling smart contracts...</span>
              </div>
              <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                <div className="p-1 rounded bg-emerald-500/10"><Check size={14} /></div>
                <span>Optimizing bytecode (EVM Compatible)</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--vibrant-orange)]">
                <div className="p-1 rounded bg-orange-500/10 animate-pulse"><ArrowRight size={14} /></div>
                <span className="font-medium">Connecting to Sepolia Testnet...</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Checklist */}
        <div className="px-5 py-4 bg-white/10 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 justify-center sm:justify-start">
          <div className="flex items-center gap-2 text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
            <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Check size={10} strokeWidth={3} />
            </div>
            Contract Generated
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
            <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <Check size={10} strokeWidth={3} />
            </div>
            UI Scaffold Ready
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--vibrant-orange)]">
            <div className="w-4 h-4 rounded-full bg-orange-500/20 flex items-center justify-center animate-pulse">
              <ArrowRight size={10} strokeWidth={3} />
            </div>
            Deploy to testnet
          </div>
        </div>
      </div>

      {/* Decorative Label */}
      <div className="mt-4 flex justify-center items-center gap-2 text-[11px] font-bold tracking-[0.15em] uppercase text-stone-400 dark:text-stone-600">
        <Zap size={12} className="text-amber-500" />
        Live Visualization Preview
      </div>
    </motion.div>
  )
}
