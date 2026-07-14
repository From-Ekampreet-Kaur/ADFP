import { useEffect } from 'react'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { useAdmin } from '../../context/AdminContext'

export const ReportsPage = () => {
  const { reports, loadReports } = useAdmin()

  useEffect(() => {
    loadReports().catch(() => undefined)
  }, [loadReports])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Reports</span>
        <h1>Admission and fee reports</h1>
        <p>Use connected reporting endpoints to review performance, collection, and verification trends.</p>
      </div>
      {!reports && <EmptyState title="No reports available" message="Report cards and charts will appear after backend integration." />}
      {reports && (
        <Card title="Operational summary" icon="bi-bar-chart">
          {(reports.metrics || []).map((metric) => (
            <ProgressBar key={metric.label} label={metric.label} value={metric.value} />
          ))}
        </Card>
      )}
    </div>
  )
}
