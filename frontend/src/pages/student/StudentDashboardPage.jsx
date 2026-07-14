import { useEffect } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Loader } from '../../components/ui/Loader'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { useStudent } from '../../context/StudentContext'

export const StudentDashboardPage = () => {
  const { dashboard, loadDashboard, isLoading, error, clearStudentError } = useStudent()

  useEffect(() => {
    loadDashboard().catch(() => undefined)
  }, [loadDashboard])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Student dashboard</span>
        <h1>Your admission workspace</h1>
        <p>Track application progress, fee status, notifications, and required student actions.</p>
      </div>
      {isLoading && <Loader label="Loading dashboard" />}
      {error && <ErrorState message={error} title="We could not load your dashboard" />}
      {!isLoading && !error && !dashboard && <EmptyState title="Dashboard data is not available" message="Your dashboard will appear here once your student account is connected to the API." />}
      {dashboard && (
        <div className="row g-4">
          <div className="col-md-4"><Card title="Application" icon="bi-file-check"><strong className="cf-metric">{dashboard.applicationStatus}</strong></Card></div>
          <div className="col-md-4"><Card title="Fee balance" icon="bi-wallet2"><strong className="cf-metric">{dashboard.feeBalance}</strong></Card></div>
          <div className="col-md-4"><Card title="Unread notices" icon="bi-bell"><strong className="cf-metric">{dashboard.unreadNotifications}</strong></Card></div>
          <div className="col-12"><Card title="Admission progress" icon="bi-graph-up" actions={<Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadDashboard().catch(() => undefined) }}>Retry</Button>}><ProgressBar label="Completion" value={dashboard.progress || 0} /></Card></div>
        </div>
      )}
    </div>
  )
}
