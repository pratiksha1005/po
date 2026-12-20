import { useState } from 'react'
import StartScreen from './components/StartScreen.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'
import { TOPICS, roundSize } from './data/questions.js'
import { shuffle, getBest, setBest } from './utils.js'

export default function App() {
  const [screen, setScreen] = useState('start') // 'start' | 'quiz' | 'result'
  const [topic, setTopic] = useState(null)
  const [questions, setQuestions] = useState([])
  const [result, setResult] = useState(null)
  const [round, setRound] = useState(0) // changes each round so Quiz starts fresh

  function startQuiz(key) {
    setTopic(key)
    setQuestions(shuffle(TOPICS[key].questions).slice(0, roundSize(key)))
    setRound((r) => r + 1)
    setScreen('quiz')
  }

  function finishQuiz({ score, total, missed }) {
    const isBest = score > getBest(topic)
    if (isBest) setBest(topic, score)
    setResult({ score, total, missed, isBest: isBest && score > 0 })
    setScreen('result')
  }

  return (
    <div className="stage">
      <div className="game">
        <div className="logo">
          <i>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
            </svg>
          </i>
          BrainBolt
        </div>

        {screen === 'start' && <StartScreen onPick={startQuiz} />}
        {screen === 'quiz' && <Quiz key={round} questions={questions} onFinish={finishQuiz} />}
        {screen === 'result' && (
          <Result
            {...result}
            onAgain={() => startQuiz(topic)}
            onChangeTopic={() => setScreen('start')}
          />
        )}
      </div>
    </div>
  )
}
