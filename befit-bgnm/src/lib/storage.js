// A small local-storage boundary keeps the UI easy to replace with an API later.
export function readStored(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved === null ? fallback : JSON.parse(saved)
  } catch {
    return fallback
  }
}

export function writeStored(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
