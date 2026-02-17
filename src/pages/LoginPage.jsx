import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { Logo, Input, Alert } from '../components/ui'
import { Mail, Lock, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      const { error } = await signIn(formData.email, formData.password)
      if (error) throw error
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left - Image/Branding */}
      <div className="hide-mobile" style={{ flex: 1, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ textAlign: 'center', color: '#fff', maxWidth: 400 }}>
          <img src="/logo.jpeg" alt="MD Painting" style={{ height: 120, marginBottom: '2rem' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#fff' }}>Welcome Back!</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
            Sign in to manage your painting projects, track progress, and communicate with our team.
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem', background: '#fff' }}>
        <div style={{ maxWidth: 400, width: '100%', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem' }}>
            <Logo size="default" />
          </div>
          
          <h1 style={{ fontSize: '1.75rem', color: '#1e3a8a', marginBottom: '0.5rem' }}>Sign In</h1>
          <p style={{ color: '#64748b', marginBottom: '2rem' }}>Access your project dashboard</p>

          {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <Input label="Email" type="email" icon={Mail} placeholder="your@email.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <Input label="Password" type="password" icon={Lock} placeholder="••••••••" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.875rem' }} disabled={loading}>
              {loading ? 'Signing in...' : <>Sign In <ArrowRight size={18} /></>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b' }}>
            Don't have an account? <Link to="/register" style={{ color: '#1e3a8a', fontWeight: 600 }}>Create Account</Link>
          </p>

          <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Need help? Contact us:</p>
            <p style={{ fontSize: '0.9rem', color: '#1e3a8a', fontWeight: 500 }}>+234 803 371 9884</p>
          </div>
        </div>
      </div>
    </div>
  )
}
