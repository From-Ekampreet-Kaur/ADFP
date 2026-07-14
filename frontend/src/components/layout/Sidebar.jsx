import { NavLink } from 'react-router-dom'

const studentLinks = [
  { to: '/student/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
  { to: '/student/profile', label: 'Profile', icon: 'bi-person' },
  { to: '/student/admission', label: 'Admission Form', icon: 'bi-file-earmark-text' },
  { to: '/student/status', label: 'Application Status', icon: 'bi-list-check' },
  { to: '/student/fees', label: 'Fees', icon: 'bi-credit-card' },
  { to: '/student/payments', label: 'Payment History', icon: 'bi-receipt' },
  { to: '/student/notifications', label: 'Notifications', icon: 'bi-bell' },
  { to: '/student/support', label: 'Support', icon: 'bi-life-preserver' },
]

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
  { to: '/admin/students', label: 'Student Management', icon: 'bi-people' },
  { to: '/admin/admissions', label: 'Admission Management', icon: 'bi-folder-check' },
  { to: '/admin/courses', label: 'Course Management', icon: 'bi-journal-bookmark' },
  { to: '/admin/fees', label: 'Fee Management', icon: 'bi-cash-stack' },
  { to: '/admin/notifications', label: 'Notifications', icon: 'bi-megaphone' },
  { to: '/admin/reports', label: 'Reports', icon: 'bi-graph-up' },
  { to: '/admin/documents', label: 'Document Verification', icon: 'bi-shield-check' },
]

export const Sidebar = ({ section }) => {
  const links = section === 'admin' ? adminLinks : studentLinks

  return (
    <aside className="cf-sidebar" aria-label={`${section} navigation`}>
      <div className="cf-sidebar-title">{section === 'admin' ? 'Admin Console' : 'Student Portal'}</div>
      <nav>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className="cf-sidebar-link">
            <i className={`bi ${link.icon}`} aria-hidden="true" />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
