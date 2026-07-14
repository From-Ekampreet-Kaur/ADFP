import { useEffect } from 'react'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Loader } from '../../components/ui/Loader'
import { Table } from '../../components/ui/Table'
import { useStudent } from '../../context/StudentContext'

const columns = [
  { key: 'receiptNo', label: 'Receipt' },
  { key: 'amount', label: 'Amount' },
  { key: 'method', label: 'Method' },
  { key: 'paidAt', label: 'Paid at' },
  { key: 'status', label: 'Status' },
]

export const PaymentHistoryPage = () => {
  const { payments, loadPayments, isLoading, error, clearStudentError } = useStudent()

  useEffect(() => {
    loadPayments().catch(() => undefined)
  }, [loadPayments])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Payments</span>
        <h1>Payment history</h1>
        <p>Receipts and transaction records from the fee service appear here.</p>
      </div>
      {isLoading && <Loader label="Loading payment history" />}
      {error && <ErrorState message={error} title="We could not load your payment history" />}
      {!isLoading && !error && !payments?.length && <EmptyState title="No payments recorded" message="Completed payments will appear here after the fee API responds." />}
      {!isLoading && !error && !!payments?.length && <Table columns={columns} rows={payments} emptyTitle="No payments recorded" />}
      <Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadPayments().catch(() => undefined) }}>Retry</Button>
    </div>
  )
}
