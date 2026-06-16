import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LifeBuoy, PlusCircle, Send, CheckCircle, MessageSquare, Clock,
  ChevronDown, ChevronUp, Package, Smartphone, RotateCcw,
  ShieldAlert, HelpCircle, Truck, ArrowLeft, X, Inbox
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/SEO';
import './SupportInquiryPage.css';

// ─── Inquiry Categories ────────────────────────────────────────────────
const CATEGORIES = [
  { value: 'product',   label: 'Product Inquiry',       icon: <Smartphone size={18} />,  color: '#3B82F6' },
  { value: 'order',     label: 'Order Issue',            icon: <Package size={18} />,     color: '#F59E0B' },
  { value: 'returns',   label: 'Returns & Refunds',      icon: <RotateCcw size={18} />,   color: '#EF4444' },
  { value: 'delivery',  label: 'Delivery & Shipping',    icon: <Truck size={18} />,       color: '#10B981' },
  { value: 'technical', label: 'Technical Support',      icon: <ShieldAlert size={18} />, color: '#8B5CF6' },
  { value: 'other',     label: 'General / Other',        icon: <HelpCircle size={18} />,  color: '#6B7280' },
];

const PRIORITY_OPTIONS = [
  { value: 'low',    label: '❄️ Low — General' },
  { value: 'medium', label: '⚡ Medium — Urgent' },
  { value: 'high',   label: '🔥 High — Critical' },
];

const FAQS = [
  { q: 'How long does it take to get a reply?', a: 'We typically respond within 24 hours on business days. High-priority tickets are addressed within 4–6 hours.' },
  { q: 'Can I track my return status here?', a: 'Yes! Once a return is initiated, the ticket will reflect the live status of your return — from pickup to refund.' },
  { q: 'What information should I provide for product issues?', a: 'Please include your order ID, the product name, a description of the issue, and any photos if applicable.' },
  { q: 'Will I get a ticket/confirmation number?', a: 'Absolutely. Every inquiry you raise will be assigned a unique ticket ID which you can use to track progress.' },
  { q: 'Can I raise a ticket without logging in?', a: 'You can browse FAQs, but to raise and track a ticket, you need to be logged in to your MOBIO SMART HUB account.' },
];

