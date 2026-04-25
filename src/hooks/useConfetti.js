import { useRef, useCallback } from 'react'

const COLORS = ['#ff6b9d', '#c44dff', '#ffd700', '#4dc8ff', '#51e98c', '#ff8c42', '#ff4757']

export function useConfetti(canvasRef) {
  const piecesRef = useRef([])
  const activeRef = useRef(false)
  const intervalRef = useRef(null)
  const rafRef = useRef(null)

  const createPiece = useCallback((canvasEl) => ({
    x: Math.random() * canvasEl.width,
    y: -10,
    vx: (Math.random() - 0.5) * 5,
    vy: Math.random() * 3 + 2,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 9,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: Math.random() * 9 + 5,
    shape: Math.floor(Math.random() * 3), // 0=rect, 1=circle, 2=triangle
  }), [])

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    piecesRef.current = piecesRef.current.filter((p) => p.y < canvas.height + 20)

    piecesRef.current.forEach((p) => {
      p.x += p.vx
      p.y += p.vy
      p.rotation += p.rotSpeed
      p.vy += 0.06

      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate((p.rotation * Math.PI) / 180)
      ctx.fillStyle = p.color

      if (p.shape === 0) {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
      } else if (p.shape === 1) {
        ctx.beginPath()
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.moveTo(0, -p.size / 2)
        ctx.lineTo(p.size / 2, p.size / 2)
        ctx.lineTo(-p.size / 2, p.size / 2)
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()
    })

    if (activeRef.current || piecesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(drawFrame)
    }
  }, [canvasRef])

  const start = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    activeRef.current = true
    intervalRef.current = setInterval(() => {
      for (let i = 0; i < 7; i++) piecesRef.current.push(createPiece(canvas))
    }, 50)
    drawFrame()
  }, [canvasRef, createPiece, drawFrame])

  const stop = useCallback(() => {
    activeRef.current = false
    clearInterval(intervalRef.current)
  }, [])

  const burst = useCallback((duration = 4000) => {
    start()
    setTimeout(stop, duration)
  }, [start, stop])

  return { start, stop, burst }
}
