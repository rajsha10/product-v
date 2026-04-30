'use client'

import { useState, useEffect } from 'react'
import TemplateCard from './TemplateCard'

type TemplateId = 'blank' | null

interface TemplateSelectorProps {
  onSelect: (id: TemplateId) => void
}

const TEMPLATES = [
  {
    id: 'blank' as const,
    title: 'Blank Start',
    description: 'Build everything from scratch',
    disabled: false,
  },
  {
    id: null,
    title: 'Audited Templates (soon)',
    description: 'Pre-built secure contracts',
    disabled: true,
  },
]

export default function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  const [selected, setSelected] = useState<TemplateId>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(t)
  }, [])

  function handleSelect(id: TemplateId) {
    setSelected(id)
    onSelect(id)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {TEMPLATES.map((tpl, i) => (
        <div
          key={tpl.title}
          className="transition-all duration-300 ease-out h-full"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(10px)',
            transitionDelay: `${i * 80}ms`,
          }}
        >
          <TemplateCard
            title={tpl.title}
            description={tpl.description}
            disabled={tpl.disabled}
            selected={selected === tpl.id && tpl.id !== null}
            badge={tpl.badge}
            onClick={tpl.disabled ? undefined : () => handleSelect(tpl.id as TemplateId)}
          />
        </div>
      ))}
    </div>
  )
}
