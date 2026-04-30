import { ChevronRight, ChevronDown, FileCode2, FileJson, Folder } from 'lucide-react'

export default function Explorer() {
  return (
    <div className="h-full overflow-y-auto p-3 custom-scrollbar">
      <div className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 mb-3 mt-1 text-[var(--text-muted)] opacity-50">
        Project Files
      </div>
 
      <div className="flex flex-col gap-0.5 text-[13px]">
        {/* Folder Example */}
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.05] text-[var(--text-secondary)] hover:text-[var(--text-primary)] group">
          <ChevronDown size={12} className="text-[var(--text-muted)]" />
          <div className="w-4 h-4 rounded-md bg-white/[0.05] border border-white/10 flex items-center justify-center">
            <Folder size={10} className="text-white/60" />
          </div>
          <span className="truncate font-medium">src</span>
        </div>
 
        {/* File Examples */}
        <div className="flex items-center gap-2 pl-7 pr-2 py-1.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.05] text-[var(--text-muted)] hover:text-[var(--text-primary)] group">
          <FileCode2 size={13} className="opacity-50 group-hover:opacity-100" />
          <span className="truncate">App.tsx</span>
        </div>
 
        <div className="flex items-center gap-2 pl-7 pr-2 py-1.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.05] text-[var(--text-muted)] hover:text-[var(--text-primary)] group">
          <FileCode2 size={13} className="opacity-50 group-hover:opacity-100" />
          <span className="truncate">index.css</span>
        </div>
 
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.05] text-[var(--text-secondary)] hover:text-[var(--text-primary)] group mt-1">
          <ChevronRight size={12} className="text-[var(--text-muted)]" />
          <div className="w-4 h-4 rounded-md bg-white/[0.05] border border-white/10 flex items-center justify-center">
            <Folder size={10} className="text-white/60" />
          </div>
          <span className="truncate font-medium">public</span>
        </div>
 
        <div className="flex items-center gap-2 pl-7 pr-2 py-1.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/[0.05] text-[var(--text-muted)] hover:text-[var(--text-primary)] group mt-1">
          <FileJson size={13} className="opacity-50 group-hover:opacity-100" />
          <span className="truncate">package.json</span>
        </div>
      </div>
    </div>
  )
}
