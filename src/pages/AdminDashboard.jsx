import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'
import { Logo, Badge, EmptyState, Alert, Modal } from '../components/ui'
import { Home, FileText, Users, MessageSquare, CreditCard, Settings, LogOut, Menu, Bell, Search, Eye, Check, X, Send, RefreshCw, Clock, CheckCircle, AlertCircle, Palette, PaintBucket, Brush, Sparkles, Building2 } from 'lucide-react'

export default function AdminDashboard() {
  const { user, signOut, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])
  const [clients, setClients] = useState([])
  const [documents, setDocuments] = useState([])
  const [messages, setMessages] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedClient, setSelectedClient] = useState(null)
  const [showMessageModal, setShowMessageModal] = useState(false)
  const [messageText, setMessageText] = useState('')
  const [messageRecipient, setMessageRecipient] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => { loadAllData() }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      const { data: apps } = await supabase.from('applications').select('*').order('created_at', { ascending: false })
      const { data: users } = await supabase.from('users').select('*').order('created_at', { ascending: false })
      const { data: docs } = await supabase.from('application_documents').select('*').order('created_at', { ascending: false })
      const { data: msgs } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
      if (apps) setProjects(apps)
      if (users) setClients(users)
      if (docs) setDocuments(docs)
      if (msgs) setMessages(msgs)
    } catch (err) { console.log('Error:', err) }
    setLoading(false)
  }

  const handleLogout = async () => { await signOut(); window.location.href = '/' }

  const updateProjectStatus = async (projectId, newStatus) => {
    try {
      const { error } = await supabase.from('applications').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', projectId)
      if (error) throw error
      setSuccess(`Project status updated to ${newStatus}`)
      loadAllData()
      setSelectedProject(null)
    } catch { setError('Failed to update status') }
  }

  const updateDocumentStatus = async (docId, newStatus) => {
    try {
      const { error } = await supabase.from('application_documents').update({ status: newStatus }).eq('id', docId)
      if (error) throw error
      setSuccess(`Photo ${newStatus}`)
      loadAllData()
    } catch { setError('Failed to update') }
  }

  const sendMessage = async () => {
    if (!messageText.trim() || !messageRecipient) return
    try {
      const { error } = await supabase.from('messages').insert({ sender_id: user.id, recipient_id: messageRecipient.id, subject: 'Message from MD Painting', content: messageText, is_from_admin: true, is_read: false })
      if (error) throw error
      setSuccess('Message sent!')
      setShowMessageModal(false)
      setMessageText('')
      setMessageRecipient(null)
      loadAllData()
    } catch { setError('Failed to send') }
  }

  const getClientById = (userId) => clients.find(c => c.id === userId)
  const getProjectDocs = (projectId) => documents.filter(d => d.application_id === projectId)
  const getClientProjects = (clientId) => projects.filter(p => p.user_id === clientId)

  const serviceTypes = [
    { id: 'residential', label: 'Residential Painting', icon: Home, price: 150000 },
    { id: 'commercial', label: 'Commercial Painting', icon: Building2, price: 300000 },
    { id: 'decorative', label: 'Decorative Finishes', icon: Brush, price: 200000 },
    { id: 'wall_treatment', label: 'Wall Treatments', icon: PaintBucket, price: 100000 },
    { id: 'pop_ceiling', label: 'POP & Ceiling Design', icon: Sparkles, price: 250000 },
    { id: 'consultation', label: 'Colour Consultation', icon: Palette, price: 25000 },
  ]

  const colourOptions = [
    { name: 'Classic White', code: '#FFFFFF' }, { name: 'Cream', code: '#FFFDD0' },
    { name: 'Ivory', code: '#FFFFF0' }, { name: 'Beige', code: '#F5F5DC' },
    { name: 'Light Gray', code: '#D3D3D3' }, { name: 'Charcoal', code: '#36454F' },
    { name: 'Navy Blue', code: '#000080' }, { name: 'Sky Blue', code: '#87CEEB' },
    { name: 'Teal', code: '#008080' }, { name: 'Forest Green', code: '#228B22' },
    { name: 'Sage', code: '#9DC183' }, { name: 'Burgundy', code: '#800020' },
    { name: 'Terracotta', code: '#E2725B' }, { name: 'Mustard', code: '#FFDB58' },
    { name: 'Coral', code: '#FF7F50' }, { name: 'Lavender', code: '#E6E6FA' },
  ]

  const getServiceType = (project) => { try { const d = typeof project.form_data === 'string' ? JSON.parse(project.form_data) : project.form_data; return d?.service_type } catch { return null } }
  const getServiceInfo = (project) => serviceTypes.find(s => s.id === getServiceType(project)) || { label: 'Project', icon: FileText, price: 0 }
  const formatCurrency = (n) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(n)

  const getStatusBadge = (status) => {
    const colors = { submitted: 'blue', documents_review: 'warning', processing: 'blue', approved: 'success', rejected: 'error', completed: 'success', pending_review: 'warning' }
    return <Badge variant={colors[status] || 'gray'}>{status?.replace(/_/g, ' ') || 'Pending'}</Badge>
  }

  const filteredProjects = projects.filter(project => {
    const client = getClientById(project.user_id)
    const matchesSearch = searchTerm === '' || client?.email?.toLowerCase().includes(searchTerm.toLowerCase()) || client?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) || client?.last_name?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FileText, color: '#1e3a8a' },
    { label: 'Pending', value: projects.filter(p => p.status === 'submitted').length, icon: Clock, color: '#f59e0b' },
    { label: 'Completed', value: projects.filter(p => p.status === 'completed').length, icon: CheckCircle, color: '#10b981' },
    { label: 'Clients', value: clients.length, icon: Users, color: '#8b5cf6' }
  ]

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'projects', icon: FileText, label: 'Projects' },
    { id: 'clients', icon: Users, label: 'Clients' },
    { id: 'photos', icon: Palette, label: 'Photos' },
    { id: 'messages', icon: MessageSquare, label: 'Messages' },
    { id: 'payments', icon: CreditCard, label: 'Payments' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ]

  if (!isAdmin) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
        <div className="card" style={{ padding: '3rem', textAlign: 'center', maxWidth: 400 }}>
          <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
          <h2 style={{ marginBottom: '1rem', color: '#1e3a8a' }}>Access Denied</h2>
          <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>You don't have admin privileges.</p>
          <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#1e3a8a' }}>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} style={{ background: '#0f172a', borderRight: '1px solid #334155' }}>
        <div className="sidebar-header" style={{ borderBottom: '1px solid #334155' }}>
          <Logo size="small" />
          <span style={{ color: '#dc2626', fontSize: '0.75rem', marginLeft: '0.5rem', fontWeight: 600 }}>ADMIN</span>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button key={item.id} className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`} onClick={() => { setActiveTab(item.id); setSidebarOpen(false) }} style={{ color: activeTab === item.id ? '#dc2626' : '#94a3b8' }}>
              <item.icon size={20} />{item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer" style={{ borderTop: '1px solid #334155' }}>
          <Link to="/dashboard" className="sidebar-link" style={{ color: '#94a3b8' }}><Eye size={20} />Client Portal</Link>
          <button onClick={handleLogout} className="sidebar-link" style={{ color: '#ef4444' }}><LogOut size={20} />Log Out</button>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="main-content" style={{ background: '#1e3a8a' }}>
        <header className="top-header" style={{ background: '#0f172a', borderBottom: '1px solid #334155' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="hide-desktop" onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none' }}><Menu size={24} color="#fff" /></button>
            <h1 className="hide-mobile" style={{ fontSize: '1.25rem', color: '#fff' }}>{navItems.find(n => n.id === activeTab)?.label}</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative' }} className="hide-mobile">
              <Search size={18} color="#64748b" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
              <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ background: '#334155', border: 'none', borderRadius: '8px', padding: '0.5rem 1rem 0.5rem 2.5rem', color: '#fff', width: 250 }} />
            </div>
            <button onClick={loadAllData} style={{ background: '#334155', border: 'none', borderRadius: '8px', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><RefreshCw size={18} color="#94a3b8" /></button>
            <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #dc2626, #b91c1c)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>A</div>
          </div>
        </header>

        <main className="page-container" style={{ background: '#1e3a8a' }}>
          {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
          {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.75rem', color: '#fff', marginBottom: '2rem' }}>Welcome, Admin! 🎨</h1>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {stats.map((s, i) => (
                  <div key={i} className="card" style={{ padding: '1.5rem', background: '#0f172a', border: '1px solid #334155' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: 50, height: 50, background: `${s.color}20`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><s.icon size={24} color={s.color} /></div>
                      <div><p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{s.label}</p><p style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff' }}>{s.value}</p></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="card" style={{ background: '#0f172a', border: '1px solid #334155' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between' }}>
                  <h2 style={{ color: '#fff' }}>Recent Projects</h2>
                  <button className="btn btn-ghost btn-sm" style={{ color: '#dc2626' }} onClick={() => setActiveTab('projects')}>View All</button>
                </div>
                {loading ? <div style={{ padding: '2rem', textAlign: 'center' }}><div className="spinner" /></div> : (
                  <div>{projects.slice(0, 5).map((project, i) => {
                    const client = getClientById(project.user_id)
                    const info = getServiceInfo(project)
                    return (
                      <div key={project.id} style={{ padding: '1rem', borderBottom: i < 4 ? '1px solid #334155' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div>
                          <p style={{ color: '#fff', fontWeight: 600 }}>{client?.first_name} {client?.last_name}</p>
                          <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{info.label}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {getStatusBadge(project.status)}
                          <button className="btn btn-ghost btn-sm" style={{ color: '#94a3b8' }} onClick={() => setSelectedProject(project)}><Eye size={16} /></button>
                        </div>
                      </div>
                    )
                  })}</div>
                )}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div className="animate-fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 style={{ fontSize: '1.5rem', color: '#fff' }}>All Projects ({filteredProjects.length})</h1>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ background: '#334155', border: 'none', borderRadius: '8px', padding: '0.5rem 1rem', color: '#fff' }}>
                  <option value="all">All Status</option>
                  <option value="submitted">Submitted</option>
                  <option value="processing">Processing</option>
                  <option value="approved">Approved</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              {filteredProjects.length === 0 ? (
                <div className="card" style={{ padding: '3rem', background: '#0f172a', textAlign: 'center' }}><p style={{ color: '#94a3b8' }}>No projects found</p></div>
              ) : (
                <div className="card" style={{ background: '#0f172a', border: '1px solid #334155', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#334155' }}>
                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Client</th>
                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }} className="hide-mobile">Service</th>
                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }} className="hide-mobile">Date</th>
                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Status</th>
                        <th style={{ padding: '1rem', textAlign: 'right', color: '#94a3b8' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProjects.map(project => {
                        const client = getClientById(project.user_id)
                        const info = getServiceInfo(project)
                        return (
                          <tr key={project.id} style={{ borderBottom: '1px solid #334155' }}>
                            <td style={{ padding: '1rem' }}><p style={{ color: '#fff', fontWeight: 500 }}>{client?.first_name} {client?.last_name}</p><p style={{ color: '#64748b', fontSize: '0.8rem' }}>{client?.email}</p></td>
                            <td style={{ padding: '1rem', color: '#94a3b8' }} className="hide-mobile">{info.label}</td>
                            <td style={{ padding: '1rem', color: '#94a3b8' }} className="hide-mobile">{new Date(project.created_at).toLocaleDateString()}</td>
                            <td style={{ padding: '1rem' }}>{getStatusBadge(project.status)}</td>
                            <td style={{ padding: '1rem', textAlign: 'right' }}><button className="btn btn-ghost btn-sm" style={{ color: '#dc2626' }} onClick={() => setSelectedProject(project)}><Eye size={16} /> View</button></td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* CLIENTS */}
          {activeTab === 'clients' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1.5rem' }}>Clients ({clients.length})</h1>
              {clients.length === 0 ? (
                <div className="card" style={{ padding: '3rem', background: '#0f172a', textAlign: 'center' }}><p style={{ color: '#94a3b8' }}>No clients yet</p></div>
              ) : (
                <div className="card" style={{ background: '#0f172a', border: '1px solid #334155' }}>
                  {clients.map((client, i) => (
                    <div key={client.id} style={{ padding: '1rem', borderBottom: i < clients.length - 1 ? '1px solid #334155' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: 45, height: 45, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 600 }}>{client.first_name?.[0]}{client.last_name?.[0]}</div>
                        <div><p style={{ color: '#fff', fontWeight: 500 }}>{client.first_name} {client.last_name}</p><p style={{ color: '#64748b', fontSize: '0.85rem' }}>{client.email}</p></div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Badge variant="blue">{getClientProjects(client.id).length} projects</Badge>
                        <button className="btn btn-ghost btn-sm" style={{ color: '#94a3b8' }} onClick={() => setSelectedClient(client)}><Eye size={16} /></button>
                        <button className="btn btn-ghost btn-sm" style={{ color: '#dc2626' }} onClick={() => { setMessageRecipient(client); setShowMessageModal(true) }}><Send size={16} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PHOTOS */}
          {activeTab === 'photos' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1.5rem' }}>Photos ({documents.length})</h1>
              {documents.length === 0 ? (
                <div className="card" style={{ padding: '3rem', background: '#0f172a', textAlign: 'center' }}><p style={{ color: '#94a3b8' }}>No photos uploaded</p></div>
              ) : (
                <div className="card" style={{ background: '#0f172a', border: '1px solid #334155' }}>
                  {documents.map((doc, i) => {
                    const project = projects.find(p => p.id === doc.application_id)
                    const client = project ? getClientById(project.user_id) : null
                    return (
                      <div key={doc.id} style={{ padding: '1rem', borderBottom: i < documents.length - 1 ? '1px solid #334155' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div><p style={{ color: '#fff', fontWeight: 500 }}>{doc.document_type}</p><p style={{ color: '#64748b', fontSize: '0.85rem' }}>{client?.first_name} {client?.last_name} • {doc.file_name}</p></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {getStatusBadge(doc.status)}
                          {doc.status === 'pending_review' && (<>
                            <button className="btn btn-sm" style={{ background: '#10b981', color: '#fff' }} onClick={() => updateDocumentStatus(doc.id, 'approved')}><Check size={14} /></button>
                            <button className="btn btn-sm" style={{ background: '#ef4444', color: '#fff' }} onClick={() => updateDocumentStatus(doc.id, 'rejected')}><X size={14} /></button>
                          </>)}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* MESSAGES */}
          {activeTab === 'messages' && (
            <div className="animate-fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.5rem', color: '#fff' }}>Messages</h1>
                <button className="btn btn-primary" onClick={() => setShowMessageModal(true)}><Send size={16} /> New Message</button>
              </div>
              {messages.length === 0 ? (
                <div className="card" style={{ padding: '3rem', background: '#0f172a', textAlign: 'center' }}><p style={{ color: '#94a3b8' }}>No messages yet</p></div>
              ) : (
                <div className="card" style={{ background: '#0f172a', border: '1px solid #334155' }}>
                  {messages.map((msg, i) => {
                    const recipient = getClientById(msg.recipient_id)
                    return (
                      <div key={msg.id} style={{ padding: '1rem', borderBottom: i < messages.length - 1 ? '1px solid #334155' : 'none' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <p style={{ color: '#fff', fontWeight: 500 }}>To: {recipient?.first_name} {recipient?.last_name}</p>
                          <span style={{ color: '#64748b', fontSize: '0.8rem' }}>{new Date(msg.created_at).toLocaleString()}</span>
                        </div>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{msg.content}</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1.5rem' }}>Payment Tracking</h1>
              <div className="card" style={{ background: '#0f172a', border: '1px solid #334155' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#334155' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Client</th>
                      <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }} className="hide-mobile">Service</th>
                      <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Amount</th>
                      <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map(project => {
                      const client = getClientById(project.user_id)
                      const info = getServiceInfo(project)
                      return (
                        <tr key={project.id} style={{ borderBottom: '1px solid #334155' }}>
                          <td style={{ padding: '1rem', color: '#fff' }}>{client?.first_name} {client?.last_name}</td>
                          <td style={{ padding: '1rem', color: '#94a3b8' }} className="hide-mobile">{info.label}</td>
                          <td style={{ padding: '1rem', color: '#dc2626', fontWeight: 600 }}>From {formatCurrency(info.price)}</td>
                          <td style={{ padding: '1rem' }}><Badge variant="warning">Pending</Badge></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1.5rem' }}>Settings</h1>
              <div className="card" style={{ padding: '2rem', background: '#0f172a', border: '1px solid #334155' }}>
                <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Business Information</h3>
                <div style={{ color: '#94a3b8' }}>
                  <p><strong>Name:</strong> MD Painting & Interior Decorations</p>
                  <p><strong>WhatsApp:</strong> +234 803 371 9884</p>
                  <p><strong>Email:</strong> abumonday009@gmail.com</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* PROJECT DETAILS MODAL */}
      <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} title="Project Details">
        {selectedProject && (() => {
          const client = getClientById(selectedProject.user_id)
          const info = getServiceInfo(selectedProject)
          const fd = typeof selectedProject.form_data === 'string' ? JSON.parse(selectedProject.form_data || '{}') : (selectedProject.form_data || {})
          const projectDocs = getProjectDocs(selectedProject.id)
          return (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #e2e8f0' }}>
                <div><h3 style={{ color: '#1e3a8a' }}>{client?.first_name} {client?.last_name}</h3><p style={{ color: '#64748b', fontSize: '0.9rem' }}>{client?.email}</p></div>
                {getStatusBadge(selectedProject.status)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                <div><span style={{ color: '#64748b' }}>Service:</span> {info.label}</div>
                <div><span style={{ color: '#64748b' }}>Price:</span> From {formatCurrency(info.price)}</div>
                <div><span style={{ color: '#64748b' }}>Property:</span> {fd.property_type || 'N/A'}</div>
                <div><span style={{ color: '#64748b' }}>Rooms:</span> {fd.room_count || 'N/A'}</div>
              </div>
              {fd.address && <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><span style={{ color: '#64748b' }}>Address:</span> {fd.address}, {fd.city}, {fd.state}</p>}
              
              {fd.colours && (
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginBottom: '1rem' }}>
                  <h4 style={{ marginBottom: '0.5rem', color: '#1e3a8a' }}>Colour Selections</h4>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {fd.colours.wall && <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 24, height: 24, background: colourOptions.find(c => c.name === fd.colours.wall)?.code || '#ccc', borderRadius: '4px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem' }}>Wall: {fd.colours.wall}</span></div>}
                    {fd.colours.ceiling && <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 24, height: 24, background: colourOptions.find(c => c.name === fd.colours.ceiling)?.code || '#ccc', borderRadius: '4px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem' }}>Ceiling: {fd.colours.ceiling}</span></div>}
                    {fd.colours.accent && <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 24, height: 24, background: colourOptions.find(c => c.name === fd.colours.accent)?.code || '#ccc', borderRadius: '4px', border: '1px solid #e2e8f0' }} /><span style={{ fontSize: '0.85rem' }}>Accent: {fd.colours.accent}</span></div>}
                  </div>
                  {fd.colours.finish && <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}><span style={{ color: '#64748b' }}>Finish:</span> {fd.colours.finish}</p>}
                </div>
              )}

              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginBottom: '1rem' }}>
                <h4 style={{ marginBottom: '0.5rem', color: '#1e3a8a' }}>Photos ({projectDocs.length})</h4>
                {projectDocs.length === 0 ? <p style={{ color: '#64748b', fontSize: '0.85rem' }}>No photos</p> : projectDocs.map(d => (
                  <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem', background: '#f8fafc', borderRadius: '6px', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                    <span>{d.document_type}</span>
                    <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                      {getStatusBadge(d.status)}
                      {d.status === 'pending_review' && (<>
                        <button className="btn btn-sm" style={{ background: '#10b981', color: '#fff', padding: '0.25rem 0.5rem' }} onClick={() => updateDocumentStatus(d.id, 'approved')}><Check size={12} /></button>
                        <button className="btn btn-sm" style={{ background: '#ef4444', color: '#fff', padding: '0.25rem 0.5rem' }} onClick={() => updateDocumentStatus(d.id, 'rejected')}><X size={12} /></button>
                      </>)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                <h4 style={{ marginBottom: '0.75rem', color: '#1e3a8a' }}>Update Status</h4>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['submitted', 'processing', 'approved', 'completed', 'rejected'].map(status => (
                    <button key={status} className={`btn btn-sm ${selectedProject.status === status ? 'btn-primary' : 'btn-secondary'}`} onClick={() => updateProjectStatus(selectedProject.id, status)} disabled={selectedProject.status === status}>
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }} onClick={() => { setMessageRecipient(client); setShowMessageModal(true); setSelectedProject(null) }}><Send size={16} /> Message Client</button>
            </div>
          )
        })()}
      </Modal>

      {/* CLIENT DETAILS MODAL */}
      <Modal isOpen={!!selectedClient} onClose={() => setSelectedClient(null)} title="Client Details">
        {selectedClient && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: 60, height: 60, background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.25rem', fontWeight: 700 }}>{selectedClient.first_name?.[0]}{selectedClient.last_name?.[0]}</div>
              <div><h3 style={{ color: '#1e3a8a' }}>{selectedClient.first_name} {selectedClient.last_name}</h3><p style={{ color: '#64748b' }}>{selectedClient.email}</p></div>
            </div>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong>Phone:</strong> {selectedClient.phone || 'Not provided'}</p>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong>Joined:</strong> {new Date(selectedClient.created_at).toLocaleDateString()}</p>
            <h4 style={{ marginBottom: '0.5rem', color: '#1e3a8a' }}>Projects ({getClientProjects(selectedClient.id).length})</h4>
            {getClientProjects(selectedClient.id).map(project => (
              <div key={project.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: '#f8fafc', borderRadius: '6px', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                <span>{getServiceInfo(project).label}</span>
                {getStatusBadge(project.status)}
              </div>
            ))}
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => { setMessageRecipient(selectedClient); setShowMessageModal(true); setSelectedClient(null) }}><Send size={16} /> Send Message</button>
          </div>
        )}
      </Modal>

      {/* MESSAGE MODAL */}
      <Modal isOpen={showMessageModal} onClose={() => { setShowMessageModal(false); setMessageText(''); setMessageRecipient(null) }} title="Send Message">
        <div className="form-group">
          <label className="form-label">Recipient</label>
          {messageRecipient ? (
            <p style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px' }}>{messageRecipient.first_name} {messageRecipient.last_name} ({messageRecipient.email})</p>
          ) : (
            <select className="input" onChange={e => setMessageRecipient(clients.find(c => c.id === e.target.value))}>
              <option value="">Select client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>)}
            </select>
          )}
        </div>
        <div className="form-group">
          <label className="form-label">Message</label>
          <textarea className="input" rows={5} placeholder="Type your message..." value={messageText} onChange={e => setMessageText(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowMessageModal(false)}>Cancel</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={sendMessage} disabled={!messageText.trim() || !messageRecipient}><Send size={16} /> Send</button>
        </div>
      </Modal>
    </div>
  )
}
