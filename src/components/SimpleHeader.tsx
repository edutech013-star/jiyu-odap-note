'use client'

export default function SimpleHeader() {
  return (
    <header className="text-center py-12 border-b border-slate-100 mb-8">
      <div className="flex justify-center mb-5">
        <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
            <rect x="4" y="4" width="10" height="10" rx="2" fill="white" opacity="0.9" />
            <rect x="20" y="4" width="10" height="10" rx="2" fill="white" opacity="0.7" />
            <rect x="4" y="20" width="10" height="10" rx="2" fill="white" opacity="0.7" />
            <rect x="20" y="20" width="10" height="10" rx="2" fill="white" opacity="0.5" />
            <path d="M9 9 L17 17 L25 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          </svg>
        </div>
      </div>

      <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">
        지유의 오답노트
      </h1>
      <p className="text-slate-500 text-base mt-1">
        문제 사진을 업로드하면 AI가 유사 문제를 만들어줘요
      </p>

      <div className="flex items-center justify-center gap-3 mt-6">
        <div className="h-px w-20 bg-slate-200" />
        <div className="w-2 h-2 rounded-full bg-blue-600" />
        <div className="h-px w-20 bg-slate-200" />
      </div>
    </header>
  )
}
