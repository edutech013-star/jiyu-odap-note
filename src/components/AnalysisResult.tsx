'use client'

import { Analysis } from '@/utils/prompts'

const DIFF_COLOR = { 하: '#16a34a', 중: '#d97706', 상: '#dc2626' }
const DIFF_BG = { 하: '#f0fdf4', 중: '#fffbeb', 상: '#fef2f2' }
const DIFF_BORDER = { 하: '#bbf7d0', 중: '#fde68a', 상: '#fecaca' }

interface Props { analysis: Analysis }

export default function AnalysisResult({ analysis }: Props) {
  const diff = analysis.difficulty as '하' | '중' | '상'
  return (
    <section className="simple-card p-6 mb-5 animate-slide-up">
      <h2 className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
        <span>🔍</span> 문제 분석 결과
      </h2>

      <div className="grid grid-cols-2 gap-2.5 mb-4 sm:grid-cols-3">
        {[
          { label: '과목', value: analysis.subject, emoji: '📚' },
          { label: '학년', value: analysis.grade, emoji: '🎓' },
          { label: '단원', value: analysis.unit, emoji: '📖' },
          { label: '주제', value: analysis.topic, emoji: '🎯' },
          { label: '문제 유형', value: analysis.problemType, emoji: '📝' },
          { label: '이미지', value: analysis.imageDimension, emoji: '🖼️' },
        ].map(({ label, value, emoji }) => (
          <div key={label} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-0.5">{emoji} {label}</p>
            <p className="text-slate-800 font-semibold text-sm">{value}</p>
          </div>
        ))}
      </div>

      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 border"
        style={{ background: DIFF_BG[diff], borderColor: DIFF_BORDER[diff] }}
      >
        <span className="w-2 h-2 rounded-full" style={{ background: DIFF_COLOR[diff] }} />
        <span className="text-sm font-bold" style={{ color: DIFF_COLOR[diff] }}>난이도: {diff}</span>
      </div>

      <div className="mb-4">
        <p className="text-slate-400 text-xs mb-2">핵심 개념</p>
        <div className="flex flex-wrap gap-2">
          {analysis.keyConcepts.map((c, i) => (
            <span key={i} className="concept-tag">{c}</span>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <p className="text-slate-400 text-xs mb-1">📋 문제 요약</p>
        <p className="text-slate-700 text-sm leading-relaxed">{analysis.problemSummary}</p>
      </div>
    </section>
  )
}
