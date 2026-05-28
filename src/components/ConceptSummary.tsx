'use client'

import { useState } from 'react'
import { ConceptData } from '@/utils/prompts'

interface Props { data: ConceptData }

export default function ConceptSummary({ data }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { conceptSummary } = data

  return (
    <section className="simple-card p-6 mb-5 animate-slide-up">
      <h2 className="text-base font-bold text-slate-700 mb-1 flex items-center gap-2">
        <span>📚</span> 단원 핵심 개념 정리
      </h2>
      <p className="text-slate-400 text-sm mb-5">{conceptSummary.unit}</p>

      <div className="space-y-2.5 mb-5">
        {conceptSummary.mainConcepts.map((mc, i) => (
          <div key={i} className="border border-slate-200 rounded-lg overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-all"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span className="font-semibold text-slate-700 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                {mc.concept}
              </span>
              <span className="text-slate-400 text-sm">{openIndex === i ? '▲' : '▼'}</span>
            </button>
            {openIndex === i && (
              <div className="px-4 pb-4 border-t border-slate-100">
                <p className="text-slate-600 text-sm leading-relaxed mt-3 mb-3">{mc.explanation}</p>
                {mc.examples.length > 0 && (
                  <div>
                    <p className="text-slate-400 text-xs mb-2">예시</p>
                    <ul className="space-y-1">
                      {mc.examples.map((ex, j) => (
                        <li key={j} className="text-sm text-slate-600 flex gap-2">
                          <span className="text-blue-400 mt-0.5">›</span> {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {conceptSummary.keyTerms.length > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-bold text-slate-600 mb-3">핵심 용어</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {conceptSummary.keyTerms.map((kt, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <span className="font-bold text-slate-700 text-sm">{kt.term}</span>
                <span className="text-slate-400 mx-2 text-xs">—</span>
                <span className="text-slate-600 text-sm">{kt.definition}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {conceptSummary.importantFormulas.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-slate-600 mb-3">중요 공식·법칙</h3>
          <div className="space-y-2">
            {conceptSummary.importantFormulas.map((f, i) => (
              <div
                key={i}
                className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5 text-sm font-mono text-blue-800"
              >
                {f}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
