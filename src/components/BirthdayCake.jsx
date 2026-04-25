import { useState, useEffect } from 'react'

export default function BirthdayCake({ onCut, isCut }) {
  const [flicker, setFlicker] = useState([1, 1, 1])

  useEffect(() => {
    if (isCut) return
    const interval = setInterval(() => {
      setFlicker([
        0.85 + Math.random() * 0.3,
        0.85 + Math.random() * 0.3,
        0.85 + Math.random() * 0.3,
      ])
    }, 120)
    return () => clearInterval(interval)
  }, [isCut])

  return (
    <div
      className="relative inline-block cursor-pointer group select-none"
      onClick={onCut}
      title="Click to cut the cake!"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255,107,157,0.3) 0%, transparent 70%)', filter: 'blur(20px)' }}
      />

      <svg
        width="200"
        height="180"
        viewBox="0 0 200 180"
        className="transition-transform duration-300 group-hover:scale-105"
        style={{ filter: 'drop-shadow(0 12px 35px rgba(255,107,157,0.35))' }}
      >
        {/* Plate shadow */}
        <ellipse cx="100" cy="166" rx="75" ry="11" fill="#1a0030" opacity="0.5" />
        {/* Plate */}
        <ellipse cx="100" cy="160" rx="72" ry="10" fill="#f5c0a0" opacity="0.7" />

        {/* Bottom layer */}
        <rect x="22" y="108" width="156" height="50" rx="10" fill="#ff8fab" />
        <ellipse cx="100" cy="108" rx="78" ry="13" fill="#ffb3c6" />
        {/* Bottom frosting drips */}
        {[28,42,56,70,84,98,112,126,140,154,168].map((x, i) => (
          <path
            key={i}
            d={`M${x} 108 Q${x + 7} 122 ${x + 14} 108`}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
        {/* Bottom layer decorations */}
        <text x="52" y="138" fontSize="14" textAnchor="middle">⭐</text>
        <text x="100" y="136" fontSize="14" textAnchor="middle">❤️</text>
        <text x="148" y="138" fontSize="14" textAnchor="middle">⭐</text>

        {/* Middle layer */}
        <rect x="38" y="68" width="124" height="44" rx="10" fill="#c44dff" />
        <ellipse cx="100" cy="68" rx="62" ry="11" fill="#d970ff" />
        {/* Middle frosting drips */}
        {[40,54,68,82,96,110,124,138,152].map((x, i) => (
          <path
            key={i}
            d={`M${x} 68 Q${x + 7} 80 ${x + 14} 68`}
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
        {/* Middle layer text */}
        <text x="72" y="94" fontSize="11" textAnchor="middle">🌟</text>
        <text x="100" y="92" fontSize="11" textAnchor="middle">💖</text>
        <text x="128" y="94" fontSize="11" textAnchor="middle">🌟</text>

        {/* Top layer */}
        <rect x="55" y="36" width="90" height="36" rx="10" fill="#ff6b9d" />
        <ellipse cx="100" cy="36" rx="45" ry="9" fill="#ff8fab" />
        {/* Top frosting drips */}
        {[57,71,85,99,113,127].map((x, i) => (
          <path
            key={i}
            d={`M${x} 36 Q${x + 7} 46 ${x + 14} 36`}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {/* Candles */}
        {/* Candle 1 */}
        <rect x="72" y="12" width="9" height="26" rx="4" fill="#ffd700" />
        <rect x="74" y="14" width="5" height="2" rx="1" fill="rgba(255,255,255,0.4)" />
        {/* Candle 2 */}
        <rect x="95" y="6" width="9" height="32" rx="4" fill="#ff8c42" />
        <rect x="97" y="8" width="5" height="2" rx="1" fill="rgba(255,255,255,0.4)" />
        {/* Candle 3 */}
        <rect x="118" y="12" width="9" height="26" rx="4" fill="#4dc8ff" />
        <rect x="120" y="14" width="5" height="2" rx="1" fill="rgba(255,255,255,0.4)" />

        {/* Flames — hidden if cake is cut */}
        {!isCut && (
          <>
            {/* Flame 1 */}
            <g transform="translate(76.5, 10)" style={{ transformOrigin: '0 100%' }}>
              <ellipse cx="0" cy="0" rx={5 * flicker[0]} ry={8 * flicker[0]} fill="#ff4500" opacity="0.95" />
              <ellipse cx="0" cy="1" rx={3 * flicker[0]} ry={5 * flicker[0]} fill="#ffd700" />
            </g>
            {/* Flame 2 (center, taller) */}
            <g transform="translate(99.5, 4)" style={{ transformOrigin: '0 100%' }}>
              <ellipse cx="0" cy="0" rx={6 * flicker[1]} ry={9 * flicker[1]} fill="#ff4500" opacity="0.95" />
              <ellipse cx="0" cy="1" rx={3.5 * flicker[1]} ry={6 * flicker[1]} fill="#ffd700" />
            </g>
            {/* Flame 3 */}
            <g transform="translate(122.5, 10)" style={{ transformOrigin: '0 100%' }}>
              <ellipse cx="0" cy="0" rx={5 * flicker[2]} ry={8 * flicker[2]} fill="#ff4500" opacity="0.95" />
              <ellipse cx="0" cy="1" rx={3 * flicker[2]} ry={5 * flicker[2]} fill="#ffd700" />
            </g>
          </>
        )}

        {/* Smoke after cut */}
        {isCut && (
          <>
            {[76.5, 99.5, 122.5].map((x, i) => (
              <text key={i} x={x} y={i === 1 ? 2 : 8} fontSize="12" textAnchor="middle" opacity="0.7">💨</text>
            ))}
          </>
        )}
      </svg>

      {/* Hover hint */}
      {!isCut && (
        <p className="text-white/40 text-xs text-center mt-1 group-hover:text-candy-pink transition-colors duration-300">
          🔪 Tap to cut the cake!
        </p>
      )}
      {isCut && (
        <p className="text-candy-yellow text-xs text-center mt-1 font-semibold">
          🍰 Cake is served!
        </p>
      )}
    </div>
  )
}
