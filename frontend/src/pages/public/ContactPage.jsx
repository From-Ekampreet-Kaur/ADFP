import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'

export const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="cf-page-section">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <div className="cf-page-title compact">
              <span className="cf-kicker">Contact</span>
              <h1>Talk to the admissions office.</h1>
              <p>Use this form for admission questions, document requirements, fee assistance, or portal access help.</p>
            </div>
            <Card title="Campus helpdesk" icon="bi-headset">
              <p>Email: admissions@campusflow.edu</p>
              <p>Phone: +91 98765 43210</p>
              <p>Office hours: Monday to Friday, 9:00 AM to 5:00 PM</p>
            </Card>
          </div>
          <div className="col-lg-7">
            <Card title="Send an enquiry" subtitle="We will review your message as soon as possible." icon="bi-envelope">
              {submitted && <div className="alert alert-success">Thanks! Your enquiry has been recorded and the admissions team will follow up shortly.</div>}
              <form className="cf-form-grid" onSubmit={handleSubmit}>
                <Input id="contactName" label="Full name" name="name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
                <Input id="contactEmail" label="Email address" name="email" type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
                <div className="cf-field full">
                  <label className="form-label" htmlFor="contactMessage">Message</label>
                  <textarea id="contactMessage" className="form-control cf-control" rows="5" required value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
                </div>
                <div className="full"><Button type="submit" icon="bi-send">Send enquiry</Button></div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
