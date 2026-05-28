'use client'

import { useEffect, useState } from 'react'

const MESSAGES = [
  '문제를 분석하는 중...',
  'AI가 열심히 생각하는 중...',
  '유사 문제를 만드는 중...',
  '핵심 개념을 정리하는 중...',
  '빈칸 문제를 생성하는 중...',
  '거의 다 됐어요! 조금만 기다려줘...',
]

interface Props {
  phase: 'analyzing' | 'generating'
}

export default function LoadingSpinner({ phase }: Props) {
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="simple-card p-10 text-center animate-slide-up">
      <div className="flex justify-center mb-6">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
          <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
        </div>
      </div>

      <h3 className="text-base font-bold text-slate-700 mb-2">
        {phase === 'analyzing' ? '문제 분석 중' : '문제 생성 중'}
      </h3>
      <p className="text-slate-400 text-sm transition-all duration-500">
        {MESSAGES[msgIndex]}
      </p>

      <div className="mt-5 h-1.5 bg-slate-100 rounded-full overflow-hidden max-w-xs mx-auto">
        <div
          className="h-full bg-blue-600 rounded-full animate-pulse-bar"
          style={{ width: '60%' }}
        />
      </div>
    </div>
  )
}
