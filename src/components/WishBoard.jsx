import { useState, useEffect, useCallback } from 'react'
import { BIRTHDAY_WISHES } from '../utils/constants'

export default function WishBoard({ name }) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [key, setKey] = useState(0)

  const cycleWish = useCallback(() => {
    setVisible(false)
    setTimeout(() => {
      setIndex((i) => (i + 1) % BIRTHDAY_WISHES.length)
      setKey((k) => k + 1)
      setVisible(true)
    }, 300)
  }, [])

  useEffect(() => {
    const timer = setInterval(cycleWish, 4500)
    return () => clearInterval(timer)
  }, [cycleWish])

  return (
    <div
      className="glass-card px-5 py-4 w-full max-w-sm mx-auto"
      style={{ boxShadow: '0 0 30px rgba(196,77,255,0.15)' }}
    >
      <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3 text-center">
        🌟 Birthday Wishes for {name}
      </p>

      <div
        key={key}
        className="text-white text-center text-base leading-relaxed min-h-[3rem] flex items-center justify-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
          fontStyle: 'italic',
        }}
      >
        {BIRTHDAY_WISHES[index]}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-3">
        {BIRTHDAY_WISHES.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setVisible(false)
              setTimeout(() => { setIndex(i); setKey(k => k + 1); setVisible(true) }, 200)
            }}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === index ? '16px' : '6px',
              height: '6px',
              background: i === index ? '#ff6b9d' : 'rgba(255,255,255,0.25)',
            }}
          />
        ))}
      </div>

      <button
        onClick={cycleWish}
        className="mt-3 w-full text-xs text-white/40 hover:text-candy-pink transition-colors duration-300 py-1"
      >
        Next wish →
      </button>
    </div>
  )
}
