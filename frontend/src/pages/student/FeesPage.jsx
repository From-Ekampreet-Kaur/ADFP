import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Loader } from '../../components/ui/Loader'
import { useNotifications } from '../../context/NotificationContext'
import { useStudent } from '../../context/StudentContext'

export const FeesPage = () => {
  const { fees, loadFees, createPayment, isLoading, error, clearStudentError } = useStudent()
  const { addToast } = useNotifications()
  const [paymentMessage, setPaymentMessage] = useState('')

  useEffect(() => {
    loadFees().catch(() => undefined)
  }, [loadFees])

  const handlePay = async () => {
    if (!fees?.balance) return
    try {
      await createPayment({ amount: fees.balance, method: 'upi' })
      setPaymentMessage('Payment recorded successfully.')
      addToast('Payment recorded successfully.', 'success')
      await loadFees()
    } catch {
      setPaymentMessage('We could not record that payment right now.')
      addToast('Payment could not be processed right now.', 'danger')
    }
  }

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Fees</span>
        <h1>Fee summary</h1>
        <p>View payable amounts and start secure payment through the backend payment flow.</p>
      </div>
      {isLoading && <Loader label="Loading fee records" />}
      {error && <ErrorState message={error} title="We could not load your fee record" />}
      {!fees && !isLoading && !error && <EmptyState title="No fee record found" message="Your fee summary will appear here once the backend responds." />}
      {fees && (
        <div className="row g-4">
          <div className="col-md-4"><Card title="Total fee" icon="bi-cash"><strong className="cf-metric">{fees.total}</strong></Card></div>
          <div className="col-md-4"><Card title="Paid" icon="bi-check-circle"><strong className="cf-metric">{fees.paid}</strong></Card></div>
          <div className="col-md-4"><Card title="Balance" icon="bi-clock"><strong className="cf-metric">{fees.balance}</strong></Card></div>
          <div className="col-12"><Card title="Payment action" icon="bi-credit-card" actions={<Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadFees().catch(() => undefined) }}>Reload</Button>}><p>{paymentMessage || 'Pay the remaining balance in one step.'}</p><Button icon="bi-credit-card" onClick={handlePay} disabled={!fees.balance || isLoading}>Pay balance</Button></Card></div>
        </div>
      )}
    </div>
  )
}
