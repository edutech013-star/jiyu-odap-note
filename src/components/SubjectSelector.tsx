'use client'

import { SubjectKey, SUBJECTS } from '@/utils/prompts'

const SUBJECT_META: Record<SubjectKey, { emoji: string }> = {
  korean: { emoji: '📖' },
  english: { emoji: '🌎' },
  math:    { emoji: '📐' },
  science: { emoji: '🔬' },
  history: { emoji: '🏛️' },
}

interface Props {
  selected: SubjectKey | null
  onSelect: (s: SubjectKey) => void
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <section className="simple-card p-6 mb-5">
      <h2 className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
        <span className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-blue-600 text-xs">1</span>
        과목 선택
      </h2>
      <div className="flex flex-wrap gap-2 justify-center">
        {(Object.keys(SUBJECTS) as SubjectKey[]).map((key) => {
          const { emoji } = SUBJECT_META[key]
          const isActive = selected === key
          return (
            <button
              key={key}
              className={`subject-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(key)}
            >
              <span className="mr-1.5">{emoji}</span>
              {SUBJECTS[key]}
            </button>
          )
        })}
      </div>
      {selected && (
        <p className="text-center text-sm text-slate-500 mt-3">
          선택됨: <span className="font-semibold text-blue-600">{SUBJECTS[selected]}</span>
        </p>
      )}
    </section>
  )
}
