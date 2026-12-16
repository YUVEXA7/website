import { useEffect, useRef } from 'react'
import { navigate } from '../router'
import { useCurrentStudent } from './store'
import { PortalShell } from './PortalShell'
import { PortalDashboard } from './PortalDashboard'
import { PortalCatalog } from './PortalCatalog'
import { PortalCourse } from './PortalCourse'
import { PortalMaterials } from './PortalMaterials'
import { PortalLearn } from './PortalLearn'
import { PortalMissing } from './PortalMissing'
import './portal.css'

function readSlug(pathname, prefix) {
  try {
    return decodeURIComponent(pathname.slice(prefix.length))
  } catch {
    return pathname.slice(prefix.length)
  }
}

export function PortalPage({ pathname, search }) {
  const student = useCurrentStudent()
  const hasSignedIn = useRef(Boolean(student))

  const destination = `${pathname}${search}`
  useEffect(() => {
    if (student) {
      hasSignedIn.current = true
      return
    }

    // Only bounce visitors who arrived without a session. A student who has
    // just signed out is already being sent to the landing page.
    if (!hasSignedIn.current) {
      navigate(`/signup?next=${encodeURIComponent(destination)}`, { replace: true })
    }
  }, [destination, student])

  if (!student) {
    return <div className="portal-blank" aria-hidden="true" />
  }

  let content

  if (pathname === '/portal') {
    content = <PortalDashboard student={student} />
  } else if (pathname === '/portal/courses') {
    content = <PortalCatalog student={student} />
  } else if (
    pathname.startsWith('/portal/courses/') &&
    pathname.length > '/portal/courses/'.length
  ) {
    content = (
      <PortalCourse
        student={student}
        slug={readSlug(pathname, '/portal/courses/')}
      />
    )
  } else if (pathname === '/portal/materials') {
    content = <PortalMaterials student={student} />
  } else if (
    pathname.startsWith('/portal/learn/') &&
    pathname.length > '/portal/learn/'.length
  ) {
    content = (
      <PortalLearn
        student={student}
        slug={readSlug(pathname, '/portal/learn/')}
      />
    )
  } else {
    content = <PortalMissing />
  }

  return (
    <PortalShell student={student} pathname={pathname}>
      {content}
    </PortalShell>
  )
}
