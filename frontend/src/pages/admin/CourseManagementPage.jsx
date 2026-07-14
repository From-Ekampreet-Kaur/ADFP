import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Table } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'

const columns = [
  { key: 'name', label: 'Course' },
  { key: 'code', label: 'Code' },
  { key: 'department', label: 'Department' },
  { key: 'duration', label: 'Duration' },
  { key: 'seats', label: 'Seats' },
  { key: 'feeAmount', label: 'Fee amount' },
]

export const CourseManagementPage = () => {
  const { courses, loadCourses, saveCourse } = useAdmin()
  const [form, setForm] = useState({ name: '', code: '', department: '', duration: '', seats: '', feeAmount: '' })

  useEffect(() => {
    loadCourses().catch(() => undefined)
  }, [loadCourses])

  const handleSubmit = (event) => {
    event.preventDefault()
    saveCourse(form).then(() => setForm({ name: '', department: '', duration: '', seats: '' })).catch(() => undefined)
  }

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Courses</span>
        <h1>Course management</h1>
        <p>Create and update programs shown to applicants.</p>
      </div>
      <Card title="Add course" icon="bi-journal-plus">
        <form className="cf-form-grid" onSubmit={handleSubmit}>
          <Input id="courseName" label="Course name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <Input id="courseCode" label="Course code" value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} required />
          <Input id="department" label="Department" value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })} required />
          <Input id="duration" label="Duration" value={form.duration} onChange={(event) => setForm({ ...form, duration: event.target.value })} required />
          <Input id="seats" label="Seats" type="number" min="0" value={form.seats} onChange={(event) => setForm({ ...form, seats: event.target.value })} required />
          <Input id="feeAmount" label="Fee amount" type="number" min="0" value={form.feeAmount} onChange={(event) => setForm({ ...form, feeAmount: event.target.value })} required />
          <div className="full"><Button type="submit" icon="bi-save">Save course</Button></div>
        </form>
      </Card>
      <Table columns={columns} rows={courses} emptyTitle="No courses found" />
    </div>
  )
}
