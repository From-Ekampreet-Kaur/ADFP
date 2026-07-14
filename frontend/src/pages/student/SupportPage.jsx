import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Input } from '../../components/ui/Input'
import { Loader } from '../../components/ui/Loader'
import { Table } from '../../components/ui/Table'
import { useNotifications } from '../../context/NotificationContext'
import { useStudent } from '../../context/StudentContext'

const columns = [
  { key: 'subject', label: 'Subject' },
  { key: 'category', label: 'Category' },
  { key: 'status', label: 'Status' },
  { key: 'createdAt', label: 'Created' },
]

export const SupportPage = () => {
  const { supportTickets, loadSupportTickets, createSupportTicket, isLoading, error, clearStudentError } = useStudent()
  const { addToast } = useNotifications()
  const [form, setForm] = useState({ subject: '', category: 'admission', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    loadSupportTickets().catch(() => undefined)
  }, [loadSupportTickets])

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await createSupportTicket(form)
      setForm({ subject: '', category: 'admission', message: '' })
      setSubmitted(true)
      addToast('Support request sent successfully.', 'success')
      await loadSupportTickets()
    } catch {
      setSubmitted(false)
      addToast('Support ticket could not be created.', 'danger')
    }
  }

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Support</span>
        <h1>Student support</h1>
        <p>Raise admission, document, fee, or account support requests.</p>
      </div>
      {isLoading && <Loader label="Loading support requests" />}
      {error && <ErrorState message={error} title="We could not process your request" />}
      <Card title="New support request" icon="bi-life-preserver" actions={<Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadSupportTickets().catch(() => undefined) }}>Reload</Button>}>
        {submitted && <div className="alert alert-success">Your support request was submitted successfully.</div>}
        <form className="cf-form-grid" onSubmit={handleSubmit}>
          <Input id="supportSubject" label="Subject" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} required />
          <Input id="supportCategory" label="Category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} required />
          <div className="cf-field full">
            <label className="form-label" htmlFor="supportMessage">Message</label>
            <textarea id="supportMessage" className="form-control cf-control" rows="4" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required />
          </div>
          <div className="full"><Button type="submit" icon="bi-send" disabled={isLoading}>Create ticket</Button></div>
        </form>
      </Card>
      {!supportTickets?.length && !isLoading && <EmptyState title="No support tickets" message="Submitted tickets will appear here." />}
      {!!supportTickets?.length && <Table columns={columns} rows={supportTickets} />}
    </div>
  )
}
