import { useState, useEffect, useRef } from 'react'
import BirthdayCake from './BirthdayCake'
import CakeCutModal from './CakeCutModal'
import WishBoard from './WishBoard'
import EffectsPanel from './EffectsPanel'

export default function SurpriseScreen({ name, photoData, onBack, onConfetti, confettiBurst }) {
  const [cakeCut, setCakeCut] = useState(false)
  const [showCutModal, setShowCutModal] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setTimeout(() => setMounted(true), 50)
    // Auto confetti on arrive
    setTimeout(() => confettiBurst(4500), 400)
  }, [])

  const handleCakeCut = () => {
    if (cakeCut) return
    setCakeCut(true)
    setShowCutModal(true)
    confettiBurst(3500)
    // Fireworks
    const boom = (x, y) => {
      const emojis = ['✨','⭐','💥','🌟','💫','🎇']
      for (let i = 0; i < 12; i++) {
        const el = document.createElement('div')
        el.className = 'firework-particle'
        el.style.cssText = `left:${x}%;top:${y}vh;`
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)]
        document.body.appendChild(el)
        const angle = (i / 12) * 360
        const dist = 60 + Math.random() * 60
        const dx = Math.cos((angle * Math.PI) / 180) * dist
        const dy = Math.sin((angle * Math.PI) / 180) * dist
        setTimeout(() => { el.style.transform = `translate(${dx}px,${dy}px) scale(0)`; el.style.opacity = '0' }, 30)
        setTimeout(() => el.remove(), 1100)
      }
    }
    for (let i = 0; i < 4; i++) {
      setTimeout(() => boom(15 + Math.random() * 70, 10 + Math.random() * 50), i * 400)
    }
  }

  const initials = name.charAt(0).toUpperCase()

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-8 px-4 relative z-10 gap-5"
      style={{ opacity: mounted ? 1 : 0, transition: 'opacity 0.5s ease' }}
    >
      {/* Avatar */}
      <div
        className="avatar-ring"
        style={{ width: 140, height: 140, animation: 'pulseGlow 2s ease-in-out infinite' }}
      >
        <div className="glow-ring" />
        {photoData ? (
          <img
            src={photoData}
            alt={name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full rounded-full flex items-center justify-center text-5xl font-black text-white"
            style={{ background: 'linear-gradient(135deg, #ff6b9d, #c44dff)' }}
          >
            {initials}
          </div>
        )}
      </div>

      {/* Title */}
      <div
        className="text-center"
        style={{ animation: 'titlePop 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
      >
        <h1 className="font-display text-5xl text-white leading-tight">
          Happy Birthday
        </h1>
        <span
          className="font-display text-4xl text-candy-pink block"
          style={{ textShadow: '0 0 25px rgba(255,107,157,0.7)' }}
        >
          {name}! 🎉
        </span>
      </div>

      {/* Wish board */}
      <WishBoard name={name} />

      {/* Cake */}
      <BirthdayCake onCut={handleCakeCut} isCut={cakeCut} />

      {/* Effects panel */}
      <EffectsPanel onConfetti={() => confettiBurst(5000)} />

      {/* Back button */}
      <button
        onClick={onBack}
        className="text-white/30 hover:text-white/70 text-sm transition-colors duration-300 mt-2 pb-4"
      >
        ← Make another surprise
      </button>

      {/* Cake cut modal */}
      <CakeCutModal isOpen={showCutModal} onClose={() => setShowCutModal(false)} />
    </div>
  )
}
