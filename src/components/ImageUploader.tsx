'use client'

import { useCallback, useState } from 'react'

interface Props {
  onUpload: (file: File) => void
  uploaded: File | null
}

export default function ImageUploader({ onUpload, uploaded }: Props) {
  const [dragOver, setDragOver] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return
      onUpload(file)
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target?.result as string)
      reader.readAsDataURL(file)
    },
    [onUpload]
  )

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleRemove = () => {
    setPreview(null)
    onUpload(null as unknown as File)
  }

  return (
    <section className="simple-card p-6 mb-5">
      <h2 className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
        <span className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-blue-600 text-xs">2</span>
        문제 사진 업로드
      </h2>

      {preview ? (
        <div className="relative animate-slide-up">
          <img
            src={preview}
            alt="업로드된 문제"
            className="w-full max-h-80 object-contain rounded-lg border border-slate-200"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-400 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold transition-all"
            title="이미지 제거"
          >
            ✕
          </button>
          <p className="text-center text-sm text-slate-400 mt-2">
            {uploaded?.name}
          </p>
        </div>
      ) : (
        <label
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl py-12 cursor-pointer transition-all ${
            dragOver
              ? 'border-blue-400 bg-blue-50'
              : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleChange}
          />
          <div className="text-4xl mb-3">{dragOver ? '📂' : '📸'}</div>
          <p className="text-slate-600 font-semibold text-sm">
            {dragOver ? '여기에 놓아주세요' : '문제 사진을 끌어다 놓거나 클릭하세요'}
          </p>
          <p className="text-slate-400 text-xs mt-1">JPG, PNG, WEBP 지원</p>
        </label>
      )}
    </section>
  )
}
