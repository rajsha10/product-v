'use client'

export default function DiscoveryChat() {
  return (
    <div className="glass-card-strong flex flex-col h-full rounded-2xl p-6 overflow-hidden relative">
      {/* Decorative gradient orb */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/24 to-transparent pointer-events-none" />

      <div className="flex-1 flex flex-col justify-end space-y-6 z-10">
        
        {/* Assistant Message */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
             <span className="text-[10px] font-bold text-[var(--text-primary)]">AI</span>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-2xl rounded-tl-none px-4 py-3 text-[13px] text-[var(--text-primary)] leading-relaxed shadow-sm backdrop-blur-xl">
            <p>Let&apos;s choose the blockchain for your project.</p>
            <p className="mt-2 text-[var(--text-muted)]">I&apos;ve provided some common options on the right, or you can ask me to configure a custom one.</p>
          </div>
        </div>

        {/* Input Area */}
        <div className="mt-auto pt-4 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-white/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition duration-500" />
          <div className="relative bg-white/10 border border-white/20 rounded-xl p-2 flex items-center gap-2 backdrop-blur-md">
            <input 
              type="text" 
              placeholder="Type to chat or select an option..." 
              className="bg-transparent border-none outline-none text-[13px] px-2 w-full text-[var(--text-primary)] placeholder:text-white/30"
              disabled
            />
            <button className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 transition-colors hover:bg-white/20 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
