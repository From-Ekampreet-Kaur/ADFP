import { Outlet } from 'react-router-dom'
import logo from '../../assets/cflogo.png'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../ui/Button'
import { Sidebar } from './Sidebar'

export const DashboardLayout = ({ section }) => {
  const { user, logout } = useAuth()

  return (
    <div className="cf-dashboard-shell">
      <Sidebar section={section} />
      <div className="cf-dashboard-main">
        <header className="cf-dashboard-header">
          <div className="cf-dashboard-brand">
            <img src={logo} alt="" />
            <div>
              <strong>CampusFlow</strong>
              <span>{section === 'admin' ? 'Administration' : 'Student Services'}</span>
            </div>
          </div>
          <div className="cf-user-area">
            <span>{user?.name || user?.email || 'CampusFlow user'}</span>
            <Button variant="secondary" icon="bi-box-arrow-right" onClick={logout}>Logout</Button>
          </div>
        </header>
        <main className="cf-dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
