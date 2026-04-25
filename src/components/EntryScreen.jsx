import { useState } from 'react'
import PhotoUpload from './PhotoUpload'

export default function EntryScreen({ onLaunch, photoData, onPhotoChange }) {
  const [name, setName] = useState('')
  const [shake, setShake] = useState(false)

  const handleLaunch = () => {
    if (!name.trim()) {
      setShake(true)
      setTimeout(() => setShake(false), 600)
      return
    }
    onLaunch(name.trim())
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleLaunch()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div
        className="glass-card p-8 w-full max-w-sm"
        style={{ animation: 'slideUp 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2 animate-bounce-soft inline-block">🎂</div>
          <h1 className="font-display text-4xl text-white text-glow-pink leading-tight">
            Birthday
          </h1>
          <h1 className="font-display text-4xl text-candy-pink text-glow-pink leading-tight">
            Surprise!
          </h1>
          <p className="text-white/50 text-sm mt-2">
            Create a magical moment for someone special ✨
          </p>
        </div>

        {/* Photo upload */}
        <PhotoUpload photoData={photoData} onPhotoChange={onPhotoChange} />

        {/* Name input */}
        <div
          className="mb-4"
          style={{
            animation: shake ? 'shake 0.4s ease' : 'none',
          }}
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Enter their name... 🎉"
            maxLength={30}
            className="w-full bg-white/[0.08] border border-white/20 rounded-2xl px-4 py-3.5
                       text-white placeholder-white/35 text-base font-body outline-none
                       transition-all duration-300 focus:border-candy-pink focus:bg-candy-pink/[0.08]"
            style={{
              '--tw-ring-color': 'rgba(255,107,157,0.2)',
            }}
          />
          {name.length > 0 && (
            <p className="text-white/30 text-xs text-right mt-1">{name.length}/30</p>
          )}
        </div>

        {/* Launch button */}
        <button
          onClick={handleLaunch}
          className="btn-primary w-full py-4 text-lg"
        >
          🎉 Launch the Surprise!
        </button>

        {/* Footer note */}
        <p className="text-white/25 text-xs text-center mt-4">
          Photos are stored only on your device — never sent anywhere 🔒
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) }
          20% { transform: translateX(-8px) }
          40% { transform: translateX(8px) }
          60% { transform: translateX(-5px) }
          80% { transform: translateX(5px) }
        }
      `}</style>
    </div>
  )
}
