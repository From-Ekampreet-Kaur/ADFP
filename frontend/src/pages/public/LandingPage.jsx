import { NavLink } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export const LandingPage = () => (
  <>
    <section className="cf-hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <span className="cf-kicker">Modern admission and fee operations</span>
            <h1>CampusFlow brings admissions, student records, and payments into one calm workspace.</h1>
            <p>
              Designed for colleges that need a connected portal for applications, document verification,
              fee tracking, notifications, and student support.
            </p>
            <div className="cf-hero-actions">
              <NavLink to="/register"><Button icon="bi-send">Start application</Button></NavLink>
              <NavLink to="/login"><Button variant="secondary" icon="bi-box-arrow-in-right">Portal login</Button></NavLink>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="cf-hero-panel">
              <div>
                <span>Admissions</span>
                <strong>Application workflow</strong>
              </div>
              <div>
                <span>Finance</span>
                <strong>Fees and receipts</strong>
              </div>
              <div>
                <span>Operations</span>
                <strong>Admin verification</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="cf-section">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4"><Card title="Apply" icon="bi-file-earmark-plus"><p>Students submit complete applications with contact, academic, document, and program details.</p></Card></div>
          <div className="col-md-4"><Card title="Review" icon="bi-shield-check"><p>Administrators review admissions, verify documents, manage seats, and communicate decisions.</p></Card></div>
          <div className="col-md-4"><Card title="Pay" icon="bi-credit-card"><p>Fee records, payment history, reminders, and receipts stay attached to the student journey.</p></Card></div>
        </div>
      </div>
    </section>
  </>
)
