import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { PublicNavbar } from './PublicNavbar'

export const PublicLayout = () => (
  <div className="cf-app">
    <PublicNavbar />
    <main className="cf-main-shell">
      <Outlet />
    </main>
    <Footer />
  </div>
)
