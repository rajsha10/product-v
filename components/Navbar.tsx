'use client'

import { HoverBorderGradient } from './ui/HoverBorderGradient'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-5 sm:px-6">
      <div
        className="
          max-w-5xl mx-auto flex items-center justify-between
          px-5 py-3 sm:px-6
          glass
          rounded-full relative overflow-hidden
          transition-all duration-500
        "
      >
        {/* Logo */}
        <span
          className="text-[16px] font-bold tracking-tight select-none relative z-10 text-[var(--text-primary)]"
        >
          unknown<span className="text-orange-500">.</span>
        </span>

        {/* Right side controls */}
        <div className="flex items-center gap-3 relative z-10">
          {/* Connect Wallet */}
          <HoverBorderGradient
            id="connect-wallet-btn"
            containerClassName="cursor-pointer"
            className="text-[14px] font-semibold"
          >

            Connect Wallet
          </HoverBorderGradient>
        </div>
      </div>
    </header>
  )
}


