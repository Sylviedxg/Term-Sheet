import { useEffect, useRef, useMemo } from 'react'

const LetterGlitch = ({
  glitchColors = ['#C0392B', '#C8A96E', '#1E1E24'],
  glitchSpeed = 50,
  smooth = true,
  className = ''
}) => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const letters = useMemo(() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*'.split(''), [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let columns = 0
    let drops = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      columns = Math.floor(canvas.width / 20)
      drops = Array(columns).fill(1)
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(8, 8, 8, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = '15px IBM Plex Mono'

      for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)]
        const color = glitchColors[Math.floor(Math.random() * glitchColors.length)]
        ctx.fillStyle = color

        ctx.fillText(text, i * 20, drops[i] * 20)

        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }

      animationRef.current = setTimeout(() => {
        requestAnimationFrame(draw)
      }, glitchSpeed)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current) {
        clearTimeout(animationRef.current)
      }
    }
  }, [glitchColors, glitchSpeed, letters])

  return (
    <canvas
      ref={canvasRef}
      className={`background-layer ${className}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        opacity: 0.06,
        pointerEvents: 'none'
      }}
    />
  )
}

export default LetterGlitch
