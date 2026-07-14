import { useEffect } from 'react'
import { Button } from '../../components/ui/Button'
import { Table } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'

const columns = [
  { key: 'applicationId', label: 'Application ID' },
  { key: 'studentName', label: 'Student' },
  { key: 'course', label: 'Course' },
  { key: 'status', label: 'Status' },
  {
    key: 'actions',
    label: 'Actions',
    render: (row) => <Button variant="secondary" icon="bi-check2" onClick={() => row.onApprove?.(row.id)}>Review</Button>,
  },
]

export const AdmissionManagementPage = () => {
  const { admissions, loadAdmissions, updateAdmission } = useAdmin()

  useEffect(() => {
    loadAdmissions().catch(() => undefined)
  }, [loadAdmissions])

  const rows = admissions.map((admission) => ({
    ...admission,
    onApprove: (id) => updateAdmission(id, { status: 'under_review' }).catch(() => undefined),
  }))

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Admissions</span>
        <h1>Admission management</h1>
        <p>Review submitted applications, assign decisions, and move applicants through the workflow.</p>
      </div>
      <Table columns={columns} rows={rows} emptyTitle="No applications found" />
    </div>
  )
}
