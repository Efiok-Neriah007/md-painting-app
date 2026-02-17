import { Link } from 'react-router-dom'
import { Logo } from '../components/ui'
import { ArrowLeft, Award, Users, Clock, Shield, CheckCircle, Star } from 'lucide-react'

export default function AboutPage() {
  const values = [
    { icon: Award, title: 'Quality Craftsmanship', desc: 'We use premium paints and materials, delivering flawless finishes that last for years.' },
    { icon: Clock, title: 'Timely Delivery', desc: 'We respect your time and complete projects within agreed timelines.' },
    { icon: Shield, title: 'Guaranteed Satisfaction', desc: 'Your satisfaction is our priority. We stand behind our work with a quality guarantee.' },
    { icon: Users, title: 'Professional Team', desc: 'Our skilled painters are trained, experienced, and committed to excellence.' },
  ]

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
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>About Us</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: 600, margin: '0 auto' }}>
          Transforming spaces with colour, creativity, and craftsmanship since 2014.
        </p>
      </section>

      {/* Story Section */}
      <section style={{ padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="card" style={{ padding: '3rem' }}>
            <h2 style={{ color: '#1e3a8a', marginBottom: '1.5rem', textAlign: 'center' }}>Our Story</h2>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              MD Painting & Interior Decorations was founded with a simple mission: to help people transform their living and working spaces into beautiful, inspiring environments. What started as a small painting service has grown into a comprehensive interior decoration company trusted by hundreds of clients across Nigeria.
            </p>
            <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              With over 10 years of experience, we have completed more than 500 projects ranging from simple residential repaints to complete commercial makeovers. Our team of skilled professionals brings creativity, precision, and dedication to every project, no matter the size.
            </p>
            <p style={{ color: '#64748b', lineHeight: 1.8 }}>
              We believe that every space has the potential to be extraordinary. Through expert colour consultation, quality materials, and meticulous attention to detail, we help our clients bring their vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#1e3a8a', padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {[
            { num: '500+', label: 'Projects Completed' },
            { num: '10+', label: 'Years Experience' },
            { num: '98%', label: 'Client Satisfaction' },
            { num: '50+', label: 'Expert Team Members' },
          ].map((stat, i) => (
            <div key={i}>
              <p style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fbbf24' }}>{stat.num}</p>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ color: '#1e3a8a', textAlign: 'center', marginBottom: '3rem' }}>Why Choose Us</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {values.map((item, i) => (
              <div key={i} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ width: 60, height: 60, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <item.icon size={28} color="#fff" />
                </div>
                <h3 style={{ color: '#1e3a8a', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ color: '#1e3a8a', marginBottom: '1rem' }}>Ready to Transform Your Space?</h2>
        <p style={{ color: '#64748b', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
          Get in touch today for a free consultation and quote.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="btn btn-primary">Get Free Quote</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1e3a8a', color: '#fff', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.7)' }}>© 2026 MD Painting & Interior Decorations. All rights reserved.</p>
      </footer>
    </div>
  )
}
