/** Flips between day and night. Until it is pressed, the system setting decides (see index.css). */
export default function ThemeButton() {
  const flip = () => {
    const root = document.documentElement
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
    try { localStorage.setItem('theme', root.dataset.theme) } catch { /* blocked storage: not remembered */ }
  }
  return <button type="button" className="theme" onClick={flip} aria-label="Switch between light and dark">◐</button>
}
