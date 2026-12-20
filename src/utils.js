// Fisher-Yates shuffle. Returns a new array and leaves the original alone.
export function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Best scores live in localStorage. It can be unavailable, so wrap it in try/catch.
const KEY = 'brainbolt.best.'

export function getBest(topic) {
  try {
    return Number(localStorage.getItem(KEY + topic)) || 0
  } catch {
    return 0
  }
}

export function setBest(topic, value) {
  try {
    localStorage.setItem(KEY + topic, String(value))
  } catch {
    /* ignore */
  }
}
