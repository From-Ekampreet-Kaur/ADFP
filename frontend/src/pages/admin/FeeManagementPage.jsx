import { useEffect } from 'react'
import { Table } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'course', label: 'Course' },
  { key: 'total', label: 'Total' },
  { key: 'paid', label: 'Paid' },
  { key: 'balance', label: 'Balance' },
  { key: 'status', label: 'Status' },
]

export const FeeManagementPage = () => {
  const { fees, loadFees } = useAdmin()

  useEffect(() => {
    loadFees().catch(() => undefined)
  }, [loadFees])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Fees</span>
        <h1>Fee management</h1>
        <p>Track fee records, paid amounts, outstanding balances, and payment status.</p>
      </div>
      <Table columns={columns} rows={fees} emptyTitle="No fee records found" />
    </div>
  )
}
