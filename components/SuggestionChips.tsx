'use client'

const SUGGESTIONS = [
  {
    label: 'Staking dashboard',
    prompt: 'Build a comprehensive staking dashboard with yield analytics',
  },
  {
    label: 'Token swap interface',
    prompt: 'Create a high-performance token swap interface with AMM integration',
  },
  {
    label: 'DAO governance system',
    prompt: 'Generate a full DAO governance system with treasury management',
  },
]

interface SuggestionChipsProps {
  onSelect: (text: string) => void
}

export default function SuggestionChips({ onSelect }: SuggestionChipsProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-wrap justify-center gap-3 px-1 sm:px-0">
      {SUGGESTIONS.map((suggestion) => (
        <button
          key={suggestion.label}
          onClick={() => onSelect(suggestion.prompt)}
          className="chip"
        >
          {suggestion.label}
        </button>
      ))}
    </div>
  )
}

