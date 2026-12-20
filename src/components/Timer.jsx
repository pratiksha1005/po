import { useEffect, useRef, useState } from 'react'

const CIRCUMFERENCE = 138.2 // 2 * PI * radius (22)

// Counts down from `seconds` whenever `resetKey` changes, while `running` is true.
export default function Timer({ seconds, running, resetKey, onExpire }) {
  const [left, setLeft] = useState(seconds)
  const expireRef = useRef(onExpire)
  expireRef.current = onExpire

  useEffect(() => {
    if (!running) return undefined
    const endAt = Date.now() + seconds * 1000
    setLeft(seconds)
    const id = setInterval(() => {
      const remaining = Math.max(0, (endAt - Date.now()) / 1000)
      setLeft(remaining)
      if (remaining <= 0) {
        clearInterval(id)
        expireRef.current()
      }
    }, 200)
    return () => clearInterval(id)
  }, [resetKey, running, seconds])

  return (
    <div className={'timer' + (left <= 5 ? ' low' : '')} role="timer" aria-label="Time left">
      <svg viewBox="0 0 50 50">
        <circle className="t" cx="25" cy="25" r="22" />
        <circle
          className="v"
          cx="25"
          cy="25"
          r="22"
          style={{ strokeDashoffset: CIRCUMFERENCE * (1 - left / seconds) }}
        />
      </svg>
      <b>{Math.ceil(left)}</b>
    </div>
  )
}
