import { Card } from '../../components/ui/Card'

export const AboutPage = () => (
  <section className="cf-page-section">
    <div className="container">
      <div className="cf-page-title">
        <span className="cf-kicker">About CampusFlow</span>
        <h1>Built for admission offices that need clarity without slowing students down.</h1>
        <p>CampusFlow connects public admission discovery, student self-service, and administrative review in one production-ready frontend.</p>
      </div>
      <div className="row g-4">
        <div className="col-lg-4"><Card title="Student-first" icon="bi-person-check"><p>Accessible forms, visible progress, status updates, and support make the admission process easier to follow.</p></Card></div>
        <div className="col-lg-4"><Card title="Admin-ready" icon="bi-kanban"><p>Admissions, course records, fee workflows, document checks, and reports are organized for daily operations.</p></Card></div>
        <div className="col-lg-4"><Card title="Backend-ready" icon="bi-plug"><p>Every data workflow is routed through Context and Axios services so backend integration stays clean.</p></Card></div>
      </div>
    </div>
  </section>
)
