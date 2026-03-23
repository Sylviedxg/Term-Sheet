import SplitText from './text/SplitText'
import BlurText from './text/BlurText'
import CountUp from './text/CountUp'

const GamePage = ({
  node,
  resources,
  flags,
  trustLabel,
  onChoice,
  showConsequence,
  lastChoice,
  onContinue
}) => {
  const formatEffect = (key, value) => {
    if (value === 0) return null
    const prefix = value > 0 ? '+' : ''
    const labels = {
      runway: '跑道',
      trust: '信任',
      story: '故事力',
      morale: '心态'
    }
    return { label: labels[key], value: `${prefix}${value}`, positive: value > 0 }
  }

  const isChoiceDisabled = (choice) => {
    if (choice.requiresFlag && !flags.includes(choice.requiresFlag)) return true
    if (choice.requiresTrust && resources.trust < choice.requiresTrust) return true
    if (choice.requiresRunway && resources.runway > choice.requiresRunway) return true
    return false
  }

  const getDisabledReason = (choice) => {
    if (choice.requiresFlag && !flags.includes(choice.requiresFlag)) return '需要特定条件'
    if (choice.requiresTrust) return `需要信任度≥${choice.requiresTrust}`
    if (choice.requiresRunway) return `需要跑道≤${choice.requiresRunway}周`
    return ''
  }

  return (
    <div className="game-page">
      {/* Ticker Bar */}
      <div className="ticker-bar">
        <div className="ticker-content">
          <span className="ticker-item">RUNWAY <span className="down">↓</span> {resources.runway}WK</span>
          <span className="ticker-item">TRUST <span className="gold">{trustLabel}</span></span>
          <span className="ticker-item">STORY <span className="gold">{resources.story}/100</span></span>
          <span className="ticker-item">MORALE <span className={resources.morale < 25 ? 'down' : 'gold'}>{resources.morale}/100</span></span>
          <span className="ticker-item">RUNWAY <span className="down">↓</span> {resources.runway}WK</span>
          <span className="ticker-item">TRUST <span className="gold">{trustLabel}</span></span>
          <span className="ticker-item">STORY <span className="gold">{resources.story}/100</span></span>
          <span className="ticker-item">MORALE <span className={resources.morale < 25 ? 'down' : 'gold'}>{resources.morale}/100</span></span>
        </div>
      </div>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-week">
          NODE {node.id.replace('node_', '').replace('_q', '.').toUpperCase()} · <span>WEEK {node.week || 0}</span>
        </div>
        <div className="trust-badge">{trustLabel}</div>
      </div>

      {/* Resource Strip */}
      <div className="resource-strip">
        <div className="resource-strip-item">
          <span className="resource-strip-icon">💰</span>
          <div className="resource-strip-info">
            <div className="resource-strip-label">跑道</div>
            <div className="resource-strip-value">
              <CountUp from={lastChoice?.oldResources?.runway || resources.runway} to={resources.runway} />周
            </div>
            <div className="resource-strip-bar">
              <div 
                className={`resource-strip-bar-fill ${resources.runway <= 2 ? 'low' : ''}`}
                style={{ width: `${(resources.runway / 12) * 100}%` }}
              />
            </div>
          </div>
        </div>
        <div className="resource-strip-item">
          <span className="resource-strip-icon">🤝</span>
          <div className="resource-strip-info">
            <div className="resource-strip-label">信任度</div>
            <div className="resource-strip-value">{trustLabel}</div>
            <div className="resource-strip-bar">
              <div 
                className={`resource-strip-bar-fill ${resources.trust < 25 ? 'low' : ''}`}
                style={{ width: `${resources.trust}%` }}
              />
            </div>
          </div>
        </div>
        <div className="resource-strip-item">
          <span className="resource-strip-icon">🧠</span>
          <div className="resource-strip-info">
            <div className="resource-strip-label">故事力</div>
            <div className="resource-strip-value">
              <CountUp from={lastChoice?.oldResources?.story || resources.story} to={resources.story} />
            </div>
            <div className="resource-strip-bar">
              <div 
                className={`resource-strip-bar-fill ${resources.story < 25 ? 'low' : ''}`}
                style={{ width: `${resources.story}%` }}
              />
            </div>
          </div>
        </div>
        <div className="resource-strip-item">
          <span className="resource-strip-icon">😮‍💨</span>
          <div className="resource-strip-info">
            <div className="resource-strip-label">心态</div>
            <div className="resource-strip-value">
              <CountUp from={lastChoice?.oldResources?.morale || resources.morale} to={resources.morale} />
            </div>
            <div className="resource-strip-bar">
              <div 
                className={`resource-strip-bar-fill ${resources.morale < 25 ? 'low' : ''}`}
                style={{ width: `${resources.morale}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Node Card */}
      <div className="node-card">
        <div className="node-label">
          NODE {node.id.replace('node_', '').replace('_q', '.').toUpperCase()} · WEEK {node.week || 0}
        </div>
        <h2 className="node-title">{node.title}</h2>
        
        {node.scene && (
          <p className="node-scene">{node.scene}</p>
        )}
        
        <p className="node-content">{node.content}</p>
        
        {node.question && (
          <p className="node-question">{node.question}</p>
        )}

        {node.blackMirrorText && (
          <div className="black-mirror">
            <SplitText 
              text={node.blackMirrorText} 
              animateBy="chars" 
              delay={30} 
              from="bottom" 
            />
          </div>
        )}

        {/* Choices or Consequence */}
        {!showConsequence ? (
          <div className="choices-panel">
            {node.choices.map((choice, index) => {
              const disabled = isChoiceDisabled(choice)
              const effects = Object.entries(choice.effects)
                .map(([key, value]) => formatEffect(key, value))
                .filter(Boolean)

              return (
                <button
                  key={index}
                  className="choice-btn"
                  onClick={() => onChoice(choice)}
                  disabled={disabled}
                >
                  <span className="choice-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="choice-content">
                    <div className="choice-text">
                      {choice.text}
                      {disabled && <span style={{ opacity: 0.5 }}> ({getDisabledReason(choice)})</span>}
                    </div>
                    <div className="choice-effects">
                      {effects.map((effect, i) => (
                        <span key={i} className={effect.positive ? 'effect-positive' : 'effect-negative'}>
                          {effect.label} {effect.value}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="consequence-panel">
            <div className="consequence-text">
              <BlurText 
                text={`你选择了：${lastChoice?.choice?.text}`}
                animateBy="words"
                delay={80}
              />
            </div>
            
            <div className="resource-changes">
              {Object.entries(lastChoice?.effects || {}).map(([key, value]) => {
                if (value === 0) return null
                const labels = { runway: '跑道', trust: '信任', story: '故事力', morale: '心态' }
                return (
                  <div key={key} className="resource-change">
                    <span className="resource-change-label">{labels[key]}</span>
                    <span className={`resource-change-value ${value > 0 ? 'positive' : 'negative'}`}>
                      {value > 0 ? '+' : ''}<CountUp from={0} to={value} duration={0.8} />
                    </span>
                  </div>
                )
              })}
            </div>

            <button className="continue-btn" onClick={onContinue}>
              继续
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default GamePage
