'use client'
import { useState } from 'react'

const TABS = [
  { id: 'contract', label: 'Contract' },
  { id: 'invoice', label: 'Invoice' },
  { id: 'scope', label: 'Scope of Work' },
  { id: 'email', label: 'Late Payment' },
]

const CONFIGS = {
  contract: {
    title: 'Freelance Contract',
    sub: 'Fill in the details and get a professional, ready-to-sign contract instantly.',
    fields: [
      { key: 'yourName', label: 'Your Full Name', placeholder: 'Jane Smith' },
      { key: 'clientName', label: 'Client / Company', placeholder: 'Acme Corp' },
      { key: 'projectDesc', label: 'Project Description', placeholder: 'Website redesign including 5 pages, responsive design and CMS integration...', full: true, multi: true },
      { key: 'startDate', label: 'Start Date', placeholder: 'May 1, 2026' },
      { key: 'endDate', label: 'Deadline / End Date', placeholder: 'June 30, 2026' },
      { key: 'rateType', label: 'Rate Type', select: ['Fixed Price', 'Hourly Rate'] },
      { key: 'rateAmount', label: 'Amount', placeholder: '$3,000 fixed or $75/hr' },
      { key: 'paymentTerms', label: 'Payment Terms', placeholder: '50% upfront, 50% on delivery' },
      { key: 'revisions', label: 'Revision Policy', placeholder: '2 rounds of revisions included', full: true },
    ],
    prompt: d => `Write a complete, professional freelance contract formatted with clear sections, ready to sign.

Freelancer: ${d.yourName || ''}
Client: ${d.clientName || ''}
Project: ${d.projectDesc || ''}
Start: ${d.startDate || ''} | Deadline: ${d.endDate || ''}
Rate: ${d.rateType || 'Fixed Price'} — ${d.rateAmount || ''}
Payment Terms: ${d.paymentTerms || ''}
Revisions: ${d.revisions || ''}

Include these sections: Parties, Scope of Work, Timeline, Payment, Intellectual Property, Confidentiality, Revision Policy, Termination, Governing Law, Signatures.`,
  },
  invoice: {
    title: 'Invoice',
    sub: 'Generate a clean, professional invoice ready to send to your client.',
    fields: [
      { key: 'yourName', label: 'Your Name / Business', placeholder: 'Jane Smith Design' },
      { key: 'yourEmail', label: 'Your Email', placeholder: 'jane@example.com' },
      { key: 'clientName', label: 'Client / Company', placeholder: 'Acme Corp' },
      { key: 'invoiceNum', label: 'Invoice #', placeholder: 'INV-001' },
      { key: 'invoiceDate', label: 'Invoice Date', placeholder: 'April 24, 2026' },
      { key: 'dueDate', label: 'Due Date', placeholder: 'May 8, 2026' },
      { key: 'services', label: 'Services & Line Items', placeholder: 'Website design — $2,000\nLogo design — $500\nRevisions — included', full: true, multi: true },
      { key: 'payInfo', label: 'Payment Instructions', placeholder: 'Bank transfer / PayPal: jane@example.com', full: true },
    ],
    prompt: d => `Generate a professional invoice document, clearly formatted and ready to send.

FROM: ${d.yourName || ''} | ${d.yourEmail || ''}
TO: ${d.clientName || ''}
Invoice #: ${d.invoiceNum || ''} | Date: ${d.invoiceDate || ''} | Due: ${d.dueDate || ''}

SERVICES:
${d.services || ''}

Payment Instructions: ${d.payInfo || ''}

Format with clear line items, subtotal, and total amount due.`,
  },
  scope: {
    title: 'Scope of Work',
    sub: 'Define the project clearly to protect yourself from scope creep.',
    fields: [
      { key: 'yourName', label: 'Your Name', placeholder: 'Jane Smith' },
      { key: 'clientName', label: 'Client / Company', placeholder: 'Acme Corp' },
      { key: 'projectName', label: 'Project Name', placeholder: 'Website Redesign 2026', full: true },
      { key: 'overview', label: 'Project Overview', placeholder: 'Redesigning the marketing website to improve conversions...', full: true, multi: true },
      { key: 'deliverables', label: 'Deliverables', placeholder: '1. Homepage\n2. About page\n3. Contact form', full: true, multi: true },
      { key: 'timeline', label: 'Timeline', placeholder: 'Week 1–2: Discovery. Week 3–4: Design. Week 5–6: Build.' },
      { key: 'exclusions', label: 'Not Included', placeholder: 'Copywriting, SEO, hosting setup' },
      { key: 'payment', label: 'Payment Terms', placeholder: '$3,000 — 50% upfront, 50% on completion' },
    ],
    prompt: d => `Write a complete, professional Scope of Work (SOW) document.

Prepared by: ${d.yourName || ''}
Client: ${d.clientName || ''}
Project: ${d.projectName || ''}
Overview: ${d.overview || ''}
Deliverables: ${d.deliverables || ''}
Timeline: ${d.timeline || ''}
Out of Scope: ${d.exclusions || ''}
Payment: ${d.payment || ''}

Include sections: Project Overview, Objectives, Deliverables, Timeline, Assumptions, Out of Scope, Payment Terms, Change Request Process, Approval & Signatures.`,
  },
  email: {
    title: 'Late Payment Email',
    sub: 'Get paid faster with a professionally written follow-up email.',
    fields: [
      { key: 'yourName', label: 'Your Name', placeholder: 'Jane Smith' },
      { key: 'clientName', label: "Client's Name", placeholder: 'John at Acme Corp' },
      { key: 'invoiceNum', label: 'Invoice #', placeholder: 'INV-001' },
      { key: 'amount', label: 'Amount Owed', placeholder: '$2,500' },
      { key: 'dueDate', label: 'Original Due Date', placeholder: 'April 10, 2026' },
      { key: 'daysOverdue', label: 'Days Overdue', placeholder: '14' },
      { key: 'tone', label: 'Email Tone', select: ['Friendly Reminder', 'Firm Follow-up', 'Final Notice — Escalating'], full: true },
    ],
    prompt: d => `Write a professional late payment follow-up email.

From: ${d.yourName || ''}
To: ${d.clientName || ''}
Invoice #: ${d.invoiceNum || ''} | Amount: ${d.amount || ''} | Original due: ${d.dueDate || ''} | Days overdue: ${d.daysOverdue || ''}
Tone: ${d.tone || 'Friendly Reminder'}

Write the complete email including subject line and body. Match the "${d.tone || 'Friendly Reminder'}" tone. Be professional and clear about next steps.`,
  },
}

