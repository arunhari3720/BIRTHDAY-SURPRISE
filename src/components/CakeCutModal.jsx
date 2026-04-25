import { useState, useEffect } from 'react'
import { CAKE_MESSAGES } from '../utils/constants'

export default function CakeCutModal({ isOpen, onClose }) {
  const [message] = useState(() =>
    CAKE_MESSAGES[Math.floor(Math.random() * CAKE_MESSAGES.length)]
  )
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!isOpen) { setStep(0); return }
    const t1 = setTimeout(() => setStep(1), 600)
    const t2 = setTimeout(() => setStep(2), 1200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="glass-card p-8 text-center max-w-sm w-full"
        style={{ animation: 'titlePop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Knife animation */}
        <div className="text-6xl mb-2" style={{ animation: 'knife 1s ease-in-out infinite' }}>
          🔪
        </div>

        {/* Slicing lines */}
        {step >= 1 && (
          <div className="flex justify-center gap-1 my-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-0.5 bg-candy-yellow rounded-full"
                style={{
                  width: '20px',
                  animation: `wishIn 0.3s ease forwards`,
                  animationDelay: `${i * 0.06}s`,
                  opacity: 0,
                }}
              />
            ))}
          </div>
        )}

        {step >= 2 && (
          <>
            <p
              className="font-display text-3xl text-candy-yellow mb-2"
              style={{ animation: 'fadeInUp 0.5s ease forwards' }}
            >
              {message}
            </p>
            <div
              className="text-5xl my-3"
              style={{ animation: 'titlePop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.1s both' }}
            >
              🍰
            </div>
            <p className="text-white/60 text-sm mb-5">
              The candles are blown out! Your wish is on its way ✨
            </p>
            <button
              onClick={onClose}
              className="btn-primary px-8 py-3 text-base w-full"
            >
              Yummy! 😋
            </button>
          </>
        )}
      </div>
    </div>
  )
}
