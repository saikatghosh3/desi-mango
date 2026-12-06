'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Clock,
  Copy,
  Leaf,
  Loader2,
  Mail,
  MapPin,
  PackageCheck,
  PackageSearch,
  Phone,
  Search,
  ShieldCheck,
  Truck,
  User,
  XCircle,
} from 'lucide-react';
import {
  TRACKING_STEPS,
  getOrderStatusMeta,
  getTimelineStatusDates,
} from '../../lib/orderStatus';

const STEP_ICONS = {
  pending: Clock,
  confirmed: CheckCircle2,
  processing: PackageSearch,
  shipped: Truck,
  out_for_delivery: Truck,
  delivered: PackageCheck,
};

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-sky-50 text-sky-700 border-sky-200',
  processing: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  shipped: 'bg-violet-50 text-violet-700 border-violet-200',
  out_for_delivery: 'bg-orange-50 text-orange-700 border-orange-200',
  delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

const statusStyle = (status) => STATUS_STYLES[status] || STATUS_STYLES.pending;

const formatDate = (value) => {
  if (!value) return '';
  try {
    return new Date(value).toLocaleString('bn-BD', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

const cleanPhone = (value = '') => value.replace(/\D/g, '').slice(0, 11);

export default function TrackClient() {
  const searchParams = useSearchParams();
  const queryOrder = searchParams.get('order') || '';
  const queryToken = searchParams.get('token') || '';
  const queryPhone = searchParams.get('phone') || '';

  const [orderKey, setOrderKey] = useState(queryOrder);
  const [phone, setPhone] = useState(cleanPhone(queryPhone));
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const runTrack = useCallback(async ({ order, phone: phoneValue, token }) => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({ order });
      if (token) params.set('token', token);
      if (phoneValue) params.set('phone', phoneValue);

      const res = await fetch(`/api/track?${params.toString()}`, { cache: 'no-store' });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || 'অর্ডার খুঁজে পাওয়া যায়নি');
      }

      setResult(data.data);
      setOrderKey(data.data.orderId || order);
    } catch (err) {
      setResult(null);
      setError(err.message || 'অর্ডার খুঁজে পাওয়া যায়নি');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (queryOrder && (queryToken || queryPhone)) {
      runTrack({ order: queryOrder, token: queryToken, phone: cleanPhone(queryPhone) });
    }
  }, [queryOrder, queryToken, queryPhone, runTrack]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedOrder = orderKey.trim();

    if (!trimmedOrder) {
      setError('অর্ডার আইডি দিন');
      return;
    }

    if (!/^01[3-9]\d{8}$/.test(phone)) {
      setError('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন');
      return;
    }

    runTrack({ order: trimmedOrder, phone });
  };

  const handleCopy = async () => {
    if (!result?.courier?.trackingCode) return;
    try {
      await navigator.clipboard.writeText(result.courier.trackingCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError('');
    setOrderKey('');
    setPhone('');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-stone-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-xl border-b border-stone-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl bg-[#132A1E] flex items-center justify-center ring-1 ring-amber-500/40">
              <Leaf className="w-4 h-4 text-amber-400" strokeWidth={1.75} />
            </span>
            <span className="text-lg font-bold tracking-tight text-stone-900">
              দেশি <span className="text-orange-600">আম</span>
            </span>
          </Link>
          <a
            href="tel:+8801851121472"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-orange-600 transition-colors"
          >
            <Phone className="w-4 h-4 text-emerald-700" />
            <span className="hidden sm:inline">হটলাইন:</span> +880 1851-121472
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#132A1E] text-white">
        <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-amber-400/10 blur-2xl" />
        <div className="absolute -bottom-20 left-1/4 w-64 h-64 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            নিরাপদ অর্ডার ট্র্যাকিং
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            আপনার অর্ডার কোথায়, জেনে নিন
          </h1>
          <p className="mt-2 text-sm sm:text-base text-emerald-100/80 max-w-2xl">
            অর্ডার আইডি ও মোবাইল নম্বর দিয়ে অর্ডারের সর্বশেষ অবস্থা, ডেলিভারি আপডেট ও কুরিয়ার
            ট্র্যাকিং কোড দেখুন।
          </p>
        </div>
      </section>

      {/* Lookup form */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-stone-200/80 shadow-lg shadow-stone-900/5 p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">
                অর্ডার আইডি <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={orderKey}
                  onChange={(event) => setOrderKey(event.target.value)}
                  placeholder="যেমন: 12 অথবা #12"
                  className="w-full pl-9 pr-3 py-2.5 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">
                মোবাইল নম্বর <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={phone}
                  onChange={(event) => setPhone(cleanPhone(event.target.value))}
                  inputMode="numeric"
                  placeholder="01XXXXXXXXX"
                  maxLength={11}
                  className="w-full pl-9 pr-3 py-2.5 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-stone-500 leading-relaxed">
              অর্ডার কনফার্মেশন এসএমএসে পাওয়া অর্ডার আইডি ব্যবহার করুন।
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>খোঁজা হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>ট্র্যাক করুন</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
              {error}
            </p>
          )}
        </form>
      </section>

      {/* Result */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {loading && !result && (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-12 flex flex-col items-center justify-center gap-3 text-stone-500">
            <Loader2 className="w-6 h-6 animate-spin text-orange-600" />
            <p className="text-sm font-medium">অর্ডারের সর্বশেষ অবস্থা আনা হচ্ছে...</p>
          </div>
        )}

        {!loading && !result && (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-8 sm:p-10 text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto text-orange-600">
              <PackageSearch className="w-7 h-7" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-stone-900">অর্ডার ট্র্যাক করতে প্রস্তুত</h2>
            <p className="mt-1 text-sm text-stone-500 max-w-md mx-auto">
              উপরের ফর্মে অর্ডার আইডি ও মোবাইল নম্বর দিয়ে ট্র্যাক করুন। সমস্যা হলে আমাদের হটলাইনে
              কল করুন।
            </p>
          </div>
        )}

        {result && <TrackResult result={result} onReset={handleReset} onCopy={handleCopy} copied={copied} />}
      </section>

      <footer className="border-t border-stone-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} দেশি আম। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              হোম
            </Link>
            <Link href="/privacy-policy" className="hover:text-orange-600 transition-colors">
              প্রাইভেসি পলিসি
            </Link>
            <Link href="/terms" className="hover:text-orange-600 transition-colors">
              শর্তাবলী
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TrackResult({ result, onReset, onCopy, copied }) {
  const meta = getOrderStatusMeta(result.status);
  const dates = getTimelineStatusDates(result.timeline);
  const currentIndex = TRACKING_STEPS.indexOf(result.status);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
        <div className="p-5 sm:p-6 bg-[#FAF8F3] border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              অর্ডার আইডি
            </p>
            <p className="font-mono text-lg font-bold text-stone-900">#{result.orderId}</p>
            {result.createdAt && (
              <p className="mt-0.5 text-xs text-stone-500">
                অর্ডার হয়েছে: {formatDate(result.createdAt)}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${statusStyle(
                result.status,
              )}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {meta.label}
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              নতুন করে ট্র্যাক
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {result.isCancelled ? (
            <div className="flex items-start gap-3 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3.5">
              <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-rose-800">এই অর্ডারটি বাতিল করা হয়েছে</p>
                <p className="text-xs text-rose-700 mt-0.5">
                  বিস্তারিত জানতে আমাদের হটলাইনে যোগাযোগ করুন।
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                {TRACKING_STEPS.map((step, index) => {
                  const stepMeta = getOrderStatusMeta(step);
                  const Icon = STEP_ICONS[step] || Clock;
                  const isDone = currentIndex >= 0 && index < currentIndex;
                  const isActive = index === currentIndex;
                  const date = dates[step];

                  return (
                    <div key={step} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                            isActive
                              ? 'bg-orange-600 border-orange-600 text-white'
                              : isDone || index <= currentIndex
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                                : 'bg-stone-50 border-stone-200 text-stone-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        {index < TRACKING_STEPS.length - 1 && (
                          <span
                            className={`hidden lg:block w-0.5 h-4 mt-1 ${
                              index < currentIndex ? 'bg-emerald-400' : 'bg-stone-200'
                            }`}
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-bold ${
                            isActive ? 'text-orange-700' : 'text-stone-900'
                          }`}
                        >
                          {stepMeta.label}
                        </p>
                        <p className="text-xs text-stone-500 mt-0.5">{stepMeta.description}</p>
                        {date && (
                          <p className="text-[11px] font-medium text-emerald-700 mt-1">
                            {formatDate(date)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {result.timeline?.length > 0 && (
            <div className="mt-6 pt-5 border-t border-stone-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
                আপডেট হিস্ট্রি
              </h3>
              <ol className="space-y-3">
                {[...result.timeline].reverse().map((entry, index) => {
                  const entryMeta = getOrderStatusMeta(entry.status);
                  return (
                    <li key={`${entry.status}-${index}`} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-stone-800">{entryMeta.label}</p>
                        <p className="text-[11px] text-stone-500">{formatDate(entry.at)}</p>
                        {entry.note && (
                          <p className="text-xs text-stone-500 mt-0.5">{entry.note}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {result.courier?.trackingCode && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#132A1E] text-white px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-amber-400" />
                <div>
                  <p className="text-[11px] text-emerald-200/70 font-medium">কুরিয়ার ট্র্যাকিং কোড</p>
                  <p className="font-mono text-sm font-bold">{result.courier.trackingCode}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'কপি হয়েছে' : 'কপি করুন'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Customer + products */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
              ডেলিভারি তথ্য
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="flex items-center gap-2.5 font-semibold text-stone-900">
                <User className="w-4 h-4 text-stone-400" />
                {result.customer.name || 'N/A'}
              </p>
              <p className="flex items-center gap-2.5 text-stone-600">
                <Phone className="w-4 h-4 text-stone-400" />
                {result.customer.phone || 'N/A'}
              </p>
              {result.customer.email && (
                <p className="flex items-center gap-2.5 text-stone-600">
                  <Mail className="w-4 h-4 text-stone-400" />
                  {result.customer.email}
                </p>
              )}
              <p className="flex items-start gap-2.5 text-stone-600">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                <span>{result.customer.address || 'N/A'}</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200/80 p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
              পেমেন্ট সারাংশ
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>সাবটোটাল</span>
                <span className="font-semibold text-stone-900">৳{result.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>ডেলিভারি চার্জ</span>
                <span className="font-semibold text-emerald-700">
                  ৳{result.shipping.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-stone-100">
                <span className="font-bold text-stone-900">সর্বমোট</span>
                <span className="font-bold text-emerald-800 text-base">
                  ৳{result.total.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 pt-1">ক্যাশ অন ডেলিভারি (COD)</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden h-full">
            <div className="px-5 py-3.5 bg-[#FAF8F3] border-b border-stone-200/80 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                পণ্যসমূহ
              </h3>
              <span className="text-xs font-semibold text-stone-500">
                {result.products.length} টি
              </span>
            </div>
            <div className="divide-y divide-stone-100">
              {result.products.map((product, index) => (
                <div key={`${product.name}-${index}`} className="flex items-center gap-3 p-4">
                  <img
                    src={product.image || '/placeholder.svg'}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-stone-900 truncate">{product.name}</p>
                    <p className="text-xs text-stone-500">
                      ৳{product.price.toLocaleString()} × {product.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-stone-900 shrink-0">
                    ৳{product.lineTotal.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Support */}
      <div className="bg-[#132A1E] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-white">অর্ডার নিয়ে কোনো প্রশ্ন আছে?</p>
          <p className="text-xs text-emerald-100/70 mt-0.5">
            আমাদের সাপোর্ট টিম সকাল ৯টা থেকে রাত ৯টা পর্যন্ত পাশে আছে।
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="tel:+8801851121472"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-sm font-bold transition-colors"
          >
            <Phone className="w-4 h-4" />
            কল করুন
          </a>
          <a
            href="https://wa.me/8801851121472"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-bold transition-colors"
          >
            হোয়াটসঅ্যাপ
          </a>
        </div>
      </div>
    </div>
  );
}
