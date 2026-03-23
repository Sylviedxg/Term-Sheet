import { useState, useEffect } from 'react'
import './GlitchText.css'

const GlitchText = ({
  text,
  colors = ['#C0392B', '#C8A96E'],
  className = ''
}) => {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const triggerGlitch = () => {
      if (Math.random() > 0.7) {
        setIsGlitching(true)
        setTimeout(() => setIsGlitching(false), 200)
      }
    }

    const interval = setInterval(triggerGlitch, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <span
      className={`glitch-text ${isGlitching ? 'glitching' : ''} ${className}`}
      data-text={text}
      style={{
        '--glitch-color-1': colors[0],
        '--glitch-color-2': colors[1]
      }}
    >
      {text}
    </span>
  )
}

export default GlitchText
