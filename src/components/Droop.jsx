import { useEffect, useRef, useState } from 'react'
import { asset } from '../images'

// The picture is 520 x 480. Above POT it is leaves, which sag and yellow; below it, the pot, which stays.
const W = 520, H = 480, POT = 338, STEM = 268, SIDE = 50, TOP = 40

/** How thirsty the plant looks, 0 to 1, for a plant that likes water every 7 days. */
const droop = (day) => Math.min(1, Math.max(0, (day - 4) / 7))

function draw(img, pot, leaves, d) {
  const p = pot.getContext('2d'), l = leaves.getContext('2d')
  p.clearRect(0, 0, pot.width, pot.height)
  l.clearRect(0, 0, leaves.width, leaves.height)
  p.drawImage(img, 0, POT, W, H - POT, SIDE, TOP + POT, W, H - POT)
  const tall = (POT + 2) * (1 - 0.14 * d)
  for (let x = 0; x < W; x += 2) {
    const out = (x - STEM) / 180
    l.drawImage(img, x, 0, 2, POT + 2, SIDE + x, TOP + POT + 2 - tall + d * 95 * out * out, 2.6, tall)
  }
  leaves.style.filter = `sepia(${0.65 * d}) saturate(${1 - 0.1 * d}) brightness(${1 + 0.08 * d})`
}

/** A plant that droops as the days since its last watering go by. Without JavaScript it is a plain picture. */
export default function Droop({ day }) {
  const img = useRef(), pot = useRef(), leaves = useRef(), shown = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    img.current.decode().then(() => alive && setReady(true), () => {}) // no picture: the alt text stays
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!ready) return
    const to = droop(day), from = shown.current ?? to, start = performance.now()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    const step = (now) => {
      const k = still ? 1 : Math.min(1, Math.max(0, (now - start) / 700))
      shown.current = from + (to - from) * (1 - (1 - k) ** 3)
      draw(img.current, pot.current, leaves.current, shown.current)
      if (k < 1) frame = requestAnimationFrame(step)
    }
    step(start)
    return () => cancelAnimationFrame(frame)
  }, [day, ready])

  return (
    <div className={ready ? 'droop ready' : 'droop'}>
      <img ref={img} src={asset('photos/monstera.webp')} width={W} height={H} alt="A monstera in a blue pot. It droops when it is thirsty." />
      <canvas ref={pot} width="620" height="520" aria-hidden="true" />
      <canvas ref={leaves} width="620" height="520" aria-hidden="true" />
    </div>
  )
}
