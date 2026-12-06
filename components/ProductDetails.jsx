'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export default function ProductDetails({ onOrderClick }) {
  const problems = [
    'ফরমালিন ও ক্ষতিকর কার্বাইড দিয়ে পাকানো আম',
    'দাম বেশি কিন্তু স্বাদ ও ঘ্রাণ নেই',
    'কাঁচা বা নষ্ট আম ডেলিভারি পাওয়া',
    'প্যাকেজিং দুর্বল হওয়ায় আম থেঁতলে যাওয়া',
    'সঠিক ওজনের চেয়ে কম পাওয়া',
  ];

  const solutions = [
    '১০০% গাছপাকা ও কেমিক্যালমুক্ত নিশ্চয়তা',
    'সরাসরি রাজশাহীর বাগান থেকে সংগ্রহ',
    'অভিজ্ঞ কর্মী দ্বারা প্রতিটি আম বাছাই',
    'শক্ত কার্টনে নিরাপদ ও সুরক্ষিত প্যাকেজিং',
    'সঠিক ওজন ও সারাদেশে ক্যাশ অন ডেলিভারি',
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Comparison Content */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-7"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>কেন দেশি আম আলাদা?</span>
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-stone-900">
                  বাজারের আম কিনতে গিয়ে কি এমন সমস্যায় পড়েন?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Problems Card */}
                <div className="bg-[#FAF8F3] rounded-2xl p-5 border border-rose-200/70">
                  <p className="text-sm font-bold text-rose-700 mb-3.5">সাধারণ বাজারের সমস্যা</p>
                  <ul className="space-y-2.5">
                    {problems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-stone-600">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions Card */}
                <div className="bg-emerald-950 text-white rounded-2xl p-5 border border-emerald-900">
                  <p className="text-sm font-bold text-amber-400 mb-3.5">আমাদের সমাধান</p>
                  <ul className="space-y-2.5">
                    {solutions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-emerald-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & CTA Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-4 border-t border-stone-200/80">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-xs font-medium text-stone-500">গোপালভোগ / ল্যাংড়া</p>
                    <p className="text-2xl sm:text-3xl font-bold text-emerald-800">৳১২০ <span className="text-sm font-medium text-stone-500">/ কেজি</span></p>
                  </div>
                  <div className="h-10 w-px bg-stone-200" />
                  <div>
                    <p className="text-xs font-medium text-stone-500">মিনিমাম অর্ডার</p>
                    <p className="text-lg font-bold text-stone-900">৫ কেজি</p>
                  </div>
                </div>

                <a
                  href="#products"
                  onClick={onOrderClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-sm transition-all active:scale-[0.98]"
                >
                  <span>এখনই অর্ডার করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Right Image Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-lg p-4">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-amber-50">
                  <Image
                    src="/gopalvhog.png"
                    alt="Rajshahi Gopalbhog Mango"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute top-7 right-7 bg-amber-500 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md">
                  প্রিমিয়াম কোয়ালিটি
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
