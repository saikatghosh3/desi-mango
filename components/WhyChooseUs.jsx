'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const reasons = [
    {
      emoji: '🥭',
      title: 'কেন আমাদের আম সেরা?',
      description: 'সরাসরি বাগান থেকে বাছাইকৃত আম, যা ফরমালিন ও ক্ষতিকর কার্বাইড মুক্ত। বিষমুক্ত ফ্রেশ আমের আসল স্বাদের নিশ্চয়তা।',
    },
    {
      emoji: '📦',
      title: 'প্যাকেজিং ও ডেলিভারি',
      description: 'বিশেষভাবে ডিজাইন করা শক্ত কার্টনে আম পাঠানো হয় যাতে পরিবহনে আমের কোনো ক্ষতি না হয়। সারাদেশেই হোম ডেলিভারি সুবিধা।',
    },
    {
      emoji: '✨',
      title: 'গুনাগুণ ও মান নিয়ন্ত্রণ',
      description: 'প্রতিটি আম আমরা অভিজ্ঞ লোক দিয়ে চেক করে প্যাক করি। গাছপাকা এবং সঠিক ওজনের ফ্রেশ আম আপনার হাতে পৌঁছানো আমাদের দায়িত্ব।',
    },
    {
      emoji: '🌳',
      title: 'রাজশাহীর ঐতিহ্য',
      description: 'রাজশাহীর নিজস্ব বাগানের ঐতিহ্যবাহী ল্যাংড়া ও গোপালভোগ আমের অনন্য ঘ্রাণ ও মিষ্টতা সরাসরি আপনার ডাইনিং টেবিলে।',
    },
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold mb-3">
            আমাদের বৈশিষ্ট্য
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900">
            কেন আমাদের থেকেই আম নেবেন?
          </h2>
          <p className="text-stone-600 mt-2.5 text-sm sm:text-base">
            বিশ্বাস, গুণগত মান এবং প্রাকৃতিক স্বাদের সমন্বয়
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative aspect-[4/4.5] max-w-md mx-auto rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-lg p-4">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/banana.png"
                  alt="Rajshahi Mango Collection"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs font-semibold text-emerald-300">১০০% বাগান ফ্রেশ</p>
                  <p className="text-lg font-bold mt-0.5">রাজশাহীর আসল স্বাদ</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Cards */}
          <div className="lg:col-span-7 space-y-4 order-1 lg:order-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white hover:bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-stone-200/80 flex items-center justify-center text-2xl shrink-0 shadow-xs">
                  {reason.emoji}
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 text-lg mb-1">{reason.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
