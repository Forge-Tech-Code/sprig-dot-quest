import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { site } from '../siteInfo'

/* The app's privacy policy. The source is sprig/PRIVACY.md: change both together. */
export default function Privacy() {
  return (
    <Prose title="Privacy">
      <Seo title="Privacy · Sprig" description="Sprig keeps everything on your phone." path="privacy/" />
      <p className="lede">
        Sprig, an app by Forge-Tech LLC, has no account, no analytics, no advertising and no tracking. It has no internet
        access: what you put in it stays on your phone, unless you save a backup file and take it somewhere else yourself.
        Phone backups to Google are switched off, so uninstalling the app deletes your data. Save a backup file first, in
        Settings, if you want to keep it. Uninstalling does not delete backup files you saved.
      </p>

      <h2>Reminders</h2>
      <p>
        The daily reminder is optional and off until you turn it on. Only then does Sprig ask for permission to show
        notifications. It also uses Android's permission to start after a restart, to set your reminder again.
      </p>

      <h2>Payment</h2>
      <p>Sprig is bought through Google Play. Google handles the payment; the app never sees your payment details.</p>

      <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Prose>
  )
}
