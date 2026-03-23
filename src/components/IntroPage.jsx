import { useState, useEffect } from 'react'
import GlitchText from './text/GlitchText'
import DecryptedText from './text/DecryptedText'

const introLines = [
  '你刚刚辞掉了稳定的工作。',
  '产品上线3个月，DAU 800，增长停滞。',
  '你的天使投资人最后一笔钱下个月耗尽。',
  '你有48小时参加一场Demo Day。',
  '在那之前，你需要让至少一个投资人对你感兴趣。'
]

const resources = [
  { icon: '💰', name: '跑道', value: '8周', max: 12, current: 8 },
  { icon: '🤝', name: '信任度', value: '30', max: 100, current: 30 },
  { icon: '🧠', name: '故事力', value: '60', max: 100, current: 60 },
  { icon: '😮‍💨', name: '心态', value: '80', max: 100, current: 80 }
]

const IntroPage = ({ onStart }) => {
  const [showResources, setShowResources] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const totalAnimationTime = introLines.length * 600 + 1500
    const resourceTimer = setTimeout(() => setShowResources(true), totalAnimationTime)
    const buttonTimer = setTimeout(() => setShowButton(true), totalAnimationTime + 500)
    
    return () => {
      clearTimeout(resourceTimer)
      clearTimeout(buttonTimer)
    }
  }, [])

  return (
    <div className="intro-page">
      {/* Ticker Bar */}
      <div className="ticker-bar">
        <div className="ticker-content">
          <span className="ticker-item">RUNWAY <span className="down">↓</span> 8WK</span>
          <span className="ticker-item">TRUST <span className="gold">30/100</span></span>
          <span className="ticker-item">DEMO DAY <span className="gold">T-48H</span></span>
          <span className="ticker-item">COMPETING DEALS <span className="down">UNKNOWN</span></span>
          <span className="ticker-item">RUNWAY <span className="down">↓</span> 8WK</span>
          <span className="ticker-item">TRUST <span className="gold">30/100</span></span>
          <span className="ticker-item">DEMO DAY <span className="gold">T-48H</span></span>
          <span className="ticker-item">COMPETING DEALS <span className="down">UNKNOWN</span></span>
        </div>
      </div>

      <div className="intro-content">
        {/* Title */}
        <h1 className="game-title">
          <GlitchText text="Term Sheet" colors={['#C0392B', '#C8A96E']} />
        </h1>
        <p className="game-subtitle">FUNDRAISING SURVIVAL EXPERIMENT</p>

        {/* Narrative Text */}
        <div className="intro-text">
          {introLines.map((line, index) => (
            <p key={index}>
              <DecryptedText
                text={line}
                speed={40}
                characters="01アイウエオ$#@%"
                delay={index * 600}
              />
            </p>
          ))}
        </div>

        {/* Resource Grid */}
        <div className="resource-grid" style={{ opacity: showResources ? 1 : 0, transition: 'opacity 0.5s ease' }}>
          {resources.map((resource, index) => (
            <div className="resource-card" key={index}>
              <div className="resource-card-header">
                <span className="resource-icon">{resource.icon}</span>
                <span className="resource-name">{resource.name}</span>
              </div>
              <div className="resource-value">{resource.value}</div>
              <div className="resource-bar">
                <div 
                  className="resource-bar-fill"
                  style={{ width: `${(resource.current / resource.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Start Button */}
        <button 
          className="start-btn"
          onClick={onStart}
          style={{ 
            opacity: showButton ? 1 : 0, 
            transform: showButton ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease',
            pointerEvents: showButton ? 'auto' : 'none'
          }}
        >
          开始融资
        </button>
      </div>
    </div>
  )
}

export default IntroPage
