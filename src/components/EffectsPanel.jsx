import { useState, useCallback, useRef } from 'react'
import { BALLOON_COLORS, FIREWORK_EMOJIS, EMOJI_RAIN_SET, MUSIC_NOTES } from '../utils/constants'

function useCooldown(ms = 500) {
  const ref = useRef(false)
  return useCallback((fn) => {
    if (ref.current) return
    ref.current = true
    fn()
    setTimeout(() => { ref.current = false }, ms)
  }, [ms])
}

export default function EffectsPanel({ onConfetti, onBurst }) {
  const [activeEffects, setActiveEffects] = useState(new Set())
  const balloonTimers = useRef([])
  const musicTimer = useRef(null)
  const cooldown = useCooldown(800)

  const toggle = (key) => {
    setActiveEffects((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const triggerConfetti = () => {
    toggle('confetti')
    onConfetti()
    setTimeout(() => setActiveEffects((p) => { const n = new Set(p); n.delete('confetti'); return n }), 5500)
  }

  const spawnBalloon = () => {
    const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)]
    const el = document.createElement('div')
    el.className = 'balloon'
    el.style.cssText = `left:${5 + Math.random() * 85}%;animation-duration:${4 + Math.random() * 4}s;animation-delay:${-Math.random() * 2}s;z-index:5;pointer-events:none;`
    el.innerHTML = `<svg width="42" height="60" viewBox="0 0 42 60">
      <ellipse cx="21" cy="24" rx="19" ry="23" fill="${color}" opacity="0.92"/>
      <ellipse cx="14" cy="16" rx="6" ry="5" fill="rgba(255,255,255,0.3)" />
      <line x1="21" y1="47" x2="19" y2="58" stroke="${color}" stroke-width="1.5"/>
    </svg>`
    document.body.appendChild(el)
    const t = setTimeout(() => el.remove(), 10000)
    balloonTimers.current.push(t)
    return el
  }

  const triggerBalloons = () => {
    cooldown(() => {
      toggle('balloons')
      for (let i = 0; i < 10; i++) {
        const t = setTimeout(spawnBalloon, i * 180)
        balloonTimers.current.push(t)
      }
      setTimeout(() => setActiveEffects((p) => { const n = new Set(p); n.delete('balloons'); return n }), 2000)
    })
  }

  const boom = (x, y) => {
    const emojis = FIREWORK_EMOJIS
    for (let i = 0; i < 14; i++) {
      const el = document.createElement('div')
      el.className = 'firework-particle'
      el.style.cssText = `left:${x}%;top:${y}vh;font-size:1.1rem;`
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)]
      document.body.appendChild(el)
      const angle = (i / 14) * 360
      const dist = 70 + Math.random() * 70
      const dx = Math.cos((angle * Math.PI) / 180) * dist
      const dy = Math.sin((angle * Math.PI) / 180) * dist
      setTimeout(() => {
        el.style.transform = `translate(${dx}px,${dy}px) scale(0)`
        el.style.opacity = '0'
      }, 30)
      setTimeout(() => el.remove(), 1100)
    }
  }

  const triggerFireworks = () => {
    cooldown(() => {
      toggle('fireworks')
      for (let i = 0; i < 6; i++) {
        setTimeout(() => boom(15 + Math.random() * 70, 10 + Math.random() * 45), i * 380)
      }
      setTimeout(() => setActiveEffects((p) => { const n = new Set(p); n.delete('fireworks'); return n }), 2500)
    })
  }

  const triggerMusic = () => {
    toggle('music')
    if (activeEffects.has('music')) {
      clearInterval(musicTimer.current)
      return
    }
    const spawn = () => {
      const el = document.createElement('div')
      el.className = 'music-note'
      el.textContent = MUSIC_NOTES[Math.floor(Math.random() * MUSIC_NOTES.length)]
      el.style.cssText = `left:${10 + Math.random() * 80}%;animation-duration:${2 + Math.random() * 2}s;`
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 3500)
    }
    musicTimer.current = setInterval(spawn, 280)
    setTimeout(() => {
      clearInterval(musicTimer.current)
      setActiveEffects((p) => { const n = new Set(p); n.delete('music'); return n })
    }, 6000)
  }

  const triggerEmojiRain = () => {
    cooldown(() => {
      toggle('emoji')
      const container = document.createElement('div')
      container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:98;'
      document.body.appendChild(container)
      const emojis = EMOJI_RAIN_SET
      for (let i = 0; i < 35; i++) {
        setTimeout(() => {
          const el = document.createElement('div')
          el.className = 'falling-emoji'
          el.textContent = emojis[Math.floor(Math.random() * emojis.length)]
          el.style.cssText = `left:${Math.random() * 95}%;animation-duration:${2.5 + Math.random() * 2}s;animation-delay:${Math.random() * 1.5}s;`
          container.appendChild(el)
        }, i * 70)
      }
      setTimeout(() => {
        container.remove()
        setActiveEffects((p) => { const n = new Set(p); n.delete('emoji'); return n })
      }, 5000)
    })
  }

  const buttons = [
    { key: 'confetti', emoji: '🎊', label: 'Confetti', onClick: triggerConfetti },
    { key: 'music', emoji: '🎵', label: 'Music', onClick: triggerMusic },
    { key: 'balloons', emoji: '🎈', label: 'Balloons', onClick: triggerBalloons },
    { key: 'fireworks', emoji: '🎆', label: 'Fireworks', onClick: triggerFireworks },
    { key: 'emoji', emoji: '💖', label: 'Emoji Rain', onClick: triggerEmojiRain },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-2 w-full max-w-sm mx-auto">
      {buttons.map((btn) => (
        <button
          key={btn.key}
          onClick={btn.onClick}
          className={`btn-action ${activeEffects.has(btn.key) ? 'active' : ''}`}
        >
          {btn.emoji} {btn.label}
        </button>
      ))}
    </div>
  )
}
