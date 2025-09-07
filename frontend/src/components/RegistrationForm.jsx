
import React, { useState } from 'react'
import { registerUser } from '../api'

const Input = ({label, type='text', value, onChange, name, placeholder, error}) => (
  <div style={{marginBottom:16}}>
    <label style={{display:'block',fontSize:14,marginBottom:6}} htmlFor={name}>{label}</label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width:'100%',padding:'10px 12px',borderRadius:10,border:'1px solid ' + (error ? '#e74c3c' : '#ddd'),
        outline:'none'
      }}
    />
    {error ? <div style={{color:'#e74c3c',fontSize:12,marginTop:6}}>{error}</div> : null}
  </div>
)

export default function RegistrationForm() {
  const [form, setForm] = useState({ name:'', email:'', password:'', confirmPassword:'' })
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(null)
  const [success, setSuccess] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const errors = {}
    if (!form.name || form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.'
    if (!form.email || !form.email.includes('@')) errors.email = 'Valid email is required.'
    if (!form.password || form.password.length < 6) errors.password = 'Password must be at least 6 characters.'
    if (form.password !== form.confirmPassword) errors.confirmPassword = 'Passwords do not match.'
    return errors
  }

  const [errors, setErrors] = useState({})

  const onSubmit = async (e) => {
    e.preventDefault()
    setServerError(null)
    setSuccess(null)
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    try {
      const res = await registerUser({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      setSuccess('Registration successful! Welcome, ' + res.user.name)
      setForm({ name:'', email:'', password:'', confirmPassword:'' })
    } catch (err) {
      const details = err.details || {}
      const apiErrors = details.errors || {}
      setErrors(apiErrors)
      setServerError(details.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <Input label="Name" name="name" value={form.name} onChange={onChange} placeholder="Your full name" error={errors.name} />
      <Input label="Email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" error={errors.email} />
      <Input label="Password" type="password" name="password" value={form.password} onChange={onChange} placeholder="••••••••" error={errors.password} />
      <Input label="Confirm Password" type="password" name="confirmPassword" value={form.confirmPassword} onChange={onChange} placeholder="••••••••" error={errors.confirmPassword} />

      {serverError ? <div style={{color:'#e74c3c',marginBottom:12}}>{serverError}</div> : null}
      {success ? <div style={{color:'#2ecc71',marginBottom:12}}>{success}</div> : null}

      <button type="submit" disabled={loading} style={{width:'100%',padding:'12px 14px',border:'none',borderRadius:10,background:'#4f46e5',color:'#fff',fontWeight:600,cursor:'pointer'}}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  )
}
