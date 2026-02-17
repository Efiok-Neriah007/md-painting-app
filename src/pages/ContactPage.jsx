import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo, Alert } from '../components/ui'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, ArrowLeft } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo />
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e3a8a' }}>
            <ArrowLeft size={20} /> Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>Contact Us</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: 600, margin: '0 auto' }}>
          Get in touch for a free consultation and quote. We're here to help transform your space!
        </p>
      </section>

      {/* Contact Content */}
      <section style={{ padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>Get In Touch</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <a href="https://wa.me/2348033719884" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
                  <div style={{ width: 50, height: 50, background: '#dcfce7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageCircle size={24} color="#16a34a" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: '#1e3a8a' }}>WhatsApp</p>
                    <p style={{ color: '#64748b' }}>+234 803 371 9884</p>
                  </div>
                </a>

                <a href="tel:+2348033719884" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
                  <div style={{ width: 50, height: 50, background: '#dbeafe', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={24} color="#2563eb" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: '#1e3a8a' }}>Phone</p>
                    <p style={{ color: '#64748b' }}>+234 803 371 9884</p>
                  </div>
                </a>

                <a href="mailto:abumonday009@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
                  <div style={{ width: 50, height: 50, background: '#fee2e2', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={24} color="#dc2626" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: '#1e3a8a' }}>Email</p>
                    <p style={{ color: '#64748b' }}>abumonday009@gmail.com</p>
                  </div>
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 50, height: 50, background: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={24} color="#d97706" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: '#1e3a8a' }}>Working Hours</p>
                    <p style={{ color: '#64748b' }}>Mon - Sat: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card" style={{ padding: '2rem' }}>
              <h2 style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>Send a Message</h2>
              
              {success && <Alert type="success" onClose={() => setSuccess(false)}>Message sent successfully! We'll get back to you soon.</Alert>}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="input" placeholder="Your name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="input" placeholder="your@email.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="input" placeholder="+234..." value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="input" rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1e3a8a', color: '#fff', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.7)' }}>© 2026 MD Painting & Interior Decorations. All rights reserved.</p>
      </footer>
    </div>
  )
}
