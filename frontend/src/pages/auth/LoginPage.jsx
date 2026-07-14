import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { useAuth } from '../../context/AuthContext'

export const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, authError, isLoading, clearAuthError } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const user = await login(form)
    const fallback = user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'
    navigate(location.state?.from?.pathname || fallback, { replace: true })
  }

  return (
    <section className="cf-auth-section">
      <Card title="Welcome back" subtitle="Sign in to continue to your CampusFlow workspace." icon="bi-box-arrow-in-right" className="cf-auth-card">
        {authError && <div className="alert alert-danger">{authError}</div>}
        <form className="cf-form-grid single" onSubmit={handleSubmit}>
          <Input id="loginEmail" label="Email address" name="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => { clearAuthError(); setForm({ ...form, email: event.target.value }) }} />
          <Input id="loginPassword" label="Password" name="password" type="password" autoComplete="current-password" required value={form.password} onChange={(event) => { clearAuthError(); setForm({ ...form, password: event.target.value }) }} />
          <Button type="submit" icon="bi-shield-lock" disabled={isLoading}>{isLoading ? 'Signing in' : 'Login'}</Button>
        </form>
        <p className="cf-auth-note">New applicant? <NavLink to="/register">Create your student account</NavLink>.</p>
      </Card>
    </section>
  )
}
