import { useEffect, useRef } from 'react'

const FaultyTerminal = ({ color = '#C0392B', className = '' }) => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(8, 8, 8, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < 3; i++) {
        if (Math.random() > 0.95) {
          const y = Math.random() * canvas.height
          const height = Math.random() * 5 + 1
          ctx.fillStyle = color
          ctx.globalAlpha = Math.random() * 0.3
          ctx.fillRect(0, y, canvas.width, height)
        }
      }

      if (Math.random() > 0.98) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        const w = Math.random() * 100 + 20
        const h = Math.random() * 20 + 5
        ctx.fillStyle = color
        ctx.globalAlpha = Math.random() * 0.2
        ctx.fillRect(x, y, w, h)
      }

      ctx.globalAlpha = 1

      animationRef.current = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [color])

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
        opacity: 0.15,
        pointerEvents: 'none'
      }}
    />
  )
}

export default FaultyTerminal
