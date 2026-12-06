'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { downloadInvoice } from '../../utils/pdfGenerator';
import toast, { Toaster } from 'react-hot-toast';
import Link from 'next/link';
import { purchase, trackDownloadInvoice } from '../../lib/fpixel';
import {
  CheckCircle2,
  Download,
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  User,
  Package,
  Truck,
} from 'lucide-react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const token = searchParams.get('token');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId && token) {
      const params = new URLSearchParams({
        id: orderId,
        token,
      });

      fetch(`/api/orders/getSingle?${params.toString()}`)
        .then(async (res) => {
          if (!res.ok) throw new Error('অর্ডার খুঁজে পাওয়া যায়নি');
          return res.json();
        })
        .then((data) => {
          if (data.success) {
            setOrder(data.data);
          } else {
            toast.error('ডাটা পাওয়া যায়নি');
          }
        })
        .catch((err) => {
          console.error(err);
          toast.error('অর্ডার লোড করতে সমস্যা হয়েছে');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [orderId, token]);

  useEffect(() => {
    if (order) {
      purchase(order);
    }
  }, [order]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center p-6">
        <div className="w-10 h-10 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="font-semibold text-stone-600">অর্ডার প্রসেস হচ্ছে...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center max-w-md w-full">
          <p className="text-rose-600 font-bold text-lg mb-4">অর্ডার খুঁজে পাওয়া যায়নি!</p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-stone-900 text-white rounded-xl text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>হোম পেজে ফিরুন</span>
          </Link>
        </div>
      </div>
    );
  }

  const trackHref = `/track?order=${encodeURIComponent(
    order._id || orderId || '',
  )}${token ? `&token=${encodeURIComponent(token)}` : ''}`;

  return (
    <div className="min-h-screen bg-[#FAF8F3] py-10 px-4 sm:px-6">
      <Toaster />
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-stone-200/80 overflow-hidden">
          {/* Header */}
          <div className="bg-[#132A1E] p-8 text-center text-white">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-400/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9 text-emerald-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">অভিনন্দন! অর্ডার সফল হয়েছে</h1>
            <p className="mt-2 text-emerald-100/80 text-sm sm:text-base">
              আপনার অর্ডারটি গ্রহণ করা হয়েছে। শীঘ্রই আমাদের প্রতিনিধি যোগাযোগ করবেন।
            </p>
          </div>

          {/* Summary Bar */}
          <div className="bg-[#FAF8F3] p-6 border-b border-stone-200/80">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div>
                <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider">
                  অর্ডার আইডি
                </p>
                <p className="font-mono font-bold text-stone-900 text-base sm:text-lg mt-0.5">
                  #{order.orderId || orderId}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider">
                  সর্বমোট বিল
                </p>
                <p className="font-bold text-2xl text-emerald-800 mt-0.5">৳{order.total}</p>
                {order.discount > 0 && (
                  <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                    কুপন ছাড় {order.coupon?.code ? `(${order.coupon.code})` : ''}: −৳
                    {Number(order.discount).toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  downloadInvoice(order);
                  trackDownloadInvoice(order);
                }}
                className="w-full py-3.5 px-5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>ইনভয়েস ডাউনলোড করুন</span>
              </button>
              <Link
                href="/"
                className="w-full py-3.5 px-5 bg-white border border-stone-200 hover:bg-stone-100 text-stone-800 rounded-xl font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>হোম পেজে ফিরুন</span>
              </Link>
            </div>

            <Link
              href={trackHref}
              className="mt-3 w-full py-3.5 px-5 bg-[#132A1E] hover:bg-emerald-800 text-white rounded-xl font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <Truck className="w-4 h-4 text-amber-300" />
              <span>অর্ডার লাইভ ট্র্যাক করুন</span>
            </Link>
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 space-y-7">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
                ডেলিভারি তথ্য
              </h3>
              <div className="bg-[#FAF8F3] rounded-2xl p-4 border border-stone-200/70 space-y-2 text-sm">
                <p className="flex items-center gap-2.5 text-stone-800 font-semibold">
                  <User className="w-4 h-4 text-stone-400" />
                  <span>{order.customer.name}</span>
                </p>
                <p className="flex items-center gap-2.5 text-stone-600">
                  <Phone className="w-4 h-4 text-stone-400" />
                  <span>{order.customer.phone}</span>
                </p>
                {order.customer.email && (
                  <p className="flex items-center gap-2.5 text-stone-600 break-all">
                    <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                    <span>{order.customer.email}</span>
                  </p>
                )}
                <p className="flex items-start gap-2.5 text-stone-600">
                  <MapPin className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                  <span>{order.customer.address}</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5" />
                <span>পণ্যসমূহ</span>
              </h3>
              <div className="divide-y divide-stone-100 border border-stone-200/80 rounded-2xl overflow-hidden">
                {order.products.map((p, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center px-4 py-3 text-sm bg-white"
                  >
                    <span className="font-medium text-stone-800">
                      {p.name}{' '}
                      <span className="text-stone-400 font-normal">× {p.quantity}</span>
                    </span>
                    <span className="font-bold text-stone-900">৳{p.price * p.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center text-stone-500 font-medium">
          লোডিং...
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
