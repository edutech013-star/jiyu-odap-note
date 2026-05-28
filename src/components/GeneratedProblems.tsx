'use client'

import { useState } from 'react'
import { Problem } from '@/utils/prompts'

interface Props { problems: Problem[] }

const TYPE_BADGE: Record<string, string> = {
  객관식: 'bg-blue-50 text-blue-600 border-blue-200',
  주관식: 'bg-purple-50 text-purple-600 border-purple-200',
  서술형: 'bg-orange-50 text-orange-600 border-orange-200',
  계산형: 'bg-green-50 text-green-600 border-green-200',
}

function ProblemCard({ problem, index }: { problem: Problem; index: number }) {
  const [showAnswer, setShowAnswer] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)

  const badgeClass = TYPE_BADGE[problem.type] ?? 'bg-slate-50 text-slate-600 border-slate-200'

  const getOptionClass = (i: number) => {
    if (!showAnswer) {
      return selected === i
        ? 'bg-blue-50 border-blue-300'
        : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300'
    }
    const answerIdx = problem.options?.findIndex((o) => o.startsWith(problem.answer.charAt(0))) ?? -1
    if (i === answerIdx) return 'bg-green-50 border-green-300'
    if (i === selected) return 'bg-red-50 border-red-300'
    return 'bg-white border-slate-100 opacity-50'
  }

  return (
    <div
      className="problem-card animate-slide-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="answer-badge">문제 {problem.number}</span>
        <span className={`text-xs px-2.5 py-0.5 rounded-md border font-semibold ${badgeClass}`}>
          {problem.type}
        </span>
        {problem.needsImage && (
          <span className="text-xs px-2.5 py-0.5 rounded-md border border-sky-200 bg-sky-50 text-sky-600 font-semibold">
            🖼️ {problem.imageDimension}
          </span>
        )}
      </div>

      <p className="text-slate-700 text-sm leading-relaxed mb-4">{problem.question}</p>

      {problem.imageUrl && (
        <div className="mb-4 rounded-lg overflow-hidden border border-slate-200">
          <img src={problem.imageUrl} alt="문제 이미지" className="w-full max-h-64 object-contain bg-slate-50" />
        </div>
      )}

      {problem.needsImage && !problem.imageUrl && problem.imageDescription && (
        <div className="mb-4 bg-sky-50 border border-sky-200 rounded-lg p-3">
          <p className="text-xs text-sky-500 mb-1">🖼️ 이미지 설명</p>
          <p className="text-sky-700 text-sm">{problem.imageDescription}</p>
        </div>
      )}

      {problem.options && problem.options.length > 0 && (
        <div className="space-y-1.5 mb-4">
          {problem.options.map((opt, i) => (
            <button
              key={i}
              className={`w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ${getOptionClass(i)}`}
              onClick={() => {
                if (!showAnswer) setSelected(i)
              }}
            >
              <span className="text-slate-700">{opt}</span>
            </button>
          ))}
        </div>
      )}

      {showAnswer ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-xs text-green-500 mb-1">✓ 정답</p>
          <p className="text-green-700 font-bold text-sm mb-2">{problem.answer}</p>
          <p className="text-xs text-green-500 mb-1">📖 해설</p>
          <p className="text-green-700 text-sm leading-relaxed">{problem.explanation}</p>
        </div>
      ) : (
        <button
          className="text-sm bg-white hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-lg border border-slate-200 transition-all font-semibold"
          onClick={() => setShowAnswer(true)}
        >
          정답 보기
        </button>
      )}
    </div>
  )
}

export default function GeneratedProblems({ problems }: Props) {
  const [showAll, setShowAll] = useState(false)

  return (
    <section className="simple-card p-6 mb-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-slate-700 flex items-center gap-2">
          <span>📝</span> 생성된 유사 문제
          <span className="text-sm font-normal text-slate-400">({problems.length}문제)</span>
        </h2>
        <button
          className="text-sm text-blue-600 hover:text-blue-800 transition-all font-semibold"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? '접기' : '전체 보기'}
        </button>
      </div>

      <div className="space-y-2">
        {(showAll ? problems : problems.slice(0, 3)).map((p, i) => (
          <ProblemCard key={p.number} problem={p} index={i} />
        ))}
      </div>

      {!showAll && problems.length > 3 && (
        <button
          className="primary-btn w-full py-3 mt-4 text-sm"
          onClick={() => setShowAll(true)}
        >
          나머지 {problems.length - 3}문제 더 보기 ▼
        </button>
      )}
    </section>
  )
}
