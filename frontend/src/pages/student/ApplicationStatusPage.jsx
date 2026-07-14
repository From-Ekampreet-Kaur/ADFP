import { useEffect } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Loader } from '../../components/ui/Loader'
import { Timeline } from '../../components/ui/Timeline'
import { useStudent } from '../../context/StudentContext'

export const ApplicationStatusPage = () => {
  const { applicationStatus, loadApplicationStatus, isLoading, error, clearStudentError } = useStudent()

  useEffect(() => {
    loadApplicationStatus().catch(() => undefined)
  }, [loadApplicationStatus])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Status</span>
        <h1>Application status</h1>
        <p>Follow each review stage from submitted application to admission decision.</p>
      </div>
      {isLoading && <Loader label="Checking application status" />}
      {error && <ErrorState message={error} title="We could not load application status" />}
      {!applicationStatus && !isLoading && !error && <EmptyState title="No status available" message="Application status steps will be shown after the backend returns them." />}
      {applicationStatus && (
        <Card title={applicationStatus.currentStage} subtitle={applicationStatus.summary} icon="bi-list-check" actions={<Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadApplicationStatus().catch(() => undefined) }}>Refresh</Button>}>
          <Timeline items={applicationStatus.timeline || []} />
        </Card>
      )}
    </div>
  )
}
