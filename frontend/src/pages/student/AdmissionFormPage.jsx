import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Input } from '../../components/ui/Input'
import { Loader } from '../../components/ui/Loader'
import { Select } from '../../components/ui/Select'
import { useNotifications } from '../../context/NotificationContext'
import { useStudent } from '../../context/StudentContext'

const programOptions = [
  { value: '', label: 'Select a program' },
  { value: 'undergraduate', label: 'Undergraduate program' },
  { value: 'postgraduate', label: 'Postgraduate program' },
  { value: 'diploma', label: 'Diploma program' },
]

export const AdmissionFormPage = () => {
  const { admission, loadAdmission, saveAdmission, isLoading, error, clearStudentError } = useStudent()
  const { addToast } = useNotifications()
  const [form, setForm] = useState({ programType: '', preferredCourse: '', previousInstitution: '', percentage: '' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    loadAdmission().then((data) => {
      setForm({
        programType: data?.programType || '',
        preferredCourse: data?.preferredCourse || '',
        previousInstitution: data?.previousInstitution || '',
        percentage: data?.percentage || '',
      })
    }).catch(() => undefined)
  }, [loadAdmission])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaved(false)
    try {
      await saveAdmission({ ...form, submit: true })
      setSaved(true)
      addToast('Application submitted successfully.', 'success')
    } catch {
      setSaved(false)
      addToast('Your application could not be submitted right now.', 'danger')
    }
  }

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Admission</span>
        <h1>Admission form</h1>
        <p>Submit program preferences and academic information for administrative review.</p>
      </div>
      {isLoading && <Loader label="Saving application" />}
      {error && <ErrorState message={error} title="Your application could not be saved" />}
      {!admission && !isLoading && !error && <EmptyState title="No admission record yet" message="Your saved application will appear here after the API returns your submission." />}
      <Card title="Application details" subtitle={admission?.updatedAt ? `Last updated ${admission.updatedAt}` : 'Saved records will appear after backend connection.'} icon="bi-file-earmark-text" actions={<Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearStudentError(); loadAdmission().catch(() => undefined) }}>Reload</Button>}>
        {saved && <div className="alert alert-success">Application saved and submitted successfully.</div>}
        <form className="cf-form-grid" onSubmit={handleSubmit}>
          <Select id="programType" label="Program type" options={programOptions} value={form.programType} onChange={(event) => setForm({ ...form, programType: event.target.value })} required />
          <Input id="preferredCourse" label="Preferred course" value={form.preferredCourse} onChange={(event) => setForm({ ...form, preferredCourse: event.target.value })} required />
          <Input id="previousInstitution" label="Previous institution" value={form.previousInstitution} onChange={(event) => setForm({ ...form, previousInstitution: event.target.value })} required />
          <Input id="percentage" label="Academic percentage" type="number" min="0" max="100" value={form.percentage} onChange={(event) => setForm({ ...form, percentage: event.target.value })} required />
          <div className="full"><Button type="submit" icon="bi-send-check" disabled={isLoading}>Save application</Button></div>
        </form>
      </Card>
    </div>
  )
}
