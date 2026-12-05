'use client';

import { addToCart, trackCustom } from '../lib/fpixel';
import { ShoppingCart, Plus, Minus, X, Check } from 'lucide-react';

export default function OrderSummary({
  selectedProducts,
  toggleProduct,
  updateQuantity,
  subtotal,
  shipping,
  total,
}) {
  const handleQuantityUpdate = (product, change) => {
    updateQuantity(product._id, change);
    if (change > 0) {
      addToCart(product);
    }
  };

  const handleRemoveProduct = (product) => {
    toggleProduct(product);
    trackCustom('RemoveFromCart', {
      content_name: product.name,
      content_ids: [product._id],
      value: product.price,
      currency: 'BDT',
    });
  };

  return (
    <div className="bg-[#FAF8F3] rounded-2xl border border-stone-200/80 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-white border-b border-stone-200/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-600">
            <ShoppingCart className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-base">অর্ডার সামারি</h3>
            <p className="text-xs text-stone-500">{selectedProducts.length} টি পণ্য কার্টে আছে</p>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="p-4 sm:p-5 max-h-[380px] overflow-y-auto space-y-3">
        {selectedProducts.length === 0 ? (
          <div className="py-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-white border border-stone-200 flex items-center justify-center mx-auto mb-3 text-stone-400">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <p className="font-bold text-stone-700">আপনার কার্ট খালি</p>
            <p className="text-xs text-stone-500 mt-1">
              উপরের তালিকা থেকে পছন্দের আম সিলেক্ট করুন
            </p>
              উপরের তালিকা থেকে পছন্দের আম সিলেক্ট করুন
            </p>
          </div>
        ) : (
          selectedProducts.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-xl p-3.5 border border-stone-200/80 flex gap-3.5"
            >
              <img
                src={p.image || '/placeholder.svg'}
                alt={p.name}
                className="w-16 h-16 rounded-lg object-cover border border-stone-100 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-bold text-stone-900 text-sm truncate">{p.name}</h4>
                    <p className="text-xs text-stone-500 mt-0.5">৳{p.price} / পিস</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveProduct(p)}
                    aria-label="Remove item"
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="inline-flex items-center border border-stone-200 rounded-lg bg-[#FAF8F3]">
                    <button
                      type="button"
                      onClick={() => handleQuantityUpdate(p, -1)}
                      disabled={p.quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-200/60 disabled:opacity-40 rounded-l-lg transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-stone-900">
                      {p.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityUpdate(p, 1)}
                      aria-label="Increase quantity"
                      className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-200/60 rounded-r-lg transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <span className="font-bold text-sm text-stone-900">
                    ৳{p.price * p.quantity}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Totals */}
      {selectedProducts.length > 0 && (
        <div className="p-5 bg-white border-t border-stone-200/80 space-y-2.5">
          <div className="flex justify-between text-sm text-stone-600">
            <span>সাবটোটাল</span>
            <span className="font-semibold text-stone-900">৳{subtotal}</span>
          </div>
          <div className="flex justify-between text-sm text-stone-600">
            <span>ডেলিভারি চার্জ</span>
            <span className="font-semibold text-emerald-700 inline-flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> ৳{shipping}
            </span>
          </div>
          <div className="pt-3 border-t border-stone-200 flex justify-between items-center">
            <span className="font-bold text-stone-900 text-base">সর্বমোট</span>
            <span className="text-2xl font-bold text-emerald-800">৳{total}</span>
          </div>
        </div>
      )}
    </div>
  );
}
