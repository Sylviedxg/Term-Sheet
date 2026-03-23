import { useState, useEffect } from 'react'
import './SplitText.css'

const SplitText = ({
  text,
  animateBy = 'chars',
  delay = 30,
  from = 'bottom',
  className = ''
}) => {
  const [visibleItems, setVisibleItems] = useState([])

  const items = animateBy === 'chars' 
    ? text.split('') 
    : text.split(' ')

  useEffect(() => {
    setVisibleItems([])
    
    items.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems(prev => [...prev, index])
      }, index * delay)
    })
  }, [text, delay])

  const getTransform = () => {
    switch (from) {
      case 'bottom': return 'translateY(20px)'
      case 'top': return 'translateY(-20px)'
      case 'left': return 'translateX(-20px)'
      case 'right': return 'translateX(20px)'
      default: return 'translateY(20px)'
    }
  }

  return (
    <span className={`split-text ${className}`}>
      {items.map((item, index) => (
        <span
          key={index}
          className={`split-text-item ${visibleItems.includes(index) ? 'visible' : ''}`}
          style={{ '--initial-transform': getTransform() }}
        >
          {item === ' ' ? '\u00A0' : item}
        </span>
      ))}
    </span>
  )
}

export default SplitText
