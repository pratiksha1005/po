function verdict(pct) {
  if (pct === 100) return ['Perfect score!', 'Flawless. You know this topic well.']
  if (pct >= 80) return ['Great job!', 'Very solid. Just a couple to polish.']
  if (pct >= 60) return ['Good effort', 'You have the basics. Review the missed ones below.']
  return ['Keep practising', 'Every expert started here. Try again and watch your score climb.']
}

export default function Result({ score, total, missed, isBest, onAgain, onChangeTopic }) {
  const pct = Math.round((score / total) * 100)
  const [title, message] = verdict(pct)

  return (
    <section className="card result">
      <div className="medal" style={{ '--pct': pct + '%' }}>
        <div>
          <b>
            {score}/{total}
          </b>
          <span>{pct}%</span>
        </div>
      </div>

      <h2 className="rtitle">{title}</h2>
      <p className="lead">{message}</p>
      {isBest && <span className="rbest">New best score!</span>}

      {missed.length > 0 && (
        <div className="review">
          <h3>Worth another look</h3>
          {missed.map((m) => (
            <div className="miss" key={m.q}>
              <b>{m.q}</b>
              <span>Answer: {m.a}</span>
            </div>
          ))}
        </div>
      )}

      <div className="btnrow">
        <button type="button" className="big" onClick={onAgain}>
          Play again
        </button>
        <button type="button" className="big alt" onClick={onChangeTopic}>
          Change topic
        </button>
      </div>
    </section>
  )
}
