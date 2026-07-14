import { NavLink } from 'react-router-dom'
import logo from '../../assets/cflogo.png'
import { Button } from '../ui/Button'

export const PublicNavbar = () => (
  <nav className="navbar navbar-expand-lg cf-public-nav" aria-label="CampusFlow public navigation">
    <div className="container">
      <NavLink className="navbar-brand cf-brand" to="/">
        <img src={logo} alt="" />
        <span>CampusFlow</span>
      </NavLink>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#publicNav" aria-controls="publicNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse" id="publicNav">
        <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
          <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
          <li className="nav-item"><NavLink className="nav-link" to="/courses">Courses</NavLink></li>
          <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
          <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
          <li className="nav-item ms-lg-2">
            <NavLink to="/register"><Button icon="bi-person-plus">Apply now</Button></NavLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
)
