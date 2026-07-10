import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import Checkout from './Checkout';

const Cart = () => {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount } = useCart();
  const [isVisible, setIsVisible] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      // Small delay to trigger CSS transition
      requestAnimationFrame(() => setIsVisible(true));
      document.body.style.overflow = 'hidden';
    } else {
      setIsVisible(false);
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(toggleCart, 300);
  };

  if (!isCartOpen) return isCheckoutOpen ? <Checkout isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} /> : null;

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          onClick={handleClose}
        />

        {/* Sidebar */}
        <div
          className={`relative w-full max-w-md h-full bg-black/80 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isVisible ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-white/10">
            <h2 className="text-xl font-semibold text-white">
              Bag
              {cartCount > 0 && <span className="text-gray ml-2 text-sm font-normal">({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>}
            </h2>
            <div className="flex items-center gap-4">
              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-blue text-sm hover:underline transition-all"
                >
                  Clear All
                </button>
              )}
              <button
                onClick={handleClose}
                className="text-gray-200 hover:text-white transition-colors text-2xl leading-none w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
              >
                &times;
              </button>
            </div>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="text-5xl mb-4 opacity-30">🛍️</div>
                <p className="text-gray text-lg font-medium">Your bag is empty</p>
                <p className="text-gray-100 text-sm mt-2">Items you add will appear here.</p>
                <button
                  onClick={handleClose}
                  className="mt-6 px-8 py-3 bg-blue rounded-full text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 transition-all hover:bg-white/[0.07]"
                >
                  {/* Color indicator */}
                  <div
                    className="w-14 h-14 rounded-xl flex-shrink-0"
                    style={{ backgroundColor: item.color || '#86868b' }}
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-sm truncate">{item.name}</h3>
                    <p className="text-gray text-xs mt-0.5">${item.price.toLocaleString()}</p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-full bg-white/10 text-white text-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                      >
                        −
                      </button>
                      <span className="text-white text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-full bg-white/10 text-white text-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <p className="text-white font-semibold text-sm">${(item.price * item.quantity).toLocaleString()}</p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray text-xs hover:text-red-400 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Totals */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray">Subtotal</span>
                <span className="text-white">${cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray">Estimated Tax</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-white/10">
                <span className="text-white">Total</span>
                <span className="text-white">${total.toFixed(2)}</span>
              </div>
              <button
                className="w-full bg-blue text-white py-4 rounded-full font-medium hover:opacity-90 transition-opacity mt-2 text-sm"
                onClick={() => setIsCheckoutOpen(true)}
              >
                Check Out
              </button>
            </div>
          )}
        </div>
      </div>

      <Checkout isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
};

export default Cart;
