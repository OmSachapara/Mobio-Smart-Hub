import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Undo2, Truck, CheckCircle, RefreshCcw, X, ChevronRight, AlertCircle, Trash2 } from 'lucide-react';

const ReturnsModule = ({ user, orders, returns, onSaveReturn, onDeleteReturn }) => {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1); // 1: Select Product, 2: Reason & Details
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [returnForm, setReturnForm] = useState({
    reason: 'Defective/Damaged',
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const steps = ['Requested', 'In-Transit', 'Inspected', 'Refunded'];
  
  const getStatusIndex = (status) => {
    const s = status.toLowerCase();
    if (s === 'requested') return 0;
    if (s === 'in-transit') return 1;
    if (s === 'inspected') return 2;
    if (s === 'refunded') return 3;
    return 0;
  };

  // Filter for products from delivered orders
  const deliveredProducts = orders
    .filter(order => order.status?.toLowerCase() === 'delivered' || order.isDelivered)
    .flatMap(order => order.orderItems.map(item => ({
      ...item,
      orderId: order._id,
      paymentMethod: order.paymentMethod,
      totalPrice: order.totalPrice
    })));

  const handleInitiate = () => {
    setShowModal(true);
    setStep(1);
    setSelectedProduct(null);
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setStep(2);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const success = await onSaveReturn({
      orderId: selectedProduct.orderId,
      productName: selectedProduct.name,
      image: selectedProduct.image,
      reason: returnForm.reason,
      description: returnForm.description,
      amount: selectedProduct.price,
      paymentMethod: selectedProduct.paymentMethod
    });

    if (success) {
      setShowModal(false);
      setReturnForm({ reason: 'Defective/Damaged', description: '' });
    }
    setSubmitting(false);
  };

  return (
    <div className="returns-module profile-module-standard">
      <div className="module-header">
        <div>
          <h2 className="text-2xl font-extrabold text-[#102C57]">Returns & Refunds</h2>
          <p className="text-sm text-gray-500">Systematic tracking for your peace of mind.</p>
        </div>
        <button 
          className="btn btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl shadow-lg transition-all hover:scale-105"
          onClick={handleInitiate}
        >
          <Undo2 size={18} /> Initiate a Return
        </button>
      </div>

      <div className="returns-list mt-8">
        {returns.map((ret) => {
          const currentStep = getStatusIndex(ret.status);
          
          return (
            <motion.div 
              key={ret.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="return-card-premium mb-6"
            >
              <div className="return-header-v2">
                <div className="flex items-center gap-3">
                  <span className="return-id-badge">#{ret.id.split('-')[1]?.slice(-6) || ret.id}</span>
                  <span className="return-date-v2">Requested on {new Date(ret.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-[#102C57] font-bold text-xs uppercase tracking-tighter opacity-60">
                   <Truck size={14} /> Tracking ID: MSH-RET-{ret.id.slice(-4)}
                </div>
              </div>

              {/* Systematic Progress Tracker */}
              <div className="return-tracker-container">
                <div className="stepper-line">
                  <div 
                    className="stepper-progress" 
                    style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                  />
                </div>
                <div className="return-stepper">
                  {steps.map((label, index) => (
                    <div 
                      key={label} 
                      className={`step-item ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                    >
                      <div className="step-circle">
                        {index < currentStep ? <CheckCircle size={16} /> : (index + 1)}
                      </div>
                      <span className="step-label">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="return-info-grid">
                <div className="product-row-compact">
                  <img 
                    src={ret.image} 
                    alt={ret.productName} 
                    className="product-thumb-v2" 
                    onError={(e) => { e.target.src = 'https://placehold.co/100x100/102C57/DAC0A3?text=Device'; }}
                  />
                  <div className="product-details-mini">
                    <h4>{ret.productName}</h4>
                    <p className="order-link-v2">Associated with Order <span className="font-bold underline">#{ret.orderId?.slice(-8)}</span></p>
                    <span className="reason-tag">"{ret.reason}"</span>
                  </div>
                </div>

                <div className="refund-info-box">
                  <span className="refund-label">Estimated Refund</span>
                  <p className="refund-amount-value">₹{ret.amount?.toLocaleString('en-IN')}</p>
                  <p className="refund-method-v2">To {ret.paymentMethod || 'Original Mode'}</p>
                  <div className="flex gap-2 mt-auto">
                    <button className="history-action-btn flex-1">
                      <RefreshCcw size={14} /> Status Log
                    </button>
                    <button 
                      className="history-action-btn flex items-center justify-center p-2 text-red-500 hover:bg-red-50 hover:border-red-500 transition-all"
                      onClick={() => onDeleteReturn(ret.id, ret.ticketId)}
                      title="Cancel Return Request"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {returns.length === 0 && (
          <div className="empty-state">
            <Undo2 size={64} className="empty-icon text-[#102C57] opacity-20" />
            <h3 className="text-3xl font-black text-[#102C57]">No Returns Active</h3>
            <p className="text-gray-500">Your return requests will appear here once initiated.</p>
          </div>
        )}
      </div>

      {/* ── Initiate Return Modal ── */}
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
              className="relative bg-white w-full max-w-[540px] rounded-[32px] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8 pb-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-[#102C57] rounded-xl flex items-center justify-center">
                    <Undo2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#102C57]">Initiate Return</h3>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Step {step} of 2</p>
                  </div>
                </div>
                <button 
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  onClick={() => setShowModal(false)}
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <div className="p-8">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="select-product-step"
                  >
                    <h4 className="text-sm font-black text-[#102C57] mb-4">SELECT ELIGIBLE PRODUCT</h4>
                    <div className="delivered-list max-h-[350px] overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-3">
                      {deliveredProducts.length === 0 ? (
                        <div className="p-10 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                          <AlertCircle className="mx-auto mb-3 text-gray-300" size={32} />
                          <p className="text-gray-400 text-sm font-bold">No delivered products found for return.</p>
                        </div>
                      ) : (
                        deliveredProducts.map((prod, i) => (
                          <div 
                            key={`${prod.orderId}-${i}`}
                            className="eligible-prod-card p-3 border border-gray-100 rounded-2xl flex items-center gap-4 hover:border-blue-200 hover:bg-blue-50/30 cursor-pointer transition-all group"
                            onClick={() => handleProductSelect(prod)}
                          >
                            <img src={prod.image} alt={prod.name} className="w-14 h-14 object-contain bg-white rounded-xl shadow-sm" />
                            <div className="flex-1">
                              <h5 className="text-sm font-bold text-gray-800 line-clamp-1">{prod.name}</h5>
                              <p className="text-[10px] text-gray-400 font-bold">ORDER: #{prod.orderId.slice(-8)}</p>
                            </div>
                            <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-500" />
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}

                {step === 2 && selectedProduct && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="return-details-step flex flex-col gap-6"
                  >
                    <div className="selected-summary flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
                      <img src={selectedProduct.image} className="w-12 h-12 object-contain" />
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase">Selected Item</p>
                        <h5 className="text-sm font-bold text-[#102C57]">{selectedProduct.name}</h5>
                      </div>
                      <button className="ml-auto text-xs font-bold text-blue-600" onClick={() => setStep(1)}>Change</button>
                    </div>

                    <div className="form-group flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Reason for Return</label>
                       <select 
                         className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all"
                         value={returnForm.reason}
                         onChange={(e) => setReturnForm({...returnForm, reason: e.target.value})}
                       >
                         <option>Defective/Damaged</option>
                         <option>Wrong Item Received</option>
                         <option>Product not as described</option>
                         <option>Performance Issues</option>
                         <option>Better Price Available</option>
                         <option>Changed My Mind</option>
                       </select>
                    </div>

                    <div className="form-group flex flex-col gap-2">
                       <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Additional Details</label>
                       <textarea 
                         className="w-full bg-gray-50 border-2 border-gray-50 focus:border-[#102C57] focus:bg-white rounded-2xl p-4 font-bold outline-none transition-all min-h-[100px]"
                         placeholder="Explain why you want to return this product..."
                         value={returnForm.description}
                         onChange={(e) => setReturnForm({...returnForm, description: e.target.value})}
                       />
                    </div>

                    <button 
                      className="w-full bg-[#102C57] text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                      onClick={handleSubmit}
                      disabled={submitting}
                    >
                      {submitting ? 'Processing...' : 'Submit Resolution Request'}
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReturnsModule;
