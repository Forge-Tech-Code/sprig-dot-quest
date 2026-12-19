import { useState } from 'react'
import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'
import { asset } from '../images'

// Where each plant stands, in percent of the picture, by day and by night.
const PLANTS = [
  { name: 'Monstera', day: [23.5, 38], night: [30, 39] },
  { name: 'Basil', day: [49, 52], night: [51, 59] },
  { name: 'Pothos', day: [68, 34], night: [41, 83] },
  { name: 'Succulent', day: [65, 61], night: [64, 66] },
]

/** What the app does today (`../sprig`: ui/home, reminders/). */
const WHAT = [
  ['Add your plants', 'A name, and how many days it likes between waterings.'],
  ['See who is thirsty', 'Today\'s plants come first. Tap to water, and undo a slip.'],
  ['One quiet reminder', 'Once a day if you want it, and only when somebody needs water.'],
]

function Shelf({ time, watered, water }) {
  return (
    <div className={`shelf ${time === 'day' ? 'light' : 'dark'}`}>
      <img src={asset(`photos/windowsill-${time}.webp`)} width="1344" height="768" loading="lazy"
        alt="Houseplants and a brass watering can on a windowsill" />
      {PLANTS.map((p) => (
        <button key={p.name} type="button" className={watered.includes(p.name) ? 'spot wet' : 'spot'}
          style={{ left: `${p[time][0]}%`, top: `${p[time][1]}%` }} aria-label={`Water the ${p.name.toLowerCase()}`}
          onClick={() => water(p.name)}>
          <i /><i /><i />
        </button>
      ))}
    </div>
  )
}

export default function Home() {
  const [watered, setWatered] = useState([])
  // A watered plant moves to the end of the list, so the caption names the latest one.
  const water = (name) => setWatered((w) => [...w.filter((n) => n !== name), name])
  const left = PLANTS.length - watered.length
  const status = !watered.length ? 'Tap a plant to water it.'
    : left ? `${watered.at(-1)}: watered. ${left} to go.` : "Everyone's happy."
  return (
    <Layout>
      <Seo title="Sprig: plant watering reminders for Android" description="Little reminders for your leafy friends. One-time purchase on Google Play." />
      <header className="bar"><h1>Sprig</h1><ThemeButton /></header>
      <main className="sill">
        <Shelf time="day" watered={watered} water={water} />
        <Shelf time="night" watered={watered} water={water} />
        <p className="status" aria-live="polite">{status}</p>
        <h2>Little reminders for your leafy friends.</h2>
        <PlayButton />
        <p className="small">Android 8.0 and up · one-time purchase, no ads</p>
        <ul className="what">
          {WHAT.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
        </ul>
        {/* Seasonal: take the Christmas half out in early January, and the rest at the end of January. */}
        <section className="season">
          <img src={asset('photos/windowsill-christmas.webp')} width="1344" height="768" loading="lazy"
            alt="The same windowsill with fairy lights, fir and red berries, and snow outside" />
          <div>
            <h2>The windowsill, dressed for Christmas.</h2>
            <p>Sprig has a Christmas look. Turn it on in Settings, whenever you like.</p>
            <h2>This year, keep them all alive.</h2>
            <p>A New Year's resolution for people with plants: add them once, and let Sprig keep count.</p>
          </div>
        </section>
      </main>
    </Layout>
  )
}