const s = {
  page: { minHeight: '100vh', background: '#f7f7f5', padding: '0 1rem 4rem' },
  nav: { maxWidth: 720, margin: '0 auto', padding: '1.25rem 0', display: 'flex', alignItems: 'center', gap: 10 },
  logoMark: { width: 32, height: 32, background: '#111', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  brandText: { fontSize: 16, fontWeight: 600, color: '#111', letterSpacing: '-0.02em' },
  pill: { marginLeft: 'auto', fontSize: 11, color: '#888', background: '#eee', borderRadius: 20, padding: '3px 10px' },
  hero: { maxWidth: 720, margin: '0 auto 1.5rem', textAlign: 'center', paddingTop: '2rem' },
  h1: { fontSize: 28, fontWeight: 700, color: '#111', letterSpacing: '-0.03em', marginBottom: '0.5rem' },
  heroSub: { fontSize: 15, color: '#666', marginBottom: 0 },
  wrap: { maxWidth: 720, margin: '0 auto' },
  tabs: { display: 'flex', gap: 4, background: '#eee', borderRadius: 12, padding: 4, marginBottom: '1.25rem' },
  tab: { flex: 1, padding: '8px 4px', border: 'none', background: 'transparent', borderRadius: 8, fontSize: 13, fontWeight: 500, color: '#888', cursor: 'pointer', transition: 'all 0.15s', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: 'inherit' },
  tabActive: { background: '#fff', color: '#111', border: '0.5px solid #ddd', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  card: { background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: '1.5rem' },
  cardTitle: { fontSize: 15, fontWeight: 600, color: '#111', marginBottom: 4 },
  cardSub: { fontSize: 13, color: '#888', marginBottom: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  fieldFull: { display: 'flex', flexDirection: 'column', gap: 5, gridColumn: '1 / -1' },
  label: { fontSize: 12, fontWeight: 500, color: '#666', letterSpacing: '0.02em' },
  input: { width: '100%', fontFamily: 'inherit', fontSize: 13, color: '#111', background: '#f7f7f5', border: '0.5px solid #e0e0e0', borderRadius: 8, padding: '8px 10px', outline: 'none', boxSizing: 'border-box' },
  textarea: { width: '100%', fontFamily: 'inherit', fontSize: 13, color: '#111', background: '#f7f7f5', border: '0.5px solid #e0e0e0', borderRadius: 8, padding: '8px 10px', outline: 'none', resize: 'vertical', minHeight: 72, lineHeight: 1.5, boxSizing: 'border-box' },
  select: { width: '100%', fontFamily: 'inherit', fontSize: 13, color: '#111', background: '#f7f7f5', border: '0.5px solid #e0e0e0', borderRadius: 8, padding: '8px 10px', outline: 'none', boxSizing: 'border-box' },
  actions: { display: 'flex', gap: 10, marginTop: '1.5rem' },
  btnPrimary: { flex: 1, padding: '10px 16px', background: '#111', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' },
  btnOutline: { padding: '10px 16px', background: 'transparent', color: '#111', border: '0.5px solid #ccc', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' },
  loadingWrap: { padding: '2.5rem 0', textAlign: 'center' },
  loadingDots: { display: 'flex', gap: 5, alignItems: 'center', justifyContent: 'center', marginTop: '1rem' },
  dot: { width: 6, height: 6, borderRadius: '50%', background: '#aaa' },
  resultBox: { background: '#f7f7f5', border: '0.5px solid #e5e5e5', borderRadius: 8, padding: '1rem 1.25rem', fontSize: 13, lineHeight: 1.75, color: '#111', whiteSpace: 'pre-wrap', maxHeight: 420, overflowY: 'auto', marginBottom: '1rem', fontFamily: 'monospace' },
  badge: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 500, padding: '3px 8px', borderRadius: 20, background: '#EAF3DE', color: '#3B6D11', marginTop: 4 },
  footer: { maxWidth: 720, margin: '2rem auto 0', textAlign: 'center', fontSize: 12, color: '#aaa' },
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('contract')
  const [formData, setFormData] = useState({})
  const [step, setStep] = useState('form')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const config = CONFIGS[activeTab]

  const switchTab = (tab) => {
    setActiveTab(tab)
    setFormData({})
    setStep('form')
    setResult('')
  }

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const generate = async () => {
    setLoading(true)
    setStep('loading')
    try {
      const prompt = config.prompt(formData)
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      const data = await res.json()
      setResult(data.text || 'Something went wrong. Please try again.')
      setStep('result')
    } catch {
      setResult('Connection error. Please try again.')
      setStep('result')
    }
    setLoading(false)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={s.page}>
      {/* Nav */}
      <nav style={s.nav}>
        <div style={s.logoMark}>
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
            <rect x="1.5" y="1.5" width="14" height="14" rx="2.5" stroke="white" strokeWidth="1.4" fill="none"/>
            <line x1="4.5" y1="5.5" x2="12.5" y2="5.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
            <line x1="4.5" y1="8.5" x2="12.5" y2="8.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
            <line x1="4.5" y1="11.5" x2="8.5" y2="11.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </div>
        <span style={s.brandText}>QuickFreelanceKit</span>
        <span style={s.pill}>Free · AI-powered</span>
      </nav>

      {/* Hero */}
      <div style={s.hero}>
        <h1 style={s.h1}>Professional docs in seconds</h1>
        <p style={s.heroSub}>Contracts, invoices, scope of work & late payment emails — generated by AI, free to use.</p>
      </div>

      {/* App */}
      <div style={s.wrap}>
        {/* Tabs */}
        <div style={s.tabs}>
          {TABS.map(t => (
            <button
              key={t.id}
              style={{ ...s.tab, ...(activeTab === t.id ? s.tabActive : {}) }}
              onClick={() => switchTab(t.id)}
            >{t.label}</button>
          ))}
        </div>

        {/* Card */}
        <div style={s.card}>
          {step === 'form' && (
            <>
              <p style={s.cardTitle}>{config.title}</p>
              <p style={s.cardSub}>{config.sub}</p>
              <div style={s.grid}>
                {config.fields.map(f => (
                  <div key={f.key} style={f.full ? s.fieldFull : s.field}>
                    <label style={s.label}>{f.label}</label>
                    {f.select ? (
                      <select
                        style={s.select}
                        value={formData[f.key] || f.select[0]}
                        onChange={e => handleChange(f.key, e.target.value)}
                      >
                        {f.select.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : f.multi ? (
                      <textarea
                        style={s.textarea}
                        placeholder={f.placeholder}
                        value={formData[f.key] || ''}
                        onChange={e => handleChange(f.key, e.target.value)}
                      />
                    ) : (
                      <input
                        style={s.input}
                        type="text"
                        placeholder={f.placeholder}
                        value={formData[f.key] || ''}
                        onChange={e => handleChange(f.key, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div style={s.actions}>
                <button style={s.btnPrimary} onClick={generate}>Generate Document →</button>
              </div>
            </>
          )}

          {step === 'loading' && (
            <div style={s.loadingWrap}>
              <p style={s.cardTitle}>Writing your document...</p>
              <p style={{ fontSize: 13, color: '#888', marginTop: 4 }}>This takes about 5–10 seconds</p>
              <div style={s.loadingDots}>
                <div style={{ ...s.dot, animation: 'pulse 1.2s ease-in-out 0s infinite' }} />
                <div style={{ ...s.dot, animation: 'pulse 1.2s ease-in-out 0.2s infinite' }} />
                <div style={{ ...s.dot, animation: 'pulse 1.2s ease-in-out 0.4s infinite' }} />
              </div>
              <style>{`@keyframes pulse { 0%,100%{opacity:.3;transform:scale(.8)} 50%{opacity:1;transform:scale(1)} }`}</style>
            </div>
          )}

          {step === 'result' && (
            <>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <p style={s.cardTitle}>{config.title}</p>
                  <span style={s.badge}>✓ Ready to use</span>
                </div>
              </div>
              <div style={s.resultBox}>{result}</div>
              <div style={s.actions}>
                <button style={s.btnPrimary} onClick={copy}>
                  {copied ? '✓ Copied!' : 'Copy to Clipboard'}
                </button>
                <button style={s.btnOutline} onClick={() => setStep('form')}>← Edit</button>
              </div>
            </>
          )}
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          {['No account required', 'Free to use', 'AI-generated instantly', 'Copy & paste ready'].map(t => (
            <span key={t} style={{ fontSize: 12, color: '#999', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ color: '#3B6D11' }}>✓</span> {t}
            </span>
          ))}
        </div>
      </div>

      <div style={s.footer}>
        <p>© 2026 QuickFreelanceKit · quickfreelancekit.com · Free AI tools for freelancers</p>
        <p style={{ marginTop: 4 }}>Not legal advice. Documents should be reviewed by a qualified professional.</p>
      </div>
    </div>
  )
}
