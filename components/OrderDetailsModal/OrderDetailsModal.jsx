'use client';

import { useEffect } from 'react';
import { X, User, Phone, MapPin, CreditCard, Package, Clock } from 'lucide-react';

export default function OrderDetailsModal({ order, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!order) return null;

  const { customer, products, subtotal, total, shipping, orderDate, _id, orderId } = order;
  const displayOrderId = orderId || _id?.$oid || _id?.toString() || 'N/A';

  const formatDate = (date) => {
    if (!date) return 'N/A';
    try {
      return new Date(date).toLocaleString('bn-BD', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'N/A';
    }
  };

  return (
    <div
      className="fixed inset-0 bg-slate-950/60 z-[100] flex items-center justify-center p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-lg font-bold text-slate-900">অর্ডার ডিটেইলস</h2>
            <p className="text-xs text-orange-600 font-mono font-semibold mt-0.5">
              #{displayOrderId}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                কাস্টমার তথ্য
              </h4>
              <p className="text-slate-900 font-bold text-base flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span>{customer?.name || 'N/A'}</span>
              </p>
              <p className="text-slate-600 text-sm flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{customer?.phone || 'N/A'}</span>
              </p>
              <p className="text-slate-600 text-sm flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{customer?.address || 'N/A'}</span>
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                পেমেন্ট ও সময়
              </h4>
              <p className="text-slate-900 font-semibold text-sm flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>{customer?.paymentMethod || 'ক্যাশ অন ডেলিভারি'}</span>
              </p>
              <p className="text-slate-500 text-xs flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{formatDate(orderDate)}</span>
              </p>
              {customer?.note && (
                <p className="text-slate-600 text-xs italic pt-1">নোট: {customer.note}</p>
              )}
            </div>
          </div>

          {/* Products */}
          <div className="border border-slate-200/80 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5" />
                <span>পণ্যসমূহ</span>
              </h4>
              <span className="text-xs font-semibold text-slate-500">
                {products?.length || 0} টি
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {products?.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white">
                  <img
                    src={item.image || '/placeholder.svg'}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 text-sm truncate">{item.name}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-500 mt-1">
                      {item.weight && <span>ওজন: {item.weight}</span>}
                      <span>পরিমাণ: {item.quantity || 1}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-emerald-700 text-sm">
                      ৳{((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      ৳{item.price} × {item.quantity || 1}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>সাবটোটাল</span>
              <span className="font-semibold">৳{subtotal?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>ডেলিভারি চার্জ</span>
              <span className="font-semibold">৳{shipping?.toLocaleString() || 0}</span>
            </div>
            <div className="flex justify-between text-slate-900 font-bold text-base pt-2 border-t border-slate-200">
              <span>মোট</span>
              <span className="text-emerald-700">৳{total?.toLocaleString() || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
