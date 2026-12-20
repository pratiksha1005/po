import { TOPICS, TOPIC_ORDER, roundSize } from '../data/questions.js'
import { getBest } from '../utils.js'

export default function StartScreen({ onPick }) {
  return (
    <section className="card">
      <h1 className="start-title">Test your tech basics</h1>
      <p className="lead">Pick a topic. Each question has a countdown, so think fast.</p>

      <div className="topics">
        {TOPIC_ORDER.map((key) => {
          const t = TOPICS[key]
          const count = roundSize(key)
          const best = getBest(key)
          return (
            <button key={key} type="button" className="topic" onClick={() => onPick(key)}>
              <span className="em">{t.abbr}</span>
              <span>
                <b>{t.label}</b>
                <small>
                  {t.info} · {count} questions
                </small>
              </span>
              {best > 0 && (
                <span className="best">
                  Best {best}/{count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="rules">
        <span>20 seconds per question</span>
        <span>Instant feedback</span>
        <span>Best score saved</span>
      </div>
    </section>
  )
}
