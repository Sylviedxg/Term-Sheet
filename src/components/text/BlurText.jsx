import { useState, useEffect } from 'react'
import './BlurText.css'

const BlurText = ({
  text,
  animateBy = 'words',
  delay = 80,
  className = ''
}) => {
  const [visibleItems, setVisibleItems] = useState([])

  const items = animateBy === 'words' 
    ? text.split(' ') 
    : text.split('')

  useEffect(() => {
    setVisibleItems([])
    
    items.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems(prev => [...prev, index])
      }, index * delay)
    })
  }, [text, delay])

  return (
    <span className={`blur-text ${className}`}>
      {items.map((item, index) => (
        <span
          key={index}
          className={`blur-text-item ${visibleItems.includes(index) ? 'visible' : ''}`}
        >
          {item}{animateBy === 'words' ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

export default BlurText
