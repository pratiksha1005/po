import { useEffect, useMemo, useRef, useState } from 'react'
import Timer from './Timer.jsx'
import { shuffle } from '../utils.js'

const SECONDS = 20
const TIMEOUT = '__timeout__'

export default function Quiz({ questions, onFinish }) {
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [marks, setMarks] = useState([]) // 1 = right, 0 = wrong, per question
  const [missed, setMissed] = useState([])
  const [picked, setPicked] = useState(null) // chosen option text, TIMEOUT, or null

  const item = questions[idx]
  const right = item.o[0]
  const answered = picked !== null
  const options = useMemo(() => shuffle(item.o), [item])
  const nextRef = useRef(null)

  function choose(text) {
    if (answered) return
    const ok = text === right
    setPicked(text)
    setMarks((m) => {
      const copy = [...m]
      copy[idx] = ok ? 1 : 0
      return copy
    })
    if (ok) setScore((s) => s + 1)
    else setMissed((m) => [...m, { q: item.q, a: right }])
  }

  function next() {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1)
      setPicked(null)
    } else {
      onFinish({ score, total: questions.length, missed })
    }
  }

  // Keys 1 to 4 choose an option.
  useEffect(() => {
    if (answered) return undefined
    const onKey = (e) => {
      const n = Number(e.key)
      if (n >= 1 && n <= options.length) choose(options[n - 1])
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  // Move focus to the Next button once an answer is chosen.
  useEffect(() => {
    if (answered) nextRef.current?.focus()
  }, [answered])

  const isLast = idx + 1 === questions.length
  const correct = picked === right

  return (
    <section className="card">
      <div className="qtop">
        <div className="qmeta">
          Question <b>{idx + 1}</b> of <b>{questions.length}</b> · Score <b>{score}</b>
        </div>
        <Timer
          seconds={SECONDS}
          running={!answered}
          resetKey={idx}
          onExpire={() => choose(TIMEOUT)}
        />
      </div>

      <div className="dots" aria-hidden="true">
        {questions.map((_, i) => (
          <i key={i} className={marks[i] === 1 ? 'ok' : marks[i] === 0 ? 'no' : i === idx ? 'now' : ''} />
        ))}
      </div>

      <h2 className="qtext">{item.q}</h2>

      <div className="opts">
        {options.map((text, i) => {
          let state = ''
          if (answered) state = text === right ? ' right' : text === picked ? ' wrong' : ' dim'
          return (
            <button
              key={text}
              type="button"
              className={'opt' + state}
              disabled={answered}
              onClick={() => choose(text)}
            >
              <span className="k">{String.fromCharCode(65 + i)}</span>
              <span>{text}</span>
            </button>
          )
        })}
      </div>

      {answered && (
        <>
          <div className={'fb ' + (correct ? 'ok' : 'no')} aria-live="polite">
            <strong>{correct ? 'Correct!' : picked === TIMEOUT ? "Time's up." : 'Not quite.'}</strong>
            <p>{item.e}</p>
          </div>
          <button ref={nextRef} type="button" className="next" onClick={next}>
            {isLast ? 'See my results' : 'Next question'}
          </button>
        </>
      )}
    </section>
  )
}
