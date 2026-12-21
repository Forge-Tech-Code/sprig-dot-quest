import { useState } from 'react'
import Droop from '../components/Droop'
import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'
import { asset } from '../images'

const EVERY = 7 // Monty's days between waterings

/** What the app does today (`../sprig`: ui/home, ui/calendar, widget/, reminders/). */
const WHAT = [
  ['Tap to water', 'Wrong plant? Undo it.'],
  ['Still damp?', 'Say so, and Sprig asks again in two days.'],
  ['A watering calendar', 'What you watered, and who wants water next, by month or by week.'],
  ['On your home screen', 'Your plants on a windowsill, as a widget. Water a thirsty plant without opening the app.'],
  ['One quiet reminder', 'Once a day if you want it, and only when somebody needs water. Leave out any plant you like.'],
]

function statusOn(day) {
  const n = Math.abs(EVERY - day), days = n === 1 ? '1 day' : `${n} days`
  if (day === 0) return 'Just watered'
  if (day === EVERY) return 'Water today'
  return day < EVERY ? `Water in ${days}` : `Due ${days} ago`
}

export default function Home() {
  const [day, setDay] = useState(10)
  return (
    <Layout>
      <Seo title="Sprig: plant watering reminders for Android" description="Plants that droop until you water them, and a widget for your home screen. One-time purchase on Google Play." />
      <div className="field">
        <header className="bar wrap"><span className="name">Sprig</span><PlayButton label="Get Sprig" className="short" /><ThemeButton /></header>
        <section className="hero wrap">
          <div className="say">
            <h1>It droops until you water it.</h1>
            <p>Sprig keeps count of every plant you own, and shows you who is thirsty before the real one wilts.</p>
            <div className="plant">
              <div><strong>Monty</strong><p className="status" aria-live="polite">{statusOn(day)}</p></div>
              <button type="button" onClick={() => setDay(0)}>Water</button>
              <label htmlFor="days">Days since the last watering: {day}</label>
              <input id="days" type="range" min="0" max="12" value={day} onChange={(e) => setDay(Number(e.target.value))} />
            </div>
          </div>
          <Droop day={day} />
        </section>
      </div>
      <main>
        <section className="deep">
          <div className="wrap split">
            <img className="phone" src={asset('photos/app.webp')} width="620" height="1237" loading="lazy"
              alt="Sprig's home screen: a drooping basil on lime, a button to water it, and the other plants in a row with the thirsty ones first" />
            <div>
              <h2>The thirsty ones come first.</h2>
              <ul className="what">
                {WHAT.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
              </ul>
            </div>
          </div>
        </section>
        {/* Seasonal: take the Christmas sentences out in early January, and the whole section at the end of January. */}
        <section className="season">
          <div className="wrap">
            <div>
              <h2>This year, keep them all alive.</h2>
              <p>A New Year's resolution for people with plants: add them once, and let Sprig keep count. There is a Christmas look too, with fairy lights on the sill. Pick it under Theme.</p>
            </div>
            <img src={asset('photos/orchid.webp')} width="520" height="480" loading="lazy" alt="" />
          </div>
        </section>
        <section className="buy">
          <div className="wrap">
            <div>
              <h2>Yours for good.</h2>
              <p>One payment. No account, no ads, no subscription. Sprig has no internet access, so your plants stay on your phone. Android 8.0 and up.</p>
            </div>
            <PlayButton />
          </div>
        </section>
      </main>
    </Layout>
  )
}
