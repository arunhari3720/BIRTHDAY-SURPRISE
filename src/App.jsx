import { useState, useRef, useEffect } from 'react'
import StarField from './components/StarField'
import EntryScreen from './components/EntryScreen'
import SurpriseScreen from './components/SurpriseScreen'
import { useConfetti } from './hooks/useConfetti'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
  const [screen, setScreen] = useState('entry') // 'entry' | 'surprise'
  const [name, setName] = useState('')
  const [photoData, setPhotoData] = useLocalStorage('bday_photo', null)

  // Confetti canvas
  const canvasRef = useRef(null)
  const { start: startConfetti, stop: stopConfetti, burst: confettiBurst } = useConfetti(canvasRef)

  // Resize canvas
  useEffect(() => {
    const resize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth
        canvasRef.current.height = window.innerHeight
      }
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const handleLaunch = (enteredName) => {
    setName(enteredName)
    setScreen('surprise')
  }

  const handleBack = () => {
    stopConfetti()
    setScreen('entry')
  }

  return (
    <div className="relative min-h-screen font-body overflow-x-hidden">
      {/* Confetti canvas - always rendered */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 100 }}
      />

      {/* Star background */}
      <StarField />

      {/* Screens */}
      {screen === 'entry' && (
        <EntryScreen
          onLaunch={handleLaunch}
          photoData={photoData}
          onPhotoChange={setPhotoData}
        />
      )}

      {screen === 'surprise' && (
        <SurpriseScreen
          name={name}
          photoData={photoData}
          onBack={handleBack}
          confettiBurst={confettiBurst}
        />
      )}
    </div>
  )
}
