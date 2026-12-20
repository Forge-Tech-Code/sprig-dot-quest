import { site } from '../siteInfo'

export default function PlayButton({ label = 'Get it on Google Play', className = '' }) {
  return <a href={site.playUrl} className={`play ${className}`.trim()}>{label} · {site.price}</a>
}
