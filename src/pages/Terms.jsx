import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { site } from '../siteInfo'

/* Draft terms, not reviewed by a lawyer. Bump the date below when the wording changes. */
export default function Terms() {
  return (
    <Prose title="Terms">
      <Seo title="Terms · Sprig" description="The terms for using Sprig." path="terms/" />
      <p className="lede">
        These terms cover the Sprig app, made by <a href={site.companyUrl}>{site.company}</a>. By using Sprig you
        agree to them.
      </p>
      <p>Last updated 29 November 2026.</p>

      <h2>Buying Sprig</h2>
      <p>
        Sprig is a one-time purchase through Google Play. There is no subscription and nothing to buy inside the app.
        Google Play's terms and refund policy apply to the purchase.
      </p>

      <h2>Your data is yours</h2>
      <p>
        What you add stays on your phone; see the <a href="../privacy/">privacy policy</a>. Uninstalling the app or
        losing the phone loses it.
      </p>

      <h2>Responsibility</h2>
      <p>
        Sprig is provided as it is. As far as the law allows, we are not liable for lost data or for indirect losses
        from using the app. Nothing in these terms limits rights you have under the consumer law of the country you
        live in, or any responsibility that cannot be excluded by law.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date above shows the latest version.</p>

      <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Prose>
  )
}
