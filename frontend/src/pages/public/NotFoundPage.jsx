import { NavLink } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'

export const NotFoundPage = () => (
  <section className="cf-page-section">
    <div className="container">
      <EmptyState title="Page not found" message="The page you requested is not part of the CampusFlow route map." icon="bi-map" />
      <div className="cf-centered-action">
        <NavLink to="/"><Button icon="bi-house">Return home</Button></NavLink>
      </div>
    </div>
  </section>
)
