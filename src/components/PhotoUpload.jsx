import { useRef } from 'react'

export default function PhotoUpload({ photoData, onPhotoChange }) {
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => onPhotoChange(ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) => onPhotoChange(ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e) => e.preventDefault()

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="group relative border-2 border-dashed border-white/25 rounded-2xl p-5 cursor-pointer
                 transition-all duration-300 hover:border-candy-pink hover:bg-candy-pink/5 mb-4"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      {photoData ? (
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={photoData}
              alt="Preview"
              className="w-20 h-20 rounded-full object-cover border-3 border-candy-pink"
              style={{ boxShadow: '0 0 20px rgba(255,107,157,0.5)', borderWidth: '3px' }}
            />
            <div className="absolute -bottom-1 -right-1 text-lg">✅</div>
          </div>
          <div className="text-left">
            <p className="text-white font-semibold text-sm">Photo uploaded!</p>
            <p className="text-white/50 text-xs mt-0.5">Stored locally on your device</p>
            <p className="text-candy-pink text-xs mt-1 group-hover:underline">Click to change</p>
          </div>
        </div>
      ) : (
        <div className="text-center">
          <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">
            📸
          </div>
          <p className="text-white/70 text-sm font-semibold">
            Upload their photo
          </p>
          <p className="text-white/35 text-xs mt-1">
            Click or drag & drop · Stored locally, never uploaded
          </p>
        </div>
      )}
    </div>
  )
}
