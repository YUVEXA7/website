import { ArrowRight } from '../components/Icons'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link } from '../router'

export function PortalMissing({ title = 'That page is not in your studio.' }) {
  usePageTitle('Page not found — Yuvexa student studio')

  return (
    <div className="portal-page portal-missing">
      <p className="portal-kicker">
        <span>Student studio</span>
        <span>404</span>
      </p>
      <h1 className="portal-title">
        Nothing filed
        <em>under this page.</em>
      </h1>
      <p className="portal-intro">{title}</p>
      <div className="portal-missing__actions">
        <Link className="button button--dark" href="/portal/courses">
          Back to the course library
          <ArrowRight className="button__arrow" />
        </Link>
        <Link className="button button--outline" href="/portal">
          Return to dashboard
        </Link>
      </div>
    </div>
  )
}
