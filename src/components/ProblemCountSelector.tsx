'use client'

interface Props {
  count: number
  onChange: (n: number) => void
  generateImages: boolean
  onToggleImages: (v: boolean) => void
}

const PRESETS = [3, 5, 10, 15, 20]

export default function ProblemCountSelector({ count, onChange, generateImages, onToggleImages }: Props) {
  return (
    <section className="simple-card p-6 mb-5">
      <h2 className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
        <span className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-blue-600 text-xs">3</span>
        생성 설정
      </h2>

      <div className="mb-5">
        <p className="text-sm text-slate-500 mb-3">생성할 문제 수</p>
        <div className="flex items-center gap-4">
          <button
            className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-lg transition-all"
            onClick={() => onChange(Math.max(1, count - 1))}
          >
            −
          </button>

          <div className="flex-1 text-center">
            <span className="text-4xl font-black text-slate-800">{count}</span>
            <span className="text-slate-400 ml-1 text-sm">문제</span>
          </div>

          <button
            className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-lg transition-all"
            onClick={() => onChange(Math.min(20, count + 1))}
          >
            +
          </button>
        </div>

        <div className="flex gap-2 justify-center mt-3">
          {PRESETS.map((n) => (
            <button
              key={n}
              onClick={() => onChange(n)}
              className={`px-3 py-1 rounded-md text-sm font-semibold transition-all border ${
                count === n
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <label className="flex items-center justify-between cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-slate-700">이미지 생성 (DALL-E 3)</p>
            <p className="text-xs text-slate-400 mt-0.5">
              문제에 그림이 있으면 유사 이미지도 생성 (추가 API 비용 발생)
            </p>
          </div>
          <div
            className={`relative w-11 h-6 rounded-full transition-all ${
              generateImages ? 'bg-blue-600' : 'bg-slate-200'
            }`}
            onClick={() => onToggleImages(!generateImages)}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
                generateImages ? 'left-6' : 'left-1'
              }`}
            />
          </div>
        </label>
      </div>
    </section>
  )
}
