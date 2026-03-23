import { useState, useEffect, useRef } from 'react'

const DecryptedText = ({
  text,
  speed = 40,
  characters = '01アイウエオ$#@%',
  onComplete,
  className = '',
  delay = 0
}) => {
  const [displayText, setDisplayText] = useState('')
  const [isDecrypting, setIsDecrypting] = useState(false)
  const [completed, setCompleted] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    const startDecrypt = () => {
      setIsDecrypting(true)
      let currentIndex = 0
      let iterations = 0

      intervalRef.current = setInterval(() => {
        if (currentIndex >= text.length) {
          clearInterval(intervalRef.current)
          setDisplayText(text)
          setCompleted(true)
          setIsDecrypting(false)
          if (onComplete) onComplete()
          return
        }

        const decryptedPart = text.slice(0, currentIndex)
        const encryptedPart = text
          .slice(currentIndex)
          .split('')
          .map(() => characters[Math.floor(Math.random() * characters.length)])
          .join('')

        setDisplayText(decryptedPart + encryptedPart)

        iterations++
        if (iterations % 3 === 0) {
          currentIndex++
        }
      }, speed)
    }

    const timeoutId = setTimeout(startDecrypt, delay)

    return () => {
      clearTimeout(timeoutId)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [text, speed, characters, delay, onComplete])

  return (
    <span className={`decrypted-text ${className} ${completed ? 'completed' : ''}`}>
      {displayText || text.split('').map(() => characters[0]).join('')}
    </span>
  )
}

export default DecryptedText
