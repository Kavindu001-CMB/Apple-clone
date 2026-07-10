import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const Checkout = ({ isOpen, onClose }) => {
  const { cartTotal, cartItems, clearCart, showToast } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setIsProcessing(false);
      requestAnimationFrame(() => setIsVisible(true));
      document.body.style.overflow = 'hidden';
    } else {
      setIsVisible(false);
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else if (step === 2) handleCheckout();
  };

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      showToast('Order placed successfully!');
      handleClose();
    }, 2000);
  };

  if (!isOpen && !isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleClose}
      />

      {/* Modal */}
      <div className={`relative w-full max-w-4xl bg-[#1d1d1f] rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'}`}>
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/10 z-10">
          <div 
            className="h-full bg-blue transition-all duration-500" 
            style={{ width: `${(step / 2) * 100}%` }}
          />
        </div>

        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Order Summary Sidebar */}
          <div className="w-full md:w-[40%] bg-black/40 p-8 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
            <h3 className="text-white font-semibold text-xl mb-6">Order Summary</h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 items-center bg-white/5 p-3 rounded-2xl border border-white/5">
                  <div className="w-14 h-14 rounded-xl flex-shrink-0" style={{ backgroundColor: item.color || '#86868b' }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{item.name}</p>
                    <p className="text-gray text-xs mt-1">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-white font-medium text-sm">
                    ${(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray">Subtotal</span>
                <span className="text-white">${cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray">Tax (8%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-3 border-t border-white/10">
                <span className="text-white">Total</span>
                <span className="text-white">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="w-full md:w-[60%] p-8 md:p-10 relative flex flex-col">
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-gray hover:text-white hover:bg-white/10 transition-colors z-10"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>

            <form onSubmit={handleNext} className="flex-1 flex flex-col">
              <div className="flex-1">
                {step === 1 ? (
                  <div className="space-y-6 transition-all duration-300">
                    <div>
                      <h2 className="text-3xl font-semibold text-white tracking-tight">Checkout</h2>
                      <p className="text-gray text-sm mt-2">Please enter your shipping details below.</p>
                    </div>
                    <div className="space-y-4 pt-4">
                      <div>
                        <label className="block text-xs font-medium text-gray mb-1.5 ml-1">Email Address</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="name@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm" />
                      </div>
                      <div className="flex gap-4">
                        <div className="w-1/2">
                          <label className="block text-xs font-medium text-gray mb-1.5 ml-1">First Name</label>
                          <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="John" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm" />
                        </div>
                        <div className="w-1/2">
                          <label className="block text-xs font-medium text-gray mb-1.5 ml-1">Last Name</label>
                          <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray mb-1.5 ml-1">Street Address</label>
                        <input required type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="123 Apple Park Way" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm" />
                      </div>
                      <div className="flex gap-4">
                        <div className="w-1/2">
                          <label className="block text-xs font-medium text-gray mb-1.5 ml-1">City</label>
                          <input required type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="Cupertino" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm" />
                        </div>
                        <div className="w-1/2">
                          <label className="block text-xs font-medium text-gray mb-1.5 ml-1">ZIP Code</label>
                          <input required type="text" name="zip" value={formData.zip} onChange={handleInputChange} placeholder="95014" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 transition-all duration-300">
                    <div>
                      <h2 className="text-3xl font-semibold text-white tracking-tight">Payment</h2>
                      <p className="text-gray text-sm mt-2">All transactions are secure and encrypted.</p>
                    </div>
                    <div className="space-y-4 pt-4">
                      <div>
                        <label className="block text-xs font-medium text-gray mb-1.5 ml-1">Card Number</label>
                        <div className="relative">
                          <input required type="text" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} placeholder="0000 0000 0000 0000" maxLength="19" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm font-mono tracking-widest" />
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1.5">
                            <div className="w-8 h-5 bg-white/20 rounded"></div>
                            <div className="w-8 h-5 bg-white/20 rounded"></div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-1/2">
                          <label className="block text-xs font-medium text-gray mb-1.5 ml-1">Expiry Date</label>
                          <input required type="text" name="expiry" value={formData.expiry} onChange={handleInputChange} placeholder="MM/YY" maxLength="5" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm font-mono" />
                        </div>
                        <div className="w-1/2">
                          <label className="block text-xs font-medium text-gray mb-1.5 ml-1">Security Code</label>
                          <input required type="text" name="cvv" value={formData.cvv} onChange={handleInputChange} placeholder="CVV" maxLength="4" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder:text-gray-200 focus:outline-none focus:border-blue transition-colors text-sm font-mono" />
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue/10 border border-blue/20 rounded-2xl p-4 flex gap-3 mt-6">
                      <svg className="text-blue flex-shrink-0 mt-0.5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      </svg>
                      <p className="text-xs text-blue/80 leading-relaxed">
                        Payments are processed securely. Your credit card information is encrypted and will not be stored on our servers.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-10 flex gap-4 pt-6 border-t border-white/10">
                {step === 2 && (
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10 text-sm"
                    disabled={isProcessing}
                  >
                    Back
                  </button>
                )}
                <button 
                  type="submit" 
                  disabled={isProcessing}
                  className="flex-1 bg-blue text-white py-4 rounded-full font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2 relative overflow-hidden text-sm"
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : step === 1 ? (
                    'Continue to Payment'
                  ) : (
                    `Pay $${total.toFixed(2)}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
