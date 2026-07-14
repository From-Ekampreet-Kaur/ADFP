import { useEffect } from 'react'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { useAdmin } from '../../context/AdminContext'

export const AdminDashboardPage = () => {
  const { dashboard, loadDashboard } = useAdmin()

  useEffect(() => {
    loadDashboard().catch(() => undefined)
  }, [loadDashboard])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Admin dashboard</span>
        <h1>Admission operations overview</h1>
        <p>Monitor applicants, document queues, fee collection, course capacity, and notices.</p>
      </div>
      {!dashboard && <EmptyState title="Admin dashboard data is not available" message="Connect the admin dashboard endpoint to populate this view." />}
      {dashboard && (
        <div className="row g-4">
          <div className="col-md-3"><Card title="Students" icon="bi-people"><strong className="cf-metric">{dashboard.students}</strong></Card></div>
          <div className="col-md-3"><Card title="Applications" icon="bi-folder-check"><strong className="cf-metric">{dashboard.applications}</strong></Card></div>
          <div className="col-md-3"><Card title="Pending documents" icon="bi-shield"><strong className="cf-metric">{dashboard.pendingDocuments}</strong></Card></div>
          <div className="col-md-3"><Card title="Fee collection" icon="bi-cash-stack"><strong className="cf-metric">{dashboard.feeCollection}</strong></Card></div>
          <div className="col-12"><Card title="Admission completion" icon="bi-graph-up"><ProgressBar label="Processed applications" value={dashboard.processedPercent || 0} /></Card></div>
        </div>
      )}
    </div>
  )
}
