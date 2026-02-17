import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'
import { Logo, Badge, EmptyState, Alert, Modal } from '../components/ui'
import { Home, FileText, MessageSquare, Upload, User, LogOut, Menu, Bell, Plus, Clock, CheckCircle, AlertCircle, ArrowRight, Palette, PaintBucket, Brush, Sparkles, Building2, Calendar, Save, CreditCard, Building, Wallet, Eye, AlertTriangle } from 'lucide-react'

export default function Dashboard() {
  const { user, profile, signOut, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [showNewProjectModal, setShowNewProjectModal] = useState(false)
  const [showProjectDetails, setShowProjectDetails] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(null)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [projects, setProjects] = useState([])
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [projectLoading, setProjectLoading] = useState(false)
  const [uploadLoading, setUploadLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formStep, setFormStep] = useState(1)
  
  const [newProject, setNewProject] = useState({
    service_type: '', property_type: '', room_count: '', notes: '',
    address: '', city: '', state: '', preferred_date: '',
    wall_colour: '', ceiling_colour: '', accent_colour: '', finish_type: ''
  })

  const [uploadFile, setUploadFile] = useState(null)
  const [uploadType, setUploadType] = useState('')
  const [uploadProjectId, setUploadProjectId] = useState(null)

  useEffect(() => { loadProjects(); loadDocuments() }, [user])

  const loadProjects = async () => {
    if (!user || !supabase) { setLoading(false); return }
    try {
      const { data: userData } = await supabase.from('users').select('id').eq('auth_user_id', user.id).single()
      if (userData) {
        const { data } = await supabase.from('applications').select('*').eq('user_id', userData.id).order('created_at', { ascending: false })
        if (data) setProjects(data)
      }
    } catch (err) { console.log('Error:', err) }
    setLoading(false)
  }

  const loadDocuments = async () => {
    if (!user || !supabase) return
    try {
      const { data: userData } = await supabase.from('users').select('id').eq('auth_user_id', user.id).single()
      if (userData) {
        const { data } = await supabase.from('application_documents').select('*').order('created_at', { ascending: false })
        if (data) setDocuments(data)
      }
    } catch (err) { console.log('Error:', err) }
  }

  const handleLogout = async () => { try { await signOut(); window.location.href = '/' } catch { window.location.href = '/' } }

  const resetForm = () => {
    setNewProject({ service_type: '', property_type: '', room_count: '', notes: '', address: '', city: '', state: '', preferred_date: '', wall_colour: '', ceiling_colour: '', accent_colour: '', finish_type: '' })
    setFormStep(1)
  }

  const handleCreateProject = async (e) => {
    e.preventDefault()
    setProjectLoading(true)
    setError('')
    if (!newProject.service_type) { setError('Please select a service'); setProjectLoading(false); return }
    try {
      const { data: userData } = await supabase.from('users').select('id').eq('auth_user_id', user.id).single()
      if (!userData) { setError('User not found'); setProjectLoading(false); return }
      const formData = { 
        service_type: newProject.service_type, 
        property_type: newProject.property_type,
        room_count: newProject.room_count,
        address: newProject.address, 
        city: newProject.city, 
        state: newProject.state,
        colours: {
          wall: newProject.wall_colour,
          ceiling: newProject.ceiling_colour,
          accent: newProject.accent_colour,
          finish: newProject.finish_type
        }
      }
      const { error } = await supabase.from('applications').insert({ 
        user_id: userData.id, 
        destination_country: newProject.property_type,
        travel_date: newProject.preferred_date || null, 
        client_notes: newProject.notes || null,
        status: 'submitted', 
        priority: 'normal', 
        form_data: formData 
      }).select().single()
      if (error) { setError(error.message); setProjectLoading(false); return }
      setSuccess('Project request submitted! We will contact you shortly.')
      setShowNewProjectModal(false)
      resetForm()
      loadProjects()
      setActiveTab('projects')
    } catch { setError('Error occurred') }
    setProjectLoading(false)
  }

  const handleDocumentUpload = async (e) => {
    e.preventDefault()
    if (!uploadFile || !uploadType || !uploadProjectId) { setError('Select file, type and project'); return }
    setUploadLoading(true)
    try {
      const { data: userData } = await supabase.from('users').select('id').eq('auth_user_id', user.id).single()
      if (!userData) { setError('User not found'); setUploadLoading(false); return }
      const fileName = `${userData.id}/${Date.now()}.${uploadFile.name.split('.').pop()}`
      await supabase.storage.from('documents').upload(fileName, uploadFile).catch(() => {})
      const { error } = await supabase.from('application_documents').insert({ application_id: uploadProjectId, document_type: uploadType, file_name: uploadFile.name, file_path: fileName, file_size: uploadFile.size, mime_type: uploadFile.type, uploaded_by: userData.id, status: 'pending_review' })
      if (error) { setError(error.message); setUploadLoading(false); return }
      setSuccess('Photo uploaded!')
      setShowUploadModal(false)
      setUploadFile(null)
      setUploadType('')
      setUploadProjectId(null)
      loadDocuments()
    } catch { setError('Upload failed') }
    setUploadLoading(false)
  }

  const navItems = [
    { id: 'overview', icon: Home, label: 'Overview' },
    { id: 'projects', icon: FileText, label: 'My Projects' },
    { id: 'photos', icon: Upload, label: 'Photos' },
    { id: 'payments', icon: CreditCard, label: 'Payments' },
    { id: 'messages', icon: MessageSquare, label: 'Messages' },
    { id: 'profile', icon: User, label: 'Profile' }
  ]

  const serviceTypes = [
    { id: 'residential', label: 'Residential Painting', icon: Home, desc: 'Home interior/exterior', price: 150000 },
    { id: 'commercial', label: 'Commercial Painting', icon: Building2, desc: 'Office & business', price: 300000 },
    { id: 'decorative', label: 'Decorative Finishes', icon: Brush, desc: 'Textured & artistic', price: 200000 },
    { id: 'wall_treatment', label: 'Wall Treatments', icon: PaintBucket, desc: 'Wallpaper & murals', price: 100000 },
    { id: 'pop_ceiling', label: 'POP & Ceiling Design', icon: Sparkles, desc: 'Custom ceilings', price: 250000 },
    { id: 'consultation', label: 'Colour Consultation', icon: Palette, desc: 'Expert advice', price: 25000 },
  ]

  const colourOptions = [
    { name: 'Classic White', code: '#FFFFFF' },
    { name: 'Cream', code: '#FFFDD0' },
    { name: 'Ivory', code: '#FFFFF0' },
    { name: 'Beige', code: '#F5F5DC' },
    { name: 'Light Gray', code: '#D3D3D3' },
    { name: 'Charcoal', code: '#36454F' },
    { name: 'Navy Blue', code: '#000080' },
    { name: 'Sky Blue', code: '#87CEEB' },
    { name: 'Teal', code: '#008080' },
    { name: 'Forest Green', code: '#228B22' },
    { name: 'Sage', code: '#9DC183' },
    { name: 'Burgundy', code: '#800020' },
    { name: 'Terracotta', code: '#E2725B' },
    { name: 'Mustard', code: '#FFDB58' },
    { name: 'Coral', code: '#FF7F50' },
    { name: 'Lavender', code: '#E6E6FA' },
  ]

  const finishTypes = ['Matte', 'Eggshell', 'Satin', 'Semi-Gloss', 'High Gloss', 'Textured']
  const propertyTypes = ['Apartment', 'Duplex', 'Bungalow', 'Office', 'Shop/Store', 'Hotel', 'Restaurant', 'Other']
  const documentTypes = ['Room Photo', 'Inspiration Image', 'Floor Plan', 'Previous Paint Photo', 'Other']

  const getServiceType = (project) => { try { const d = typeof project.form_data === 'string' ? JSON.parse(project.form_data) : project.form_data; return d?.service_type } catch { return null } }
  const getServiceInfo = (project) => serviceTypes.find(s => s.id === getServiceType(project)) || { label: 'Project', icon: FileText, price: 0 }
  const getStatusBadge = (status) => { const m = { submitted: 'blue', documents_review: 'warning', processing: 'blue', approved: 'success', rejected: 'error', completed: 'success' }; return <Badge variant={m[status] || 'gray'}>{status?.replace(/_/g, ' ') || 'Pending'}</Badge> }
  const formatCurrency = (n) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(n)
  const getProjectDocs = (id) => documents.filter(d => d.application_id === id)

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FileText, color: '#1e3a8a' },
    { label: 'In Progress', value: projects.filter(a => ['submitted','documents_review','processing'].includes(a.status)).length, icon: Clock, color: '#f59e0b' },
    { label: 'Completed', value: projects.filter(a => ['approved','completed'].includes(a.status)).length, icon: CheckCircle, color: '#10b981' }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header"><Logo size="small" /></div>
        <nav className="sidebar-nav">
          {navItems.map(item => <button key={item.id} className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`} onClick={() => { setActiveTab(item.id); setSidebarOpen(false) }}><item.icon size={20} />{item.label}</button>)}
          {isAdmin && <Link to="/admin" className="sidebar-link" style={{ marginTop: '1rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}><AlertCircle size={20} />Admin</Link>}
        </nav>
        <div className="sidebar-footer"><button onClick={handleLogout} className="sidebar-link" style={{ color: '#ef4444' }}><LogOut size={20} />Log Out</button></div>
      </aside>
      {sidebarOpen && <div className="sidebar-overlay hide-desktop" onClick={() => setSidebarOpen(false)} />}

      <div className="main-content">
        <header className="top-header">
          <button className="hide-desktop" onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none' }}><Menu size={24} /></button>
          <h1 className="hide-mobile" style={{ fontSize: '1.25rem', color: '#1e3a8a' }}>{navItems.find(n => n.id === activeTab)?.label}</h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button style={{ background: '#f1f5f9', border: 'none', borderRadius: '12px', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bell size={20} color="#64748b" /></button>
            <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 600 }}>{user?.email?.[0]?.toUpperCase()}</div>
          </div>
        </header>

        <main className="page-container">
          {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
          {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

          {activeTab === 'overview' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: '#1e3a8a' }}>Welcome{profile?.first_name ? `, ${profile.first_name}` : ''}! 👋</h1>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {stats.map((s, i) => <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}><div style={{ width: 50, height: 50, background: `${s.color}20`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><s.icon size={24} color={s.color} /></div><div><p style={{ color: '#64748b', fontSize: '0.85rem' }}>{s.label}</p><p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1e3a8a' }}>{s.value}</p></div></div>)}
              </div>
              <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', color: '#1e3a8a' }}>Start New Project</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
                  {serviceTypes.map(s => <button key={s.id} className="card card-hover" style={{ padding: '1rem', border: 'none', cursor: 'pointer', textAlign: 'center' }} onClick={() => { setNewProject({...newProject, service_type: s.id}); setShowNewProjectModal(true) }}><s.icon size={28} color="#1e3a8a" style={{ marginBottom: '0.5rem' }} /><p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1e3a8a' }}>{s.label}</p><p style={{ color: '#dc2626', fontWeight: 600, fontSize: '0.85rem' }}>From {formatCurrency(s.price)}</p></button>)}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="animate-fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 style={{ fontSize: '1.5rem', color: '#1e3a8a' }}>My Projects</h1>
                <button className="btn btn-primary" onClick={() => setShowNewProjectModal(true)}><Plus size={18} /> New Project</button>
              </div>
              {projects.length === 0 ? <div className="card" style={{ padding: '3rem' }}><EmptyState icon={FileText} title="No projects yet" action={<button className="btn btn-primary" onClick={() => setShowNewProjectModal(true)}><Plus size={18} /> Create Project</button>} /></div> : (
                <div className="card">{projects.map((project, i) => { const info = getServiceInfo(project); return (
                  <div key={project.id} style={{ padding: '1rem', borderBottom: i < projects.length-1 ? '1px solid #f1f5f9' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <info.icon size={24} color="#1e3a8a" />
                      <div><p style={{ fontWeight: 600, color: '#1e3a8a' }}>{info.label}</p><p style={{ fontSize: '0.8rem', color: '#64748b' }}>{new Date(project.created_at).toLocaleDateString()}</p></div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      {getStatusBadge(project.status)}
                      <button className="btn btn-ghost btn-sm" onClick={() => setShowProjectDetails(project)}><Eye size={16} /> View</button>
                      <button className="btn btn-secondary btn-sm" onClick={() => { setUploadProjectId(project.id); setShowUploadModal(true) }}><Upload size={16} /> Photo</button>
                      <button className="btn btn-primary btn-sm" onClick={() => setShowPaymentModal(project)}><CreditCard size={16} /> Pay</button>
                    </div>
                  </div>
                )})}</div>
              )}
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="animate-fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}><h1 style={{ fontSize: '1.5rem', color: '#1e3a8a' }}>Photos & Documents</h1><button className="btn btn-primary" onClick={() => setShowUploadModal(true)}><Upload size={18} /> Upload</button></div>
              {documents.length === 0 ? <div className="card" style={{ padding: '3rem' }}><EmptyState icon={Upload} title="No photos uploaded" action={<button className="btn btn-primary" onClick={() => setShowUploadModal(true)}><Upload size={18} /> Upload Photo</button>} /></div> : (
                <div className="card">{documents.map((d, i) => <div key={d.id} style={{ padding: '1rem', borderBottom: i < documents.length-1 ? '1px solid #f1f5f9' : 'none', display: 'flex', justifyContent: 'space-between' }}><div><p style={{ fontWeight: 600, color: '#1e3a8a' }}>{d.document_type}</p><p style={{ fontSize: '0.8rem', color: '#64748b' }}>{d.file_name}</p></div><Badge variant={d.status === 'approved' ? 'success' : 'warning'}>{d.status}</Badge></div>)}</div>
              )}
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#1e3a8a' }}>Payments</h1>
              {projects.length === 0 ? <div className="card" style={{ padding: '3rem' }}><EmptyState icon={CreditCard} title="No payments due" /></div> : (
                <div className="card">{projects.map((project, i) => { const info = getServiceInfo(project); return <div key={project.id} style={{ padding: '1rem', borderBottom: i < projects.length-1 ? '1px solid #f1f5f9' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><p style={{ fontWeight: 600, color: '#1e3a8a' }}>{info.label}</p><p style={{ fontSize: '0.8rem', color: '#64748b' }}>Ref: {project.id.slice(0,8)}</p></div><div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><p style={{ fontWeight: 700, color: '#dc2626' }}>From {formatCurrency(info.price)}</p><button className="btn btn-primary btn-sm" onClick={() => setShowPaymentModal(project)}>Pay Now</button></div></div>})}</div>
              )}
            </div>
          )}

          {activeTab === 'messages' && <div className="animate-fade-in"><h1 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#1e3a8a' }}>Messages</h1><div className="card" style={{ padding: '3rem' }}><EmptyState icon={MessageSquare} title="No messages" description="We'll contact you here about your projects" /></div></div>}

          {activeTab === 'profile' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#1e3a8a' }}>Profile</h1>
              <div className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ width: 70, height: 70, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.5rem', fontWeight: 700 }}>{user?.email?.[0]?.toUpperCase()}</div>
                  <div><h2 style={{ color: '#1e3a8a' }}>{profile?.first_name} {profile?.last_name}</h2><p style={{ color: '#64748b' }}>{user?.email}</p></div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* NEW PROJECT MODAL */}
      <Modal isOpen={showNewProjectModal} onClose={() => { setShowNewProjectModal(false); resetForm() }} title={`New Project - Step ${formStep}/3`}>
        <div style={{ background: '#fef3c7', borderRadius: '8px', padding: '1rem', marginBottom: '1rem', display: 'flex', gap: '10px' }}>
          <AlertTriangle size={20} color="#b45309" />
          <p style={{ fontSize: '0.85rem', color: '#92400e' }}>Please provide accurate details for an accurate quote.</p>
        </div>

        {formStep === 1 && <>
          <div className="form-group"><label className="form-label">Service Type *</label><select className="input" value={newProject.service_type} onChange={e => setNewProject({...newProject, service_type: e.target.value})}><option value="">Select</option>{serviceTypes.map(s => <option key={s.id} value={s.id}>{s.label} - From {formatCurrency(s.price)}</option>)}</select></div>
          <div className="form-group"><label className="form-label">Property Type</label><select className="input" value={newProject.property_type} onChange={e => setNewProject({...newProject, property_type: e.target.value})}><option value="">Select</option>{propertyTypes.map(p => <option key={p} value={p}>{p}</option>)}</select></div>
          <div className="form-group"><label className="form-label">Number of Rooms</label><input type="number" className="input" placeholder="e.g., 3" value={newProject.room_count} onChange={e => setNewProject({...newProject, room_count: e.target.value})} /></div>
          <div className="form-group"><label className="form-label">Preferred Start Date</label><input type="date" className="input" value={newProject.preferred_date} onChange={e => setNewProject({...newProject, preferred_date: e.target.value})} /></div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}><button className="btn btn-secondary" onClick={() => setShowNewProjectModal(false)}>Cancel</button><button className="btn btn-primary" onClick={() => setFormStep(2)} disabled={!newProject.service_type}>Next: Location <ArrowRight size={16} /></button></div>
        </>}

        {formStep === 2 && <>
          <h3 style={{ marginBottom: '1rem', color: '#1e3a8a' }}>Project Location</h3>
          <div className="form-group"><label className="form-label">Address *</label><input className="input" placeholder="123 Main Street" value={newProject.address} onChange={e => setNewProject({...newProject, address: e.target.value})} /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group"><label className="form-label">City</label><input className="input" placeholder="Lagos" value={newProject.city} onChange={e => setNewProject({...newProject, city: e.target.value})} /></div>
            <div className="form-group"><label className="form-label">State</label><input className="input" placeholder="Lagos" value={newProject.state} onChange={e => setNewProject({...newProject, state: e.target.value})} /></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}><button className="btn btn-secondary" onClick={() => setFormStep(1)}>Back</button><button className="btn btn-primary" onClick={() => setFormStep(3)}>Next: Colours <ArrowRight size={16} /></button></div>
        </>}

        {formStep === 3 && <>
          <h3 style={{ marginBottom: '1rem', color: '#1e3a8a' }}>Colour Preferences</h3>
          <div className="form-group">
            <label className="form-label">Wall Colour</label>
            <select className="input" value={newProject.wall_colour} onChange={e => setNewProject({...newProject, wall_colour: e.target.value})}>
              <option value="">Select colour</option>
              {colourOptions.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
            {newProject.wall_colour && <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', alignItems: 'center' }}><div style={{ width: 30, height: 30, background: colourOptions.find(c => c.name === newProject.wall_colour)?.code, borderRadius: '6px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem', color: '#64748b' }}>{newProject.wall_colour}</span></div>}
          </div>
          <div className="form-group">
            <label className="form-label">Ceiling Colour</label>
            <select className="input" value={newProject.ceiling_colour} onChange={e => setNewProject({...newProject, ceiling_colour: e.target.value})}>
              <option value="">Select colour</option>
              {colourOptions.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Accent Colour (Optional)</label>
            <select className="input" value={newProject.accent_colour} onChange={e => setNewProject({...newProject, accent_colour: e.target.value})}>
              <option value="">Select colour</option>
              {colourOptions.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Paint Finish</label>
            <select className="input" value={newProject.finish_type} onChange={e => setNewProject({...newProject, finish_type: e.target.value})}>
              <option value="">Select finish</option>
              {finishTypes.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Additional Notes</label><textarea className="input" rows={3} placeholder="Any special requests..." value={newProject.notes} onChange={e => setNewProject({...newProject, notes: e.target.value})} /></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}><button className="btn btn-secondary" onClick={() => setFormStep(2)}>Back</button><button className="btn btn-primary" onClick={handleCreateProject} disabled={projectLoading}>{projectLoading ? 'Submitting...' : <><Save size={16} /> Submit Request</>}</button></div>
        </>}
      </Modal>

      {/* PROJECT DETAILS MODAL */}
      <Modal isOpen={!!showProjectDetails} onClose={() => setShowProjectDetails(null)} title="Project Details">
        {showProjectDetails && (() => {
          const project = showProjectDetails, info = getServiceInfo(project)
          const fd = typeof project.form_data === 'string' ? JSON.parse(project.form_data || '{}') : (project.form_data || {})
          const docs = getProjectDocs(project.id)
          return <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}><h3 style={{ color: '#1e3a8a' }}>{info.label}</h3>{getStatusBadge(project.status)}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
              <div><span style={{ color: '#64748b' }}>Property:</span> {fd.property_type || 'N/A'}</div>
              <div><span style={{ color: '#64748b' }}>Rooms:</span> {fd.room_count || 'N/A'}</div>
              <div><span style={{ color: '#64748b' }}>Date:</span> {project.travel_date || 'Flexible'}</div>
              <div><span style={{ color: '#64748b' }}>Price:</span> From {formatCurrency(info.price)}</div>
            </div>
            {fd.address && <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><span style={{ color: '#64748b' }}>Address:</span> {fd.address}, {fd.city}, {fd.state}</p>}
            {fd.colours && (
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginBottom: '1rem' }}>
                <h4 style={{ marginBottom: '0.5rem', color: '#1e3a8a' }}>Colour Choices</h4>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {fd.colours.wall && <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 24, height: 24, background: colourOptions.find(c => c.name === fd.colours.wall)?.code || '#ccc', borderRadius: '4px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem' }}>Wall: {fd.colours.wall}</span></div>}
                  {fd.colours.ceiling && <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 24, height: 24, background: colourOptions.find(c => c.name === fd.colours.ceiling)?.code || '#ccc', borderRadius: '4px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem' }}>Ceiling: {fd.colours.ceiling}</span></div>}
                  {fd.colours.accent && <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 24, height: 24, background: colourOptions.find(c => c.name === fd.colours.accent)?.code || '#ccc', borderRadius: '4px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem' }}>Accent: {fd.colours.accent}</span></div>}
                </div>
                {fd.colours.finish && <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}><span style={{ color: '#64748b' }}>Finish:</span> {fd.colours.finish}</p>}
              </div>
            )}
            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
              <h4 style={{ marginBottom: '0.5rem', color: '#1e3a8a' }}>Photos ({docs.length})</h4>
              {docs.length === 0 ? <p style={{ color: '#64748b', fontSize: '0.85rem' }}>No photos uploaded</p> : docs.map(d => <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: '#f8fafc', borderRadius: '6px', marginBottom: '0.25rem', fontSize: '0.85rem' }}><span>{d.document_type}</span><Badge variant={d.status === 'approved' ? 'success' : 'warning'}>{d.status}</Badge></div>)}
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setUploadProjectId(project.id); setShowUploadModal(true); setShowProjectDetails(null) }}><Upload size={16} /> Upload Photo</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { setShowPaymentModal(project); setShowProjectDetails(null) }}><CreditCard size={16} /> Make Payment</button>
            </div>
          </div>
        })()}
      </Modal>

      {/* UPLOAD MODAL */}
      <Modal isOpen={showUploadModal} onClose={() => { setShowUploadModal(false); setUploadFile(null); setUploadType('') }} title="Upload Photo">
        <form onSubmit={handleDocumentUpload}>
          {!uploadProjectId && projects.length > 0 && <div className="form-group"><label className="form-label">Project *</label><select className="input" value={uploadProjectId || ''} onChange={e => setUploadProjectId(e.target.value)}><option value="">Select</option>{projects.map(p => <option key={p.id} value={p.id}>{getServiceInfo(p).label}</option>)}</select></div>}
          <div className="form-group"><label className="form-label">Photo Type *</label><select className="input" value={uploadType} onChange={e => setUploadType(e.target.value)}><option value="">Select</option>{documentTypes.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
          <div className="form-group"><label className="form-label">File *</label><div className="upload-zone" onClick={() => document.getElementById('file-input').click()} style={{ cursor: 'pointer', padding: '2rem', textAlign: 'center' }}><Upload size={32} color="#64748b" /><p style={{ marginTop: '0.5rem' }}>{uploadFile ? uploadFile.name : 'Click to select'}</p></div><input id="file-input" type="file" style={{ display: 'none' }} accept=".jpg,.jpeg,.png,.pdf" onChange={e => setUploadFile(e.target.files[0])} /></div>
          <div style={{ display: 'flex', gap: '1rem' }}><button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowUploadModal(false)}>Cancel</button><button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={uploadLoading || !uploadFile || !uploadType}>{uploadLoading ? 'Uploading...' : 'Upload'}</button></div>
        </form>
      </Modal>

      {/* PAYMENT MODAL */}
      <Modal isOpen={!!showPaymentModal} onClose={() => setShowPaymentModal(null)} title="Make Payment">
        {showPaymentModal && (() => {
          const project = showPaymentModal, info = getServiceInfo(project)
          return <div>
            <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', marginBottom: '1.5rem' }}>
              <p style={{ color: '#64748b' }}>{info.label}</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#dc2626' }}>From {formatCurrency(info.price)}</p>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Final quote after inspection</p>
            </div>
            <h4 style={{ marginBottom: '1rem', color: '#1e3a8a' }}>Payment Methods</h4>
            <button className="card card-hover" style={{ width: '100%', padding: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem', border: 'none', cursor: 'pointer' }}><div style={{ width: 44, height: 44, background: '#dbeafe', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CreditCard size={22} color="#2563eb" /></div><div style={{ textAlign: 'left' }}><p style={{ fontWeight: 600 }}>Pay with Card</p><p style={{ fontSize: '0.8rem', color: '#64748b' }}>Project, Mastercard, Verve</p></div></button>
            <button className="card card-hover" style={{ width: '100%', padding: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem', border: 'none', cursor: 'pointer' }}><div style={{ width: 44, height: 44, background: '#dcfce7', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Building size={22} color="#16a34a" /></div><div style={{ textAlign: 'left' }}><p style={{ fontWeight: 600 }}>Bank Transfer</p><p style={{ fontSize: '0.8rem', color: '#64748b' }}>Direct bank payment</p></div></button>
            <button className="card card-hover" style={{ width: '100%', padding: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: 'none', cursor: 'pointer' }}><div style={{ width: 44, height: 44, background: '#fef3c7', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Wallet size={22} color="#d97706" /></div><div style={{ textAlign: 'left' }}><p style={{ fontWeight: 600 }}>Crypto Wallet</p><p style={{ fontSize: '0.8rem', color: '#64748b' }}>BTC, USDT, ETH</p></div></button>
            <div style={{ background: '#f0f9ff', borderRadius: '8px', padding: '1rem', fontSize: '0.85rem' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Bank Transfer Details:</p>
              <p>Contact us for bank details</p>
              <p style={{ marginTop: '0.5rem' }}><strong>WhatsApp:</strong> +234 803 371 9884</p>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '1rem', textAlign: 'center' }}>A 50% deposit is required to begin work</p>
          </div>
        })()}
      </Modal>
    </div>
  )
}
