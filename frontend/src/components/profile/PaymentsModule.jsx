import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Plus, Trash2, Smartphone, ShieldCheck, X, Check } from 'lucide-react';

const PaymentsModule = ({ user, payments, upiIds, onSavePayment, onSaveUPI, onDeletePayment, onDeleteUPI }) => {
  const [showModal, setShowModal] = useState(false);
  const [methodType, setMethodType] = useState('card'); // 'card' | 'upi'
  
  // Card Form State
  const [cardForm, setCardForm] = useState({
    number: '',
    expiry: '',
    name: user?.name || '',
    type: 'visa'
  });
  
  // UPI Form State
  const [upiValue, setUpiValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const detectCardType = (num) => {
    if (num.startsWith('4')) return 'visa';
    if (num.startsWith('5')) return 'mastercard';
    if (num.startsWith('3')) return 'amex';
    return 'visa';
  };

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 16);
    setCardForm({ 
      ...cardForm, 
      number: val,
      type: detectCardType(val)
    });
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 2) {
      val = val.substring(0, 2) + '/' + val.substring(2);
    }
    setCardForm({ ...cardForm, expiry: val });
  };

  const submitCard = async (e) => {
    e.preventDefault();
    if (cardForm.number.length < 16) return alert('Invalid card number');
    if (cardForm.expiry.length < 5) return alert('Invalid expiry');
    
    setIsSubmitting(true);
    const success = await onSavePayment({
      last4: cardForm.number.slice(-4),
      expiry: cardForm.expiry,
      type: cardForm.type,
      name: cardForm.name
    });
    
    if (success) {
      setShowModal(false);
      setCardForm({ number: '', expiry: '', name: user?.name || '', type: 'visa' });
    }
    setIsSubmitting(false);
  };

  const submitUPI = async (e) => {
    e.preventDefault();
    if (!upiValue.includes('@')) return alert('Please enter a valid UPI ID (e.g. name@bank)');
    
    setIsSubmitting(true);
    const success = await onSaveUPI(upiValue);
    if (success) {
      setShowModal(false);
      setUpiValue('');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="payments-module">
      <div className="module-header">
        <div className="header-text">
          <h2 className="text-2xl font-black text-[#102C57]">Payment Methods</h2>
          <p className="text-gray-500">Saved cards and UPI IDs for faster checkout.</p>
        </div>
        <button
          className="btn btn-primary shadow-xl hover:scale-105 transition-transform"
          onClick={() => setShowModal(true)}
        >
          <Plus size={20} /> Add New Method
        </button>
      </div>

      <div className="payments-grid mt-8">
        <div className="flex flex-wrap gap-6">
          {payments.map((pmt) => (
            <motion.div 
              key={pmt.id} 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="payment-card-premium min-w-[340px] flex-1 relative overflow-hidden"
            >
              <div className="card-brand-v2">
                <div className={`brand-sticker ${pmt.type}`}>
                  {pmt.type.toUpperCase()}
                </div>
                {pmt.isDefault && <span className="default-marker">Primary</span>}
              </div>
              
              <div className="card-number-premium">
                <span>••••</span>
                <span>••••</span>
                <span>••••</span>
                <span>{pmt.last4}</span>
              </div>
              
              <div className="card-info-row">
                <div className="flex gap-12">
                  <div className="meta-info">
                    <span className="info-label-mini">Card Holder</span>
                    <span className="info-value-premium uppercase">{pmt.name}</span>
                  </div>
                  <div className="meta-info">
                    <span className="info-label-mini">Expires</span>
                    <span className="info-value-premium">{pmt.expiry}</span>
                  </div>
                </div>
                <button
                  className="delete-card-btn hover:bg-red-50 hover:text-red-600 transition-colors"
                  onClick={() => onDeletePayment(pmt.id)}
                  title="Remove Card"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
          {payments.length === 0 && (
            <div className="col-span-full py-12 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 w-full">
              <CreditCard size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 font-bold">No saved cards found.</p>
            </div>
          )}
        </div>

        <div className="upi-section-v2 mt-12">
          <h3 className="text-sm font-black text-[#102C57] uppercase tracking-widest flex items-center gap-2 mb-6">
            <Smartphone size={18} /> Saved UPI Identities
          </h3>
          <div className="upi-grid-v2">
            {upiIds?.map((upi) => (
              <motion.div 
                key={upi.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="upi-connection-card flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="upi-branding flex items-center gap-4">
                  <div className="upi-icon-box bg-blue-50 text-blue-600 p-2 rounded-xl">
                    <Smartphone size={18} />
                  </div>
                  <span className="upi-id-value font-bold text-gray-700">{upi.value}</span>
                </div>
                <button
                  className="btn-remove-upi text-xs font-bold text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
                  onClick={() => onDeleteUPI(upi.id)}
                >
                  Disconnect
                </button>
              </motion.div>
            ))}
            {upiIds?.length === 0 && (
              <div className="col-span-full py-10 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold">No UPI IDs linked to this account.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="trust-seal-banner mt-12 bg-gray-50 p-6 rounded-3xl border border-gray-100 flex items-center gap-6">
        <div className="seal-icon-container bg-[#102C57] text-white p-4 rounded-2xl shadow-lg">
          <ShieldCheck size={28} />
        </div>
        <div className="seal-text">
          <h4 className="font-black text-[#102C57] mb-1 uppercase tracking-wider text-sm">Industry Standard Protection</h4>
          <p className="text-xs text-gray-500 max-w-xl">Your payment information is encrypted with 256-bit SSL technology. We never store your full card details on our servers.</p>
        </div>
      </div>

      {/* ── Add New Method Modal ── */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0A1428]/60 backdrop-blur-md"
              onClick={() => setShowModal(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-[480px] rounded-[32px] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8 pb-4 flex items-center justify-between border-b border-gray-100">
                <h3 className="text-xl font-black text-[#102C57]">New Payment Method</h3>
                <button 
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  onClick={() => setShowModal(false)}
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <div className="p-8">
                {/* Tab Switcher */}
                <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-8">
                  <button 
                    className={`flex-1 py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${methodType === 'card' ? 'bg-white text-[#102C57] shadow-sm' : 'text-gray-400'}`}
                    onClick={() => setMethodType('card')}
                  >
                    <CreditCard size={14} /> Cards
                  </button>
                  <button 
                    className={`flex-1 py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${methodType === 'upi' ? 'bg-white text-[#102C57] shadow-sm' : 'text-gray-400'}`}
                    onClick={() => setMethodType('upi')}
                  >
                    <Smartphone size={14} /> UPI ID
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {methodType === 'card' ? (
                    <motion.form 
                      key="cardForm"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      onSubmit={submitCard}
                      className="flex flex-col gap-6"
                    >
                      <div className="form-group flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Card Number</label>
                        <div className="relative">
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all placeholder:text-gray-300"
                            placeholder="0000 0000 0000 0000"
                            value={cardForm.number}
                            onChange={handleCardNumberChange}
                          />
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 capitalize font-black text-[10px] bg-[#102C57] text-white px-2 py-1 rounded">
                            {cardForm.type}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-6">
                        <div className="form-group flex flex-col gap-2 flex-1">
                          <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Expiry</label>
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all placeholder:text-gray-300"
                            placeholder="MM/YY"
                            value={cardForm.expiry}
                            onChange={handleExpiryChange}
                          />
                        </div>
                        <div className="form-group flex flex-col gap-2 flex-1">
                          <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">CVV</label>
                          <input 
                            type="password" 
                            className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all placeholder:text-gray-300"
                            placeholder="•••"
                            maxLength="3"
                          />
                        </div>
                      </div>

                      <div className="form-group flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Cardholder Name</label>
                        <input 
                          type="text" 
                          className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all placeholder:text-gray-300"
                          placeholder="AS APPEARS ON CARD"
                          value={cardForm.name}
                          onChange={(e) => setCardForm({ ...cardForm, name: e.target.value.toUpperCase() })}
                        />
                      </div>

                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-[#102C57] text-white py-5 rounded-2xl font-black uppercase tracking-widest mt-4 shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                      >
                        {isSubmitting ? 'Verifying Card...' : <><Check size={20} /> Link Secure Account</>}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.form 
                      key="upiForm"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      onSubmit={submitUPI}
                      className="flex flex-col gap-6"
                    >
                      <div className="form-group flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Universal Payment Interface (UPI ID)</label>
                        <div className="relative">
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all placeholder:text-gray-300"
                            placeholder="username@bankhandle"
                            value={upiValue}
                            onChange={(e) => setUpiValue(e.target.value.toLowerCase())}
                          />
                          <div className="absolute left-0 bottom-[-24px] text-[10px] text-gray-400 font-bold flex items-center gap-1">
                            <ShieldCheck size={10} /> BHIM-Verified Secure Gateway
                          </div>
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-[#102C57] text-white py-5 rounded-2xl font-black uppercase tracking-widest mt-12 shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                      >
                        {isSubmitting ? 'Linking...' : <><Smartphone size={20} /> Link UPI ID</>}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentsModule;
