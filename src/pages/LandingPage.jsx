import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/ui'
import { Menu, X, Phone, Mail, MapPin, Star, CheckCircle, ArrowRight, Palette, Home, Building2, Brush, PaintBucket, Sparkles, Clock, Shield, Award, MessageCircle } from 'lucide-react'

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { icon: Home, title: 'Residential Painting', desc: 'Transform your home with beautiful interior and exterior painting', price: 'From ₦150,000' },
    { icon: Building2, title: 'Commercial Painting', desc: 'Professional painting solutions for offices and businesses', price: 'From ₦300,000' },
    { icon: Palette, title: 'Colour Consultation', desc: 'Expert advice on colour schemes and combinations', price: '₦25,000' },
    { icon: Brush, title: 'Decorative Finishes', desc: 'Textured walls, faux finishes, and artistic touches', price: 'From ₦200,000' },
    { icon: PaintBucket, title: 'Wall Treatments', desc: 'Wallpaper installation, murals, and accent walls', price: 'From ₦100,000' },
    { icon: Sparkles, title: 'POP & Ceiling Design', desc: 'Custom POP designs and ceiling decorations', price: 'From ₦250,000' },
  ]

  const features = [
    { icon: Clock, title: 'On-Time Delivery', desc: 'We complete projects within agreed timelines' },
    { icon: Shield, title: 'Quality Guaranteed', desc: 'Premium paints and materials with warranty' },
    { icon: Award, title: '10+ Years Experience', desc: 'Trusted by hundreds of satisfied clients' },
    { icon: CheckCircle, title: 'Free Consultation', desc: 'Get expert advice before you commit' },
  ]

  const testimonials = [
    { name: 'Mrs. Adebayo', text: 'MD Painting transformed our living room! The attention to detail was amazing.', rating: 5 },
    { name: 'Chief Okonkwo', text: 'Professional team, excellent work on our office building. Highly recommended!', rating: 5 },
    { name: 'Dr. Ibrahim', text: 'The colour consultation helped us choose the perfect palette for our home.', rating: 5 },
  ]

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.98)' : 'transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.1)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo size="default" />
          
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <a href="#services" style={{ color: scrolled ? '#1e3a8a' : '#1e3a8a', fontWeight: 500 }}>Services</a>
            <a href="#gallery" style={{ color: scrolled ? '#1e3a8a' : '#1e3a8a', fontWeight: 500 }}>Gallery</a>
            <a href="#contact" style={{ color: scrolled ? '#1e3a8a' : '#1e3a8a', fontWeight: 500 }}>Contact</a>
            <Link to="/login" style={{ color: scrolled ? '#1e3a8a' : '#1e3a8a', fontWeight: 500 }}>Login</Link>
            <Link to="/admin/login" style={{ color: scrolled ? '#dc2626' : '#dc2626', fontWeight: 500, fontSize: '0.9rem' }}>Admin</Link>
            <Link to="/register" className="btn btn-primary">Get Quote</Link>
          </div>

          <button className="hide-desktop" onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            {menuOpen ? <X size={28} color="#1e3a8a" /> : <Menu size={28} color="#1e3a8a" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="hide-desktop" style={{ background: '#fff', padding: '1rem', borderTop: '1px solid #e2e8f0' }}>
            <a href="#services" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '0.75rem', color: '#1e3a8a' }}>Services</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '0.75rem', color: '#1e3a8a' }}>Gallery</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '0.75rem', color: '#1e3a8a' }}>Contact</a>
            <Link to="/login" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '0.75rem', color: '#1e3a8a' }}>Login</Link>
            <Link to="/admin/login" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '0.75rem', color: '#dc2626', fontWeight: 500 }}>Admin Portal</Link>
            <Link to="/register" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', justifyContent: 'center' }}>Get Quote</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #1e3a8a 100%)',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.5
        }} />
        
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 700 }}>
            <div style={{ display: 'inline-block', background: 'rgba(220,38,38,0.9)', color: '#fff', padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              ✨ Transform Your Space Today
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#fff', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Professional <span style={{ color: '#fbbf24' }}>Interior Painting</span> & Decorations
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', maxWidth: 550 }}>
              Bring your vision to life with expert painting services, stunning colour combinations, and quality craftsmanship that transforms any space.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn" style={{ background: '#dc2626', color: '#fff', padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Get Free Quote <ArrowRight size={20} />
              </Link>
              <a href="#services" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.15)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)' }}>
                View Services
              </a>
            </div>

            <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }}>
              {[{ num: '500+', label: 'Projects Done' }, { num: '98%', label: 'Happy Clients' }, { num: '10+', label: 'Years Experience' }].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '2rem', fontWeight: 700, color: '#fbbf24' }}>{stat.num}</p>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: '5rem 1.5rem', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#dc2626', fontWeight: 600, marginBottom: '0.5rem' }}>OUR SERVICES</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: '#1e3a8a', marginBottom: '1rem' }}>What We Offer</h2>
            <p style={{ color: '#64748b', maxWidth: 600, margin: '0 auto' }}>From simple touch-ups to complete makeovers, we provide comprehensive painting and decoration services</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {services.map((service, i) => (
              <div key={i} className="card card-hover" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ width: 70, height: 70, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <service.icon size={32} color="#fff" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: '#1e3a8a' }}>{service.title}</h3>
                <p style={{ color: '#64748b', marginBottom: '1rem' }}>{service.desc}</p>
                <p style={{ color: '#dc2626', fontWeight: 700, fontSize: '1.1rem' }}>{service.price}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2.5rem' }}>
              Request a Quote <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '5rem 1.5rem', background: '#1e3a8a' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#fbbf24', fontWeight: 600, marginBottom: '0.5rem' }}>WHY CHOOSE US</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: '#fff', marginBottom: '1rem' }}>The MD Painting Difference</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {features.map((feature, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ width: 60, height: 60, background: 'rgba(251,191,36,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <feature.icon size={28} color="#fbbf24" />
                </div>
                <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{feature.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '5rem 1.5rem', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#dc2626', fontWeight: 600, marginBottom: '0.5rem' }}>TESTIMONIALS</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: '#1e3a8a' }}>What Our Clients Say</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem' }}>
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={20} fill="#fbbf24" color="#fbbf24" />)}
                </div>
                <p style={{ color: '#64748b', marginBottom: '1.5rem', fontStyle: 'italic' }}>"{t.text}"</p>
                <p style={{ fontWeight: 600, color: '#1e3a8a' }}>{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '5rem 1.5rem', background: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#dc2626', fontWeight: 600, marginBottom: '0.5rem' }}>GET IN TOUCH</p>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: '#1e3a8a', marginBottom: '1.5rem' }}>Ready to Transform Your Space?</h2>
              <p style={{ color: '#64748b', marginBottom: '2rem' }}>Contact us today for a free consultation and quote. Let's bring your vision to life!</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a href="https://wa.me/2348033719884" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#1e3a8a' }}>
                  <div style={{ width: 50, height: 50, background: '#dcfce7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageCircle size={24} color="#16a34a" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600 }}>WhatsApp</p>
                    <p style={{ color: '#64748b' }}>+234 803 371 9884</p>
                  </div>
                </a>
                
                <a href="mailto:abumonday009@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#1e3a8a' }}>
                  <div style={{ width: 50, height: 50, background: '#dbeafe', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={24} color="#2563eb" />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600 }}>Email</p>
                    <p style={{ color: '#64748b' }}>abumonday009@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>Request a Free Quote</h3>
              <Link to="/register" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                Get Started <ArrowRight size={20} />
              </Link>
              <p style={{ textAlign: 'center', color: '#64748b', marginTop: '1rem', fontSize: '0.9rem' }}>
                Create an account to submit your project request
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1e3a8a', color: '#fff', padding: '3rem 1.5rem 1.5rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <img src="/logo.jpeg" alt="MD Painting" style={{ height: 60, marginBottom: '1rem' }} />
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
                Professional interior painting and decoration services. Transforming spaces since 2014.
              </p>
            </div>
            
            <div>
              <h4 style={{ marginBottom: '1rem', color: '#fbbf24' }}>Services</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><a href="#services" style={{ color: 'rgba(255,255,255,0.7)' }}>Residential Painting</a></li>
                <li><a href="#services" style={{ color: 'rgba(255,255,255,0.7)' }}>Commercial Painting</a></li>
                <li><a href="#services" style={{ color: 'rgba(255,255,255,0.7)' }}>Decorative Finishes</a></li>
                <li><a href="#services" style={{ color: 'rgba(255,255,255,0.7)' }}>POP & Ceiling</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ marginBottom: '1rem', color: '#fbbf24' }}>Contact</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '0.5rem' }}>
                <Phone size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                +234 803 371 9884
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                <Mail size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                abumonday009@gmail.com
              </p>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', textAlign: 'center', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
              © 2026 MD Painting & Interior Decorations. All rights reserved.
            </p>
            <Link to="/admin/login" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Admin Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
