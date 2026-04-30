import { useState, useRef, useEffect } from 'react'
import { Send, Paperclip, X } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string, files?: File[]) => void
  disabled?: boolean
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('')
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [input])

  const handleSend = () => {
    if ((input.trim() || attachedFiles.length > 0) && !disabled) {
      onSend(input.trim(), attachedFiles.length > 0 ? attachedFiles : undefined)
      setInput('')
      setAttachedFiles([])
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (files.length > 0) {
      setAttachedFiles(prev => [...prev, ...files])
    }
    // reset so same file can be re-attached after removal
    e.target.value = ''
  }

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="p-4 bg-transparent border-t border-white/[0.05]">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />

      {attachedFiles.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {attachedFiles.map((file, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 bg-white/[0.05] border border-white/[0.1] rounded-lg px-2.5 py-1 text-[11px] text-[var(--text-primary)] font-medium max-w-45"
            >
              <Paperclip size={10} className="shrink-0 text-[var(--text-secondary)]" />
              <span className="truncate">{file.name}</span>
              <button
                onClick={() => removeFile(i)}
                className="shrink-0 text-white/30 hover:text-[var(--text-primary)] transition-colors"
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="relative group bg-white/[0.03] rounded-2xl border border-white/10 focus-within:border-white/20 focus-within:bg-white/[0.05] focus-within:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 shadow-sm backdrop-blur-2xl">
        {/* Subtle red highlight */}
        <div className="absolute top-0 left-6 w-8 h-[1px] bg-[var(--status-red)] opacity-30 rounded-full" />
        
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => {
            if (!input && textareaRef.current) {
              textareaRef.current.style.height = '60px' // smooth expand on focus
            }
          }}
          onBlur={() => {
            if (!input && textareaRef.current) {
              textareaRef.current.style.height = 'auto'
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
          placeholder="Describe what to build or modify..."
          disabled={disabled}
          className="w-full min-h-[48px] max-h-[200px] bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-white/20 border-none outline-none resize-none py-4 pl-4 pr-12 custom-scrollbar disabled:opacity-50 transition-all duration-300"
          rows={1}
        />
        <div className="absolute right-2 bottom-2.5 flex items-center gap-1">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-1.5 text-white/30 hover:text-[var(--text-primary)] transition-colors rounded-md hover:bg-white/10"
            disabled={disabled}
          >
            <Paperclip size={16} />
          </button>
          <button
            onClick={handleSend}
            disabled={(!input.trim() && attachedFiles.length === 0) || disabled}
            className={`p-1.5 rounded-lg transition-all duration-300 border ${
              (input.trim() || attachedFiles.length > 0) && !disabled
                ? 'bg-white/10 border-white/20 text-[var(--text-primary)] shadow-lg hover:scale-[1.03]'
                : 'text-white/20 bg-transparent border-transparent cursor-not-allowed'
            }`}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between mt-2 px-1">
        <div className="flex items-center gap-1.5 text-[10px] text-stone-600 font-medium">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500/80"></div>
          Model: Gemini 3.1 Pro
        </div>
        <div className="text-[10px] text-stone-600">
          Press Enter to send
        </div>
      </div>
    </div>
  )
}
