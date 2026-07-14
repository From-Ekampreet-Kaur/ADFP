import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { useAdmin } from '../../context/AdminContext'

export const AdminNotificationsPage = () => {
  const { sendNotification } = useAdmin()
  const [form, setForm] = useState({ title: '', message: '', audience: 'students' })

  const handleSubmit = (event) => {
    event.preventDefault()
    sendNotification(form).then(() => setForm({ title: '', message: '', audience: 'students' })).catch(() => undefined)
  }

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Notifications</span>
        <h1>Send notifications</h1>
        <p>Create student or staff notices that are delivered through the notification service.</p>
      </div>
      <Card title="Compose notification" icon="bi-megaphone">
        <form className="cf-form-grid" onSubmit={handleSubmit}>
          <Input id="noticeTitle" label="Title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          <Input id="noticeAudience" label="Audience" value={form.audience} onChange={(event) => setForm({ ...form, audience: event.target.value })} required />
          <div className="cf-field full">
            <label className="form-label" htmlFor="noticeMessage">Message</label>
            <textarea id="noticeMessage" className="form-control cf-control" rows="5" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required />
          </div>
          <div className="full"><Button type="submit" icon="bi-send">Send notification</Button></div>
        </form>
      </Card>
    </div>
  )
}
