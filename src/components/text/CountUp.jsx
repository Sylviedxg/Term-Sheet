import { useState, useEffect, useRef } from 'react'

const CountUp = ({
  from = 0,
  to,
  duration = 0.8,
  className = ''
}) => {
  const [count, setCount] = useState(from)
  const startTimeRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    startTimeRef.current = null
    
    const animate = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }

      const progress = Math.min((timestamp - startTimeRef.current) / (duration * 1000), 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = Math.round(from + (to - from) * easeOutQuart)

      setCount(currentValue)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [from, to, duration])

  return <span className={className}>{count}</span>
}

export default CountUp
