import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { Logo, Input, Alert } from '../components/ui'
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      const { error } = await signUp(formData.email, formData.password, {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
      })
      if (error) throw error
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Registration failed')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left - Form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem', background: '#fff' }}>
        <div style={{ maxWidth: 450, width: '100%', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <Logo size="default" />
          </div>
          
          <h1 style={{ fontSize: '1.75rem', color: '#1e3a8a', marginBottom: '0.5rem' }}>Create Account</h1>
          <p style={{ color: '#64748b', marginBottom: '2rem' }}>Get a free quote for your painting project</p>

          {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input label="First Name" icon={User} placeholder="John" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} required />
              <Input label="Last Name" icon={User} placeholder="Doe" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} required />
            </div>
            <Input label="Email" type="email" icon={Mail} placeholder="john@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <Input label="Phone" type="tel" icon={Phone} placeholder="+234 800 000 0000" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            <Input label="Password" type="password" icon={Lock} placeholder="••••••••" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
            <Input label="Confirm Password" type="password" icon={Lock} placeholder="••••••••" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} required />

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.875rem' }} disabled={loading}>
              {loading ? 'Creating Account...' : <>Create Account <ArrowRight size={18} /></>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b' }}>
            Already have an account? <Link to="/login" style={{ color: '#1e3a8a', fontWeight: 600 }}>Sign In</Link>
          </p>
        </div>
      </div>

      {/* Right - Image/Branding */}
      <div className="hide-mobile" style={{ flex: 1, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ textAlign: 'center', color: '#fff', maxWidth: 400 }}>
          <img src="/logo.jpeg" alt="MD Painting" style={{ height: 120, marginBottom: '2rem' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#fff' }}>Transform Your Space</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
            Professional interior painting and decoration services. Get expert colour consultation and quality craftsmanship.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <div><p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fbbf24' }}>500+</p><p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Projects</p></div>
            <div><p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fbbf24' }}>10+</p><p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Years</p></div>
            <div><p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fbbf24' }}>98%</p><p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Happy Clients</p></div>
          </div>
        </div>
      </div>
    </div>
  )
}
