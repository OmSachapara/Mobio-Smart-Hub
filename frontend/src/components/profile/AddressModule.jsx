import React, { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Briefcase, Globe } from 'lucide-react';

const EMPTY_FORM = {
  name: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  type: 'Home',
  isDefault: false
};

const AddressModule = ({ 
  addresses, 
  onAddAddress, 
  onEditAddress, 
  onDeleteAddress,
  onSetDefault 
}) => {
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onAddAddress(formData);
      setFormData(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      // Error is already handled and alerted in ProfilePage
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="address-module">
      <div className="module-header">
        <h2>Your Addresses</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={20} /> Add New Address
        </button>
      </div>

      <div className="address-grid">
        {addresses.map((addr) => (
          <div key={addr._id} className={`address-card-v2 ${addr.isDefault ? 'is-default' : ''}`}>
            
            <div className="address-header-v2">
              <span className={`address-tag ${addr.type?.toLowerCase() || 'other'}`}>
                {addr.type === 'Home' ? <Home size={14} /> : 
                 addr.type === 'Work' ? <Briefcase size={14} /> : <MapPin size={14} />}
                {addr.type || 'Other'}
              </span>
              {addr.isDefault && <span className="default-marker">Primary Address</span>}
            </div>

            <div className="address-body-v2">
              <h4>{addr.name}</h4>
              <p className="address-phone">{addr.phone}</p>
              <div className="address-details-v2 text-gray-600">
                <p>{addr.address}</p>
                <p className="font-semibold">{addr.city}, {addr.state} - {addr.pincode}</p>
              </div>
            </div>

            <div className="address-actions-v2">
              <button 
                className="btn-address-action edit"
                onClick={() => onEditAddress(addr)}
                title="Modify address details"
              >
                <Edit2 size={14} /> Edit
              </button>
              <button 
                className="btn-address-action delete"
                onClick={() => onDeleteAddress(addr._id)}
                title="Remove address"
              >
                <Trash2 size={14} /> Delete
              </button>
              {!addr.isDefault && (
                <button 
                  className="btn-address-action set-default"
                  onClick={() => onSetDefault(addr._id)}
                >
                  Make Primary
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Add New Address</h3>
              <button className="close-btn" onClick={() => setShowForm(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Address (House No, Building, Street, Area)</label>
                <textarea required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input type="text" required value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Pincode</label>
                <input type="text" required value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)} disabled={submitting}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressModule;
