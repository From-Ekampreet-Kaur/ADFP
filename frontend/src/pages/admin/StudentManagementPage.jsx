import { useEffect } from 'react'
import { Table } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'course', label: 'Course' },
  { key: 'status', label: 'Status' },
]

export const StudentManagementPage = () => {
  const { students, loadStudents } = useAdmin()

  useEffect(() => {
    loadStudents().catch(() => undefined)
  }, [loadStudents])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Students</span>
        <h1>Student management</h1>
        <p>Search and maintain student admission records from the connected backend.</p>
      </div>
      <Table columns={columns} rows={students} emptyTitle="No students found" />
    </div>
  )
}
