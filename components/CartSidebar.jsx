'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useCartStore } from '../app/store/cardStore';
import { addToCart, trackCustom } from '../lib/fpixel';
import { orderSchema } from '../lib/schemas';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  User,
  Phone,
  MapPin,
  Truck,
  Check,
  ArrowRight,
  Banknote,
} from 'lucide-react';

export default function CartSidebar() {
  const router = useRouter();
  const {
    items,
    isCartOpen,
    closeCart,
    updateDelta,
    removeItem,
    addItem,
    clearCart,
  } = useCartStore();

  const [shippingLocation, setShippingLocation] = useState('inside');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quickProducts, setQuickProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    if (isCartOpen && items.length === 0 && quickProducts.length === 0) {
      fetch('/api/products/get')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.data)) {
            setQuickProducts(data.data.slice(0, 4));
          }
        })
        .catch(() => {});
    }
  }, [isCartOpen, items.length, quickProducts.length]);

  const subtotal = items.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const shipping = shippingLocation === 'inside' ? 60 : 100;
  const total = subtotal + shipping;

  const handleQuantityChange = (product, delta) => {
    updateDelta(product._id, delta);
    if (delta > 0) {
      addToCart({
        id: product._id,
        name: product.name,
        price: product.price,
      });
    }
  };

  const handleRemove = (product) => {
    removeItem(product._id);
    trackCustom('RemoveFromCart', {
      content_name: product.name,
      content_ids: [product._id],
      value: product.price,
      currency: 'BDT',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      return toast.error('অনুগ্রহ করে অন্তত একটি পণ্য কার্টে যোগ করুন');
    }

    const orderData = {
      customer: formData,
      products: items,
      total,
      shipping,
      shippingLocation,
    };

    const validation = orderSchema.safeParse(orderData);
    if (!validation.success) {
      return toast.error(
        'ভ্যালিডেশন এরর: ' + validation.error.errors.map((err) => err.message).join(', '),
      );
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/orders/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      });
      const result = await res.json();

      if (result.success) {
        toast.success('অর্ডার সফল হয়েছে!');
        clearCart();
        closeCart();
        const params = new URLSearchParams({
          orderId: result.id,
          token: result.orderAccessToken,
        });
        router.push(`/order-success?${params.toString()}`);
      } else {
        toast.error('সমস্যা: ' + (result.message || 'অর্ডার সম্পন্ন হয়নি'));
        setIsSubmitting(false);
      }
    } catch {
      toast.error('অর্ডার পাঠাতে সমস্যা হয়েছে');
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/55 backdrop-blur-xs"
        onClick={closeCart}
      />

      {/* Slide-over Sidebar */}
      <aside
        aria-label="Shopping Cart and Order Form"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FAF8F3] border-l border-stone-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="h-16 px-5 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-600">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-base leading-tight">
                কার্ট ও অর্ডার ফর্ম
              </h2>
              <p className="text-xs text-stone-500">
                {items.length} টি পণ্য নির্বাচিত
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart sidebar"
            className="w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-500 hover:text-stone-900 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body: Cart Items + Order Form */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Cart Items */}
          {items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200/80 p-5 text-center space-y-4">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-2.5 text-stone-400">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <p className="font-bold text-stone-800 text-sm">আপনার কার্ট বর্তমানে খালি</p>
                <p className="text-xs text-stone-500 mt-1">
                  নিচ থেকে সরাসরি পছন্দের আম কার্টে যোগ করুন
                </p>
              </div>

              {quickProducts.length > 0 && (
                <div className="space-y-2 text-left pt-2 border-t border-stone-100">
                  {quickProducts.map((p) => (
                    <div
                      key={p._id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#FAF8F3] border border-stone-200/70"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={p.image || '/placeholder.svg'}
                          alt={p.name}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-stone-900 truncate">{p.name}</p>
                          <p className="text-xs font-semibold text-emerald-700">৳{p.price}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addItem(p);
                          addToCart({ id: p._id, name: p.name, price: p.price });
                        }}
                        className="px-3 py-1.5 bg-[#132A1E] hover:bg-orange-600 text-white text-xs font-semibold rounded-lg shrink-0 transition-colors cursor-pointer"
                      >
                        + যোগ করুন
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {items.map((p) => (
                <div
                  key={p._id}
                  className="bg-white rounded-2xl p-3.5 border border-stone-200/80 flex gap-3"
                >
                  <img
                    src={p.image || '/placeholder.svg'}
                    alt={p.name}
                    className="w-14 h-14 rounded-xl object-cover border border-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-bold text-stone-900 text-sm truncate">{p.name}</h3>
                        <p className="text-xs text-stone-500">৳{p.price} / পিস</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(p)}
                        aria-label="Remove item"
                        className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center border border-stone-200 rounded-lg bg-[#FAF8F3]">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(p, -1)}
                          disabled={p.quantity <= 1}
                          className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-200/60 disabled:opacity-40 rounded-l-lg cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-stone-900">
                          {p.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(p, 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-200/60 rounded-r-lg cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-bold text-sm text-emerald-800">
                        ৳{p.price * p.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Billing Form Inside Sidebar */}
          <form id="sidebar-order-form" onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200/80 p-4 space-y-3.5">
              <h3 className="font-bold text-stone-900 text-sm border-b border-stone-100 pb-2.5">
                ডেলিভারি তথ্য দিন
              </h3>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  আপনার নাম <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    className="w-full pl-9 pr-3 py-2.5 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                    placeholder="সম্পূর্ণ নাম লিখুন"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  মোবাইল নম্বর <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    className="w-full pl-9 pr-3 py-2.5 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                    placeholder="01XXXXXXXXX"
                    maxLength={11}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  সম্পূর্ণ ঠিকানা <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <textarea
                    className="w-full pl-9 pr-3 py-2.5 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none resize-none"
                    placeholder="বাসা নং, রোড, এলাকা, জেলা"
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Delivery Zone */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  ডেলিভারি এলাকা <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShippingLocation('inside')}
                    className={`p-3 text-left border-2 rounded-xl transition-all cursor-pointer ${
                      shippingLocation === 'inside'
                        ? 'border-emerald-600 bg-emerald-50/50'
                        : 'border-stone-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-900">ঢাকার ভিতরে</span>
                      {shippingLocation === 'inside' && (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      )}
                    </div>
                    <p className="text-xs font-bold text-emerald-700 mt-0.5">৳৬০</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingLocation('outside')}
                    className={`p-3 text-left border-2 rounded-xl transition-all cursor-pointer ${
                      shippingLocation === 'outside'
                        ? 'border-emerald-600 bg-emerald-50/50'
                        : 'border-stone-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-900">ঢাকার বাইরে</span>
                      {shippingLocation === 'outside' && (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      )}
                    </div>
                    <p className="text-xs font-bold text-emerald-700 mt-0.5">৳১০০</p>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70 text-xs text-emerald-900 font-medium">
                <Banknote className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>ক্যাশ অন ডেলিভারি — হাতে পেয়ে টাকা পরিশোধ</span>
              </div>
            </div>
          </form>
        </div>

        {/* Sticky Footer Totals & Submit */}
        <div className="p-4 sm:p-5 bg-white border-t border-stone-200 space-y-3 shrink-0">
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex justify-between text-stone-600">
              <span>সাবটোটাল</span>
              <span className="font-semibold text-stone-900">৳{subtotal}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span className="inline-flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-emerald-700" /> ডেলিভারি চার্জ
              </span>
              <span className="font-semibold text-emerald-700">৳{shipping}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-stone-100">
              <span className="font-bold text-stone-900 text-sm sm:text-base">সর্বমোট বিল</span>
              <span className="text-xl font-bold text-emerald-800">৳{total}</span>
            </div>
          </div>

          <button
            type="submit"
            form="sidebar-order-form"
            disabled={isSubmitting || items.length === 0}
            className="w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>অর্ডার প্রসেস হচ্ছে...</span>
              </>
            ) : (
              <>
                <span>অর্ডার কনফার্ম করুন</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
