import { useState } from 'react'
import IntroPage from './components/IntroPage'
import GamePage from './components/GamePage'
import EndingPage from './components/EndingPage'
import LetterGlitch from './components/backgrounds/LetterGlitch'
import FaultyTerminal from './components/backgrounds/FaultyTerminal'
import { getStoryNode } from './data/story'
import { endings, determineEnding } from './data/endings'
import './styles/index.css'

const INITIAL_RESOURCES = {
  runway: 8,
  trust: 30,
  story: 60,
  morale: 80
}

function App() {
  const [gameState, setGameState] = useState('intro')
  const [resources, setResources] = useState({ ...INITIAL_RESOURCES })
  const [flags, setFlags] = useState([])
  const [currentNodeId, setCurrentNodeId] = useState('node_01')
  const [currentEnding, setCurrentEnding] = useState(null)
  const [showConsequence, setShowConsequence] = useState(false)
  const [lastChoice, setLastChoice] = useState(null)

  const getTrustLabel = (trust) => {
    if (trust <= 20) return '冷淡'
    if (trust <= 40) return '观望'
    if (trust <= 60) return '感兴趣'
    if (trust <= 80) return '心动'
    return '锁定'
  }

  const startGame = () => {
    setGameState('playing')
    setResources({ ...INITIAL_RESOURCES })
    setFlags([])
    setCurrentNodeId('node_01')
    setShowConsequence(false)
    setLastChoice(null)
  }

  const handleChoice = (choice) => {
    const newFlags = [...flags]
    if (choice.flag) {
      newFlags.push(choice.flag)
    }

    let effects = { ...choice.effects }
    if (choice.randomEffects) {
      const success = Math.random() > 0.5
      for (const [key, values] of Object.entries(choice.randomEffects)) {
        effects[key] = success ? values.success : values.fail
      }
    }

    const newResources = {
      runway: Math.max(0, resources.runway + (effects.runway || 0)),
      trust: Math.max(0, Math.min(100, resources.trust + (effects.trust || 0))),
      story: Math.max(0, Math.min(100, resources.story + (effects.story || 0))),
      morale: Math.max(0, Math.min(100, resources.morale + (effects.morale || 0)))
    }

    setFlags(newFlags)
    setResources(newResources)
    setLastChoice({ choice, effects, oldResources: resources, newResources })
    setShowConsequence(true)
  }

  const continueToNext = () => {
    if (!lastChoice) return

    const nextNodeId = lastChoice.choice.nextNode

    if (['quit', 'strategic', 'ending_judge'].includes(nextNodeId)) {
      const ending = nextNodeId === 'ending_judge'
        ? determineEnding(resources, flags)
        : endings[nextNodeId]
      setCurrentEnding(ending)
      setGameState('ending')
      return
    }

    if (resources.runway <= 0) {
      setCurrentEnding(endings.broke)
      setGameState('ending')
      return
    }
    if (resources.morale <= 0) {
      setCurrentEnding(endings.burnout)
      setGameState('ending')
      return
    }

    setCurrentNodeId(nextNodeId)
    setShowConsequence(false)
    setLastChoice(null)
  }

  const restart = () => {
    setGameState('intro')
    setResources({ ...INITIAL_RESOURCES })
    setFlags([])
    setCurrentNodeId('node_01')
    setCurrentEnding(null)
    setShowConsequence(false)
    setLastChoice(null)
  }

  const currentNode = getStoryNode(currentNodeId)

  return (
    <div className="app">
      {gameState === 'ending' ? (
        <FaultyTerminal />
      ) : (
        <LetterGlitch 
          glitchColors={['#C0392B', '#C8A96E', '#1E1E24']}
          glitchSpeed={50}
        />
      )}

      <div className="scanlines" />

      <div className="content-layer">
        {gameState === 'intro' && (
          <IntroPage onStart={startGame} />
        )}

        {gameState === 'playing' && currentNode && (
          <GamePage
            node={currentNode}
            resources={resources}
            flags={flags}
            trustLabel={getTrustLabel(resources.trust)}
            onChoice={handleChoice}
            showConsequence={showConsequence}
            lastChoice={lastChoice}
            onContinue={continueToNext}
          />
        )}

        {gameState === 'ending' && currentEnding && (
          <EndingPage
            ending={currentEnding}
            onRestart={restart}
          />
        )}
      </div>
    </div>
  )
}

export default App
