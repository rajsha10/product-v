export default function PreviewPanel() {
  return (
    <div className="w-full h-full bg-white/18 rounded-xl overflow-hidden flex flex-col shadow-lg border border-white/35 backdrop-blur-xl">
      {/* Fake Browser Bar */}
      <div className="h-10 bg-white/18 border-b border-white/35 flex items-center px-4 gap-2 backdrop-blur-xl">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-rose-400/70"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400/70"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400/70"></div>
        </div>
        <div className="ml-4 flex-1">
          <div className="bg-white/22 rounded-md h-6 w-full max-w-sm mx-auto flex items-center px-3 text-[11px] text-stone-600 font-mono border border-white/30">
            localhost:3000
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 bg-gradient-to-br from-orange-50/70 via-rose-100/50 to-violet-200/45 flex items-center justify-center text-stone-950">
        <h1 className="text-4xl font-bold sunset-text-gradient">Hello World</h1>
      </div>
    </div>
  )
}
