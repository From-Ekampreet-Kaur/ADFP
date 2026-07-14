import { NavLink } from 'react-router-dom'

export const Footer = () => (
  <footer className="cf-footer">
    <div className="container">
      <div>
        <strong>CampusFlow</strong>
        <p>Admissions, student records, documents, notifications, and fees in one connected portal.</p>
      </div>
      <nav aria-label="Footer navigation">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </div>
  </footer>
)
