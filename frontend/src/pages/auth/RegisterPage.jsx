import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { useAuth } from '../../context/AuthContext'

export const RegisterPage = () => {
  const navigate = useNavigate()
  const { register, authError, isLoading, clearAuthError } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const user = await register(form)
    navigate(user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard', { replace: true })
  }

  return (
    <section className="cf-auth-section">
      <Card title="Create your CampusFlow account" subtitle="Register once, then continue your admission workflow." icon="bi-person-plus" className="cf-auth-card">
        {authError && <div className="alert alert-danger">{authError}</div>}
        <form className="cf-form-grid single" onSubmit={handleSubmit}>
          <Input id="registerName" label="Full name" name="name" autoComplete="name" required value={form.name} onChange={(event) => { clearAuthError(); setForm({ ...form, name: event.target.value }) }} />
          <Input id="registerEmail" label="Email address" name="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => { clearAuthError(); setForm({ ...form, email: event.target.value }) }} />
          <Input id="registerPassword" label="Password" name="password" type="password" autoComplete="new-password" required minLength="8" value={form.password} onChange={(event) => { clearAuthError(); setForm({ ...form, password: event.target.value }) }} />
          <Button type="submit" icon="bi-check2-circle" disabled={isLoading}>{isLoading ? 'Creating account' : 'Register'}</Button>
        </form>
        <p className="cf-auth-note">Already registered? <NavLink to="/login">Login to CampusFlow</NavLink>.</p>
      </Card>
    </section>
  )
}
