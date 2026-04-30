'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useMemo } from 'react'
import StepSidebar from '@/components/wizard/StepSidebar'

function WizardLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const prompt = searchParams.get('prompt') ?? ''

  const currentStep = useMemo(() => {
    if (pathname.includes('/wizard/chain')) return 2
    if (pathname.includes('/wizard/prd')) return 3
    if (pathname.includes('/wizard/choose')) return 4
    if (pathname === '/wizard') return 1
    return 1
  }, [pathname])

  const handleStepClick = (step: number) => {
    const routes: Record<number, string> = {
      1: `/wizard?prompt=${encodeURIComponent(prompt)}`,
      2: `/wizard/chain?prompt=${encodeURIComponent(prompt)}`,
      3: `/wizard/prd?prompt=${encodeURIComponent(prompt)}`,
      4: `/wizard/choose?prompt=${encodeURIComponent(prompt)}`,
    }
    if (routes[step]) router.push(routes[step])
  }

  return (
    <div className="flex h-dvh flex-col md:flex-row app-glass-shell font-sans overflow-hidden">
      {/* PERSISTENT SIDEBAR */}
      <div className="app-glass-sidebar w-full md:w-[280px] lg:w-[320px] shrink-0 flex flex-col py-5 px-6 md:py-10 md:px-8 md:sticky md:top-0 md:h-screen">
        <div className="relative z-10 mb-0 md:mb-10">
          <h1 className="text-xl font-bold tracking-tight mb-1 text-[var(--text-primary)]">Unknown</h1>
          <p className="text-[13px] text-[var(--text-secondary)]">Setup Wizard</p>
        </div>

        <div className="relative z-10 hidden md:block flex-1 overflow-y-auto pr-4 -mr-4 custom-scrollbar">
          <StepSidebar
            currentStep={currentStep}
            onStepClick={handleStepClick}
          />
        </div>

        {prompt && (
          <div className="relative z-10 hidden md:block mt-10 pt-6 border-t border-white/10 shrink-0">
            <p className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-2">
              Your prompt
            </p>
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed line-clamp-4">{prompt}</p>
          </div>
        )}
      </div>

      {/* DYNAMIC CONTENT */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden main-panel">
        {children}
      </div>
    </div>
  )
}

export default function WizardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <WizardLayoutContent>{children}</WizardLayoutContent>
    </Suspense>
  )
}
