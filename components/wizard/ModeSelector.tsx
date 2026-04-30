'use client'

import ModeCard from './ModeCard'

interface ModeSelectorProps {
  selectedMode: string | null
  onSelect: (mode: string) => void
}

const MODES = [
  {
    id: 'agentic',
    title: 'Agentic Mode',
    description: 'Let AI drive development end-to-end. Perfect for rapid prototyping and automated builds.',
  },
  {
    id: 'manual',
    title: 'Manual Mode',
    description: 'Write code yourself with IDE assistance. Best for full control and custom logic.',
  },
]

export default function ModeSelector({ selectedMode, onSelect }: ModeSelectorProps) {
  return (
    <div className="flex flex-col gap-4 w-full">
      {MODES.map((mode, index) => (
        <div 
          key={mode.id}
          className={`opacity-0 animate-slide-up delay-${(index + 1) * 100}`}
        >
          <ModeCard
            title={mode.title}
            description={mode.description}
            selected={selectedMode === mode.id}
            onClick={() => onSelect(mode.id)}
          />
        </div>
      ))}
    </div>
  )
}
