import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LifeBuoy, PlusCircle, MessageSquare, Clock, CheckCircle2, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const SupportModule = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const STORAGE_KEY = user ? `support_tickets_${user._id}` : 'support_tickets_guest';

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [expandedId, setExpandedId] = useState(null);

  // Load tickets from Backend
  useEffect(() => {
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
        setLoading(false);
      }
    };

    loadTickets();
  }, [user]);

  return (
    <div className="support-module">
      <div className="module-header mb-6">
        <div className="header-text">
          <h2 className="text-2xl font-black text-[#102C57]">Concierge &amp; Support Hub</h2>
          <p className="text-gray-500">Track and manage your inquiries with systematic precision.</p>
        </div>
        <button
          className="btn btn-primary shadow-xl hover:scale-105 transition-transform"
          onClick={() => navigate('/support')}
        >
          <PlusCircle size={18} /> New Support Inquiry
        </button>
      </div>

      {/* Concierge Status Bar */}
      <div className="support-bar-systematic">
        <div className="support-stat-box">
          <div className="stat-icon-v2"><MessageSquare size={20} /></div>
          <div className="stat-details">
            <h3>{tickets.length}</h3>
            <p>Total Records</p>
          </div>
        </div>
        <div className="support-stat-box urgent">
          <div className="stat-icon-v2"><Clock size={20} /></div>
          <div className="stat-details">
            <h3>{tickets.filter(t => t.status === 'Open').length}</h3>
            <p>Active Issues</p>
          </div>
        </div>
        <div className="support-stat-box done">
          <div className="stat-icon-v2"><CheckCircle2 size={20} /></div>
          <div className="stat-details">
            <h3>{tickets.filter(t => t.status !== 'Open').length}</h3>
            <p>Fulfilled</p>
          </div>
        </div>
      </div>

      {/* Support Ledger */}
      <div className="tickets-list">
        <h3 className="text-sm font-black text-[#102C57] uppercase tracking-widest mb-4">Support Ledger</h3>

        {tickets.slice(0, 3).map((ticket) => (
          <div key={ticket._id} className="support-ledger-item">
            <div className="ledger-main-row" onClick={() => setExpandedId(expandedId === ticket._id ? null : ticket._id)} style={{ cursor: 'pointer' }}>
              <div className="ledger-id">#{ticket._id.slice(-6).toUpperCase()}</div>

              <div className="ledger-subject">
                <h4>{ticket.subject}</h4>
                <div className="ledger-meta-info">
                  <span>Created {new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className={`priority-tier ${ticket.priority}`}>
                {ticket.priority.toUpperCase()}
              </div>

              <div className="ledger-status-col">
                <div className={`ledger-status-pill ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                  {ticket.status.toUpperCase()}
                </div>
                <div className="text-[9px] text-gray-400 mt-2 text-center uppercase font-bold">
                  Update: {new Date(ticket.updatedAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {expandedId === ticket._id && (
              <div className="ledger-expanded-details p-4 bg-gray-50 border-t border-gray-100 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="mb-4">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Description</span>
                  <p className="text-sm text-gray-600 line-height-relaxed">{ticket.description}</p>
                </div>
                {ticket.adminNotes && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-xl">
                    <span className="block text-[10px] font-bold text-green-600 uppercase mb-1">Resolution Notes</span>
                    <p className="text-sm text-green-700">{ticket.adminNotes}</p>
                  </div>
                )}
                <div className="flex gap-4">
                  {ticket.orderId && (
                    <div>
                      <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Order Ref</span>
                      <span className="text-xs font-semibold text-gray-700">{ticket.orderId}</span>
                    </div>
                  )}
                  {ticket.productName && (
                    <div>
                      <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Product</span>
                      <span className="text-xs font-semibold text-gray-700">{ticket.productName}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="ledger-action-bar">
              <button className="btn-ledger-action primary" onClick={() => setExpandedId(expandedId === ticket._id ? null : ticket._id)}>
                <MessageSquare size={14} /> {expandedId === ticket._id ? 'Hide Details' : 'View Details'}
              </button>
              <button className="btn-ledger-action" onClick={() => navigate('/support')}>
                <ExternalLink size={14} /> Open Support Hub
              </button>
            </div>
          </div>
        ))}

        {tickets.length > 3 && (
          <button
            className="btn-ledger-action"
            style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
            onClick={() => navigate('/support')}
          >
            <ExternalLink size={14} /> View all {tickets.length} tickets in Support Hub
          </button>
        )}

        {tickets.length === 0 && (
          <div className="empty-state py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200" style={{ textAlign: 'center' }}>
            <LifeBuoy size={48} className="text-gray-300 mx-auto mb-4" style={{ display: 'block', margin: '0 auto 16px' }} />
            <h3 className="text-gray-500 font-bold">Support Ledger Empty</h3>
            <p className="text-gray-400 text-sm" style={{ marginBottom: '16px' }}>Raise a ticket for any account or order inquiries.</p>
            <button className="btn btn-primary" style={{ display: 'inline-flex' }} onClick={() => navigate('/support')}>
              <PlusCircle size={14} /> Raise First Inquiry
            </button>
          </div>
        )}
      </div>

      <div className="faq-link mt-8 bg-[#FEFAF6] p-4 rounded-xl border border-[#EADBC8] inline-flex items-center gap-3">
        <LifeBuoy size={18} className="text-[#102C57]" />
        <span className="text-sm">
          Still have questions?{' '}
          <button
            onClick={() => navigate('/support')}
            style={{ fontWeight: 700, textDecoration: 'underline', color: '#102C57', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 'inherit' }}
          >
            Visit our Support Hub
          </button>
        </span>
      </div>
    </div>
  );
};

export default SupportModule;
