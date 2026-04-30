'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'

const STEPS = [
  { label: 'Define Idea', feedback: 'Refining your vision...' },
  { label: 'Choose Base', feedback: 'Choosing best starting point...' },
  { label: 'Generate Plan', feedback: 'Architecting your solution...' },
  { label: 'Configure', feedback: 'Fine-tuning parameters...' },
  { label: 'Build & Deploy', feedback: 'Finalizing environment...' },
]

interface StepSidebarProps {
  currentStep: number
  onStepClick?: (step: number) => void
}

export default function StepSidebar({ currentStep, onStepClick }: StepSidebarProps) {
  return (
    <aside className="flex flex-col relative w-full py-2 space-y-[6px]">
      {STEPS.map((step, i) => {
        const stepNum = i + 1
        const isActive = stepNum === currentStep
        const isDone = stepNum < currentStep
        const isUpcoming = stepNum > currentStep
        const isClickable = onStepClick && (isDone || isActive)

        return (
          <div
            key={step.label}
            className={[
              'group relative flex flex-col py-3 px-4 rounded-xl transition-all duration-300',
              'hover:bg-white/[0.04]',
              isClickable ? 'cursor-pointer active:scale-[0.98]' : '',
            ].join(' ')}
            onClick={() => isClickable && onStepClick(stepNum)}
          >
            {/* Active Step Highlight */}
            {isActive && (
              <motion.div
                layoutId="active-step-bg"
                className="absolute inset-0 z-0 rounded-xl bg-white/[0.06] border border-white/[0.06]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
            )}

            <div className="relative z-10 flex items-center gap-4">
              {/* State Indicator Icon */}
              <div className="flex items-center justify-center w-6 h-6 shrink-0">
                <AnimatePresence mode="wait">
                  {isDone ? (
                    <motion.div
                      key="done"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                    >
                      <Check className="w-5 h-5 text-[var(--text-primary)]" strokeWidth={3} />
                    </motion.div>
                  ) : isActive ? (
                    <motion.div
                      key="active"
                      initial={{ x: -5, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 5, opacity: 0 }}
                    >
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      >
                        <ArrowRight className="w-5 h-5 text-[var(--text-primary)]" strokeWidth={3} />
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="upcoming"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.4 }}
                      className="w-2 h-2 rounded-full bg-[var(--text-muted)]"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Label */}
              <span
                className={[
                  'text-[15px] font-semibold transition-all duration-300',
                  isActive 
                    ? 'text-[var(--text-primary)]' 
                    : isDone 
                      ? 'text-[var(--text-secondary)]' 
                      : 'text-[var(--text-muted)]',
                  isActive ? 'scale-[1.02] origin-left' : ''
                ].join(' ')}
              >
                {step.label}
              </span>
            </div>

            {/* Micro-Feedback Message */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 4 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative z-10 ml-10 overflow-hidden"
                >
                  <p className="text-[12px] text-[var(--text-muted)] font-medium italic leading-tight">
                    {step.feedback}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </aside>
  )
}