// ─── Main Component ────────────────────────────────────────────────────
const SupportInquiryPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);

  // Load tickets from Backend
  const loadTickets = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/support/my', {
        headers: {
          'Authorization': `Bearer ${user.token || localStorage.getItem('token')}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setTickets(data);
      }
    } catch (err) {
      console.error('Failed to load tickets:', err);
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [user]);

  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('tickets'); // 'tickets' | 'faq'
  const [expandedId, setExpandedId] = useState(null);

  const [form, setForm] = useState({
    category: 'product',
    subject: '',
    orderId: '',
    productName: '',
    priority: 'medium',
    description: '',
  });
  const [errors, setErrors] = useState({});

  // No more local persistence needed, using Backend
  // useEffect(() => {
  //   localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  // }, [tickets, STORAGE_KEY]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => { const n = {...prev}; delete n[name]; return n; });
  };

  const validate = () => {
    const err = {};
    if (!form.subject.trim())      err.subject = 'Subject is required';
    if (!form.description.trim())  err.description = 'Description is required';
    if (form.description.length < 15) err.description = 'Please describe your issue in more detail (min 15 chars)';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const catMeta = getCategoryMeta(form.category);
      const ticketData = {
        category: catMeta.label,
        subject: form.subject,
        description: form.description,
        priority: form.priority,
        orderId: form.orderId,
        productName: form.productName,
      };

      const res = await fetch('/api/support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token || localStorage.getItem('token')}`
        },
        body: JSON.stringify(ticketData)
      });

      if (res.ok) {
        setSubmitted(true);
        loadTickets(); // Refresh list from backend
        setForm({ category: 'product', subject: '', orderId: '', productName: '', priority: 'medium', description: '' });
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to submit inquiry');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }

    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 2800);
  };

  const getCategoryMeta = (val) => CATEGORIES.find(c => c.value === val) || CATEGORIES[5];

  const openCount   = tickets.filter(t => t.status === 'open').length;
  const closedCount = tickets.filter(t => t.status !== 'open').length;

  return (
    <div className="si-page">
      <SEO
        title="Support Inquiry | MOBIO SMART HUB"
        description="Raise, track and manage your support inquiries at MOBIO SMART HUB. We're here to help with products, orders, returns and more."
        url="/support"
      />

      {/* ── Hero ── */}
      <motion.div
        className="si-hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="si-hero-inner container">
          <button className="si-back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} /> Back
          </button>
          <div className="si-hero-text">
            <span className="si-hero-badge"><LifeBuoy size={14} /> Support Centre</span>
            <h1>Concierge &amp; <span className="si-gradient">Support Hub</span></h1>
            <p>Raise inquiries, track tickets and get answers — all in one premium dashboard.</p>
          </div>
          <button className="si-new-btn" onClick={() => { setShowForm(true); setSubmitted(false); }}>
            <PlusCircle size={18} /> New Support Inquiry
          </button>
        </div>
      </motion.div>

      {/* ── Stats Bar ── */}
      <div className="container">
        <div className="si-stats-row">
          {[
            { label: 'Total Records',  val: tickets.length,  icon: <Inbox size={20} />,       cls: '' },
            { label: 'Active Issues',  val: openCount,       icon: <Clock size={20} />,        cls: 'urgent' },
            { label: 'Fulfilled',      val: closedCount,     icon: <CheckCircle size={20} />,  cls: 'done' },
          ].map(s => (
            <div key={s.label} className={`si-stat-card ${s.cls}`}>
              <div className="si-stat-icon">{s.icon}</div>
              <div>
                <h3>{s.val}</h3>
                <p>{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div className="si-tabs">
          {['tickets', 'faq'].map(tab => (
            <button
              key={tab}
              className={`si-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'tickets' ? <><MessageSquare size={15} /> My Tickets</> : <><HelpCircle size={15} /> FAQs</>}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── Tickets List ── */}
          {activeTab === 'tickets' && (
            <motion.div
              key="tickets"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="si-tickets-section"
            >
              <h3 className="si-section-label">Support Ledger</h3>
              {tickets.length === 0 ? (
                <div className="si-empty">
                  <LifeBuoy size={56} className="si-empty-icon" />
                  <h3>Support Ledger Empty</h3>
                  <p>Raise a ticket for any account, product, or order inquiries.</p>
                  <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                    <PlusCircle size={16} /> Raise First Inquiry
                  </button>
                </div>
              ) : (
                <div className="si-tickets-list">
                  {tickets.map(ticket => {
                    const cat = CATEGORIES.find(c => c.label === ticket.category) || CATEGORIES[5];
                    return (
                      <motion.div
                        key={ticket._id}
                        className="si-ticket-card"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <div className="si-ticket-top">
                          <div className="si-ticket-id-wrap">
                            <span className="si-ticket-id">#{ticket._id.slice(-6).toUpperCase()}</span>
                            <div className="si-cat-chip" style={{ '--cat-color': cat.color }}>
                              {cat.icon} {cat.label}
                            </div>
                          </div>
                          <div className={`si-status-pill ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                            {ticket.status.toUpperCase()}
                          </div>
                        </div>

                        <h4 className="si-ticket-subject">{ticket.subject}</h4>
                        {ticket.description && (
                          <p className="si-ticket-desc">{ticket.description.slice(0, 120)}{ticket.description.length > 120 ? '…' : ''}</p>
                        )}

                        <div className="si-ticket-meta">
                          {ticket.orderId && <span>📦 Order: {ticket.orderId}</span>}
                          {ticket.productName && <span>📱 Product: {ticket.productName}</span>}
                          <span>Raised: {new Date(ticket.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                          <div className={`si-priority-tag ${ticket.priority}`}>
                            {ticket.priority.toUpperCase()}
                          </div>
                        </div>

                        <div className="si-ticket-actions">
                          <button 
                            className={`si-action-btn primary ${expandedId === ticket._id ? 'active' : ''}`}
                            onClick={() => setExpandedId(expandedId === ticket._id ? null : ticket._id)}
                          >
                            <MessageSquare size={14} /> {expandedId === ticket._id ? 'Close Details' : 'View Details'}
                          </button>
                        </div>

                        <AnimatePresence>
                          {expandedId === ticket._id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="si-ticket-expanded"
                            >
                              <div className="si-expanded-content">
                                <div className="si-detail-group">
                                  <label>Full Description</label>
                                  <p>{ticket.description}</p>
                                </div>

                                {ticket.adminNotes && (
                                  <div className="si-detail-group resolution">
                                    <label>Admin Resolution Notes</label>
                                    <div className="si-resolution-box">
                                      <p>{ticket.adminNotes}</p>
                                    </div>
                                  </div>
                                )}

                                {(ticket.orderId || ticket.productName) && (
                                  <div className="si-detail-group meta">
                                    <label>References</label>
                                    <div className="si-meta-grid">
                                      {ticket.orderId && <span><strong>Order:</strong> {ticket.orderId}</span>}
                                      {ticket.productName && <span><strong>Product:</strong> {ticket.productName}</span>}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* ── FAQ ── */}
          {activeTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="si-faq-section"
            >
              <h3 className="si-section-label">Frequently Asked Questions</h3>
              <div className="si-faq-list">
                {FAQS.map((faq, i) => (
                  <div key={i} className={`si-faq-item ${openFaq === i ? 'open' : ''}`}>
                    <button className="si-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <span>{faq.q}</span>
                      {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="si-faq-a"
                        >
                          <p>{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              <div className="si-contact-cta">
                <LifeBuoy size={20} className="si-cta-icon" />
                <div>
                  <h4>Still Need Help?</h4>
                  <p>Can't find your answer? Our team is ready to assist you personally.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                  Raise a Ticket
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            className="si-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              // Only close if clicking the actual overlay, not the modal inside
              if (e.target.classList.contains('si-overlay') && !submitting) {
                setShowForm(false);
              }
            }}
          >
            {/* Wrapper serves as the sizing container */}
            <div className="si-modal-wrapper">
              <motion.div
                className="si-modal"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking modal content
              >
              <div className="si-modal-header">
                <div>
                  <h2>New Support Inquiry</h2>
                  <p>Fill in the details and we'll get back to you within 24 hours.</p>
                </div>
                {!submitting && (
                  <button className="si-close-btn" onClick={() => setShowForm(false)}>
                    <X size={20} />
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="si-success"
                  >
                    <div className="si-success-icon">
                      <CheckCircle size={56} />
                    </div>
                    <h3>Inquiry Submitted!</h3>
                    <p>Your ticket has been created. We'll respond within 24 hours.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0 }}
                    className="si-form"
                    onSubmit={handleSubmit}
                  >
                    {/* Category */}
                    <div className="si-form-group">
                      <label>Inquiry Category</label>
                      <div className="si-cat-grid">
                        {CATEGORIES.map(cat => (
                          <button
                            key={cat.value}
                            type="button"
                            className={`si-cat-btn ${form.category === cat.value ? 'selected' : ''}`}
                            style={{ '--cat-color': cat.color }}
                            onClick={() => setForm(prev => ({ ...prev, category: cat.value }))}
                          >
                            {cat.icon}
                            <span>{cat.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="si-form-group">
                      <label>Subject <span className="req">*</span></label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Brief description of your issue…"
                        className={errors.subject ? 'error' : ''}
                      />
                      {errors.subject && <span className="si-error">{errors.subject}</span>}
                    </div>

                    {/* Order & Product — contextual */}
                    {(form.category === 'order' || form.category === 'returns' || form.category === 'delivery' || form.category === 'product') && (
                      <div className="si-form-row">
                        {(form.category === 'order' || form.category === 'returns' || form.category === 'delivery') && (
                          <div className="si-form-group">
                            <label>Order ID <span className="optional">(if applicable)</span></label>
                            <input
                              type="text"
                              name="orderId"
                              value={form.orderId}
                              onChange={handleChange}
                              placeholder="e.g. ORD123456"
                            />
                          </div>
                        )}
                        {(form.category === 'product' || form.category === 'technical' || form.category === 'returns') && (
                          <div className="si-form-group">
                            <label>Product Name <span className="optional">(if applicable)</span></label>
                            <input
                              type="text"
                              name="productName"
                              value={form.productName}
                              onChange={handleChange}
                              placeholder="e.g. iPhone 15 Pro Max"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Priority */}
                    <div className="si-form-group">
                      <label>Priority Level</label>
                      <div className="si-priority-row">
                        {PRIORITY_OPTIONS.map(opt => (
                          <button
                            key={opt.value}
                            type="button"
                            className={`si-priority-btn ${form.priority === opt.value ? 'selected' : ''} ${opt.value}`}
                            onClick={() => setForm(prev => ({ ...prev, priority: opt.value }))}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="si-form-group">
                      <label>Describe Your Issue <span className="req">*</span></label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Please provide as much detail as possible so we can help you faster…"
                        rows={5}
                        className={errors.description ? 'error' : ''}
                      />
                      {errors.description && <span className="si-error">{errors.description}</span>}
                    </div>

                    <div className="si-form-footer">
                      <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)} disabled={submitting}>
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary si-submit-btn" disabled={submitting}>
                        {submitting ? (
                          <><span className="si-spinner" /> Submitting…</>
                        ) : (
                          <><Send size={16} /> Submit Inquiry</>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </div>
  );
};

export default SupportInquiryPage;
