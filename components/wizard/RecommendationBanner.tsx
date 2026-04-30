'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

interface RecommendationBannerProps {
  prompt: string
}

export default function RecommendationBanner({ prompt }: RecommendationBannerProps) {
  if (!prompt) return null

  // Extract a "clean" version of the prompt for the UI
  const displayIdea = prompt.length > 40 ? `"${prompt.substring(0, 40)}..."` : `"${prompt}"`
  
  // Heuristic-based recommendation (mocking AI intelligence)
  const isStaking = prompt.toLowerCase().includes('stake') || prompt.toLowerCase().includes('staking')
  const isNft = prompt.toLowerCase().includes('nft') || prompt.toLowerCase().includes('collectible')
  const recommendedTemplate = isStaking 
    ? 'Staking Template' 
    : isNft 
      ? 'NFT Collection' 
      : 'Blank Start'

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 p-5 rounded-2xl ai-card flex gap-5 items-center relative overflow-hidden group"
    >
      {/* Background Glow - removed orange */}
      <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/5 blur-[60px] rounded-full pointer-events-none group-hover:bg-white/8 transition-all duration-700" />
      
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] shrink-0 relative z-10 shadow-inner border border-white/[0.05]">
        <Sparkles className="w-5 h-5 text-white" />
      </div>

      <div className="relative z-10 flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-[11px] font-black text-white/50 uppercase tracking-[0.15em]">
            AI Recommendation
          </h4>
          <div className="h-px flex-1 bg-white/10" />
        </div>
        
        <p className="text-[15px] text-white font-semibold leading-tight">
          Based on your idea <span className="text-white/60">→ {displayIdea}</span>
        </p>
        
        <div className="mt-2 flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-white/40" />
          <p className="text-[13px] text-white/70 font-medium">
            Start with <span className="text-white font-bold decoration-white/30 decoration-2 underline-offset-4">{recommendedTemplate}</span>
          </p>
        </div>
      </div>
      
      {/* Animated Arrow on far right */}
      <div className="hidden md:block pr-2">
        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
