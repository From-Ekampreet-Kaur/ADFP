import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Input } from '../../components/ui/Input'
import { Loader } from '../../components/ui/Loader'
import { useNotifications } from '../../context/NotificationContext'
import { useStudent } from '../../context/StudentContext'

export const StudentProfilePage = () => {
  const { profile, loadProfile, updateProfile, isLoading, error, clearStudentError } = useStudent()
  const { addToast } = useNotifications()
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    loadProfile().then((data) => {
      setForm({
        name: data?.name || '',
        phone: data?.phone || '',
        address: data?.address || '',
      })
    }).catch(() => undefined)
  }, [loadProfile])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaved(false)
    try {
      await updateProfile(form)
      setSaved(true)
      addToast('Profile updated successfully.', 'success')
    } catch {
      setSaved(false)
      addToast('Profile update failed. Please try again.', 'danger')
    }
  }

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Profile</span>
        <h1>Student profile</h1>
        <p>Keep personal details ready for admissions, communication, and fee records.</p>
      </div>
      {isLoading && <Loader label="Loading profile" />}
      {error && <ErrorState message={error} title="We could not update your profile" />}
      {!profile && !isLoading && !error && <EmptyState title="Profile data is not available" message="Your profile details will appear here after the API responds." />}
      <Card title="Personal information" icon="bi-person" actions={profile ? <Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadProfile().catch(() => undefined) }}>Reload</Button> : null}>
        {saved && <div className="alert alert-success">Profile updated successfully.</div>}
        <form className="cf-form-grid" onSubmit={handleSubmit}>
          <Input id="profileName" label="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <Input id="profilePhone" label="Phone number" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          <div className="cf-field full">
            <label className="form-label" htmlFor="profileAddress">Address</label>
            <textarea id="profileAddress" className="form-control cf-control" rows="4" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
          </div>
          <div className="full"><Button type="submit" icon="bi-save" disabled={isLoading}>Save profile</Button></div>
        </form>
      </Card>
    </div>
  )
}
