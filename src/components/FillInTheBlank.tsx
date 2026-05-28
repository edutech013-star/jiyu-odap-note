'use client'

import { useState } from 'react'
import { ConceptData } from '@/utils/prompts'

interface Props { data: ConceptData }

type Status = 'idle' | 'correct' | 'wrong'

export default function FillInTheBlank({ data }: Props) {
  const { fillInTheBlank } = data
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [statuses, setStatuses] = useState<Record<number, Status>>({})
  const [showAll, setShowAll] = useState(false)
  const [score, setScore] = useState<number | null>(null)

  const handleChange = (num: number, val: string) => {
    setAnswers((prev) => ({ ...prev, [num]: val }))
    if (statuses[num]) setStatuses((prev) => ({ ...prev, [num]: 'idle' }))
  }

  const checkOne = (num: number, answer: string) => {
    const userAns = (answers[num] ?? '').trim()
    const isCorrect = userAns === answer.trim() || userAns.includes(answer.trim()) || answer.trim().includes(userAns)
    setStatuses((prev) => ({ ...prev, [num]: isCorrect ? 'correct' : 'wrong' }))
  }

  const checkAll = () => {
    const newStatuses: Record<number, Status> = {}
    let correct = 0
    fillInTheBlank.forEach(({ number, answer }) => {
      const userAns = (answers[number] ?? '').trim()
      const isCorrect = userAns === answer.trim() || userAns.includes(answer.trim()) || answer.trim().includes(userAns)
      newStatuses[number] = isCorrect ? 'correct' : 'wrong'
      if (isCorrect) correct++
    })
    setStatuses(newStatuses)
    setScore(correct)
  }

  const reset = () => {
    setAnswers({})
    setStatuses({})
    setScore(null)
    setShowAll(false)
  }

  const renderSentence = (sentence: string, num: number, answer: string) => {
    const parts = sentence.split('_____')
    return (
      <span className="text-slate-700 text-sm leading-relaxed">
        {parts[0]}
        <input
          type="text"
          value={answers[num] ?? ''}
          onChange={(e) => handleChange(num, e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkOne(num, answer)}
          className={`fill-blank-input ${statuses[num] === 'correct' ? 'correct' : statuses[num] === 'wrong' ? 'wrong' : ''}`}
          placeholder="정답 입력"
        />
        {parts[1] ?? ''}
      </span>
    )
  }

  return (
    <section className="simple-card p-6 mb-5 animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-slate-700 flex items-center gap-2">
          <span>✏️</span> 빈칸 채우기 문제
          <span className="text-sm font-normal text-slate-400">(10문제)</span>
        </h2>
        {score !== null && (
          <div className="text-right">
            <span className="text-2xl font-black" style={{ color: score >= 8 ? '#16a34a' : score >= 5 ? '#d97706' : '#dc2626' }}>
              {score}/10
            </span>
            <p className="text-xs text-slate-400">
              {score >= 8 ? '완벽해요!' : score >= 5 ? '잘 했어요!' : '다시 도전!'}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {fillInTheBlank.map(({ number, sentence, answer, hint }) => (
          <div
            key={number}
            className={`border rounded-lg p-4 transition-all ${
              statuses[number] === 'correct'
                ? 'border-green-300 bg-green-50'
                : statuses[number] === 'wrong'
                ? 'border-red-300 bg-red-50'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="answer-badge shrink-0">{number}</span>
              <div className="flex-1">
                <div className="mb-2">
                  {renderSentence(sentence, number, answer)}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => checkOne(number, answer)}
                    className="text-xs bg-white hover:bg-slate-100 text-slate-600 px-3 py-1 rounded-md border border-slate-200 transition-all font-semibold"
                  >
                    확인
                  </button>
                  <span className="text-slate-400 text-xs">💡 {hint}</span>
                  {statuses[number] === 'correct' && (
                    <span className="text-green-600 text-xs font-bold">✓ 정답!</span>
                  )}
                  {statuses[number] === 'wrong' && (
                    <span className="text-red-500 text-xs font-bold">✗ 틀렸어요</span>
                  )}
                  {(showAll || statuses[number] === 'wrong') && (
                    <span className="text-slate-500 text-xs">정답: <strong>{answer}</strong></span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2.5 mt-5 flex-wrap">
        <button className="primary-btn px-5 py-2 text-sm" onClick={checkAll}>
          전체 채점
        </button>
        <button
          className="px-5 py-2 text-sm bg-white hover:bg-slate-50 text-slate-600 rounded-lg border border-slate-200 transition-all font-semibold"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? '정답 숨기기' : '정답 보기'}
        </button>
        <button
          className="px-5 py-2 text-sm bg-white hover:bg-slate-50 text-slate-500 rounded-lg border border-slate-200 transition-all font-semibold"
          onClick={reset}
        >
          다시 풀기
        </button>
      </div>
    </section>
  )
}
