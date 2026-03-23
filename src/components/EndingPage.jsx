import GlitchText from './text/GlitchText'
import BlurText from './text/BlurText'

const EndingPage = ({ ending, onRestart }) => {
  return (
    <div className="ending-page">
      <div className="ending-emoji">{ending.emoji}</div>
      
      <h1 className="ending-title">
        <GlitchText text={ending.title} colors={['#C0392B', '#C8A96E']} />
      </h1>
      
      <p className="ending-subtitle">{ending.subtitle}</p>
      
      <div className="ending-description">
        <BlurText 
          text={ending.description}
          animateBy="words"
          delay={60}
        />
      </div>

      <div className="ending-actions">
        <button className="restart-btn" onClick={onRestart}>
          再来一次
        </button>
      </div>
    </div>
  )
}

export default EndingPage
