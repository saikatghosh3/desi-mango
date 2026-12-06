'use client';

import { User, Phone, Mail, MapPin, Truck, Banknote, Check, ArrowRight } from 'lucide-react';

export default function BillingForm({
  formData,
  setFormData,
  shippingLocation,
  setShippingLocation,
  handleSubmit,
  isSubmitting,
}) {
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Billing Info Card */}
      <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-[#FAF8F3] border-b border-stone-200/80">
          <h3 className="font-bold text-lg text-stone-900 flex items-center gap-2">
            <User className="w-5 h-5 text-orange-600" />
            <span>২. ডেলিভারি তথ্য দিন</span>
          </h3>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5">
              আপনার নাম <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition bg-[#FAF8F3]/50 focus:bg-white"
                placeholder="সম্পূর্ণ নাম লিখুন"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5">
              মোবাইল নম্বর <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition bg-[#FAF8F3]/50 focus:bg-white"
                placeholder="১১ ডিজিটের মোবাইল নম্বর (যেমন: 01XXXXXXXXX)"
                maxLength={11}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5">
              ইমেইল <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition bg-[#FAF8F3]/50 focus:bg-white"
                placeholder="you@example.com"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <p className="text-[11px] text-stone-400 mt-1">অর্ডার আপডেট ও ভবিষ্যৎ যোগাযোগের জন্য</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5">
              সম্পূর্ণ ঠিকানা <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <textarea
                className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition resize-none bg-[#FAF8F3]/50 focus:bg-white"
                placeholder="বাসা নং, রোড, এলাকা, থানা ও জেলা"
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Delivery Zone */}
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">
              ডেলিভারি এলাকা <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShippingLocation('inside')}
                aria-pressed={shippingLocation === 'inside'}
                className={`p-4 text-left border-2 rounded-xl transition-all cursor-pointer ${
                  shippingLocation === 'inside'
                    ? 'border-emerald-600 bg-emerald-50/50'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-stone-900 text-sm">ঢাকার ভিতরে</div>
                    <div className="text-emerald-700 font-bold text-base mt-0.5">৳৬০</div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      shippingLocation === 'inside'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-stone-300'
                    }`}
                  >
                    {shippingLocation === 'inside' && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <p className="text-xs text-stone-500 mt-1.5 flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> ১-২ দিনের মধ্যে ডেলিভারি
                </p>
              </button>

              <button
                type="button"
                onClick={() => setShippingLocation('outside')}
                aria-pressed={shippingLocation === 'outside'}
                className={`p-4 text-left border-2 rounded-xl transition-all cursor-pointer ${
                  shippingLocation === 'outside'
                    ? 'border-emerald-600 bg-emerald-50/50'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-stone-900 text-sm">ঢাকার বাইরে</div>
                    <div className="text-emerald-700 font-bold text-base mt-0.5">৳১০০</div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      shippingLocation === 'outside'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-stone-300'
                    }`}
                  >
                    {shippingLocation === 'outside' && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <p className="text-xs text-stone-500 mt-1.5 flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> ২-৪ দিনের মধ্যে ডেলিভারি
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-5 flex items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
          <Banknote className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-stone-900 text-sm">ক্যাশ অন ডেলিভারি (COD)</p>
          <p className="text-xs text-stone-500 mt-0.5">পণ্য হাতে পেয়ে যাচাই করে মূল্য পরিশোধ করুন</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
          সক্রিয়
        </span>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-base rounded-xl shadow-lg shadow-orange-600/20 transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>অর্ডার প্রসেস হচ্ছে...</span>
          </>
        ) : (
          <>
            <span>অর্ডার কনফার্ম করুন</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
