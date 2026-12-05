'use client';

import { motion } from 'framer-motion';
import { Leaf, PackageCheck, Truck, PlayCircle } from 'lucide-react';

export default function VideoSection() {
  const highlights = [
    {
      icon: Leaf,
      title: '১০০% ফ্রেশ সংগ্রহ',
      desc: 'সরাসরি রাজশাহীর বাগান থেকে বাছাইকৃত গাছপাকা আম',
    },
    {
      icon: PackageCheck,
      title: 'নিরাপদ প্যাকেজিং',
      desc: 'মজবুত কার্টন ও বায়ু চলাচলযোগ্য প্যাকেজিং ব্যবস্থা',
    },
    {
      icon: Truck,
      title: 'দ্রুত হোম ডেলিভারি',
      desc: 'অর্ডার কনফার্মের ২৪-৪৮ ঘণ্টার মধ্যে পৌঁছে যায়',
    },
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold mb-3">
            <PlayCircle className="w-3.5 h-3.5" />
            <span>বাগান ও প্যাকিং ভিডিও</span>
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
            বাগান থেকে আপনার <span className="text-orange-600">ডাইনিং টেবিলে</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto mt-2.5">
            আমাদের আম বাছাই থেকে শুরু করে প্যাকিং পর্যন্ত প্রতিটি ধাপের স্বচ্ছতা দেখুন এই ভিডিওতে।
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="bg-white p-2.5 sm:p-4 rounded-3xl border border-stone-200/80 shadow-xl"
        >
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-stone-950">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/Tiujc10McaA?si=V0MPNY22XYwNUrfP"
              title="আমাদের আমের বাগান ও প্রস্তুতি"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-700">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 text-base">{item.title}</h3>
                  <p className="text-stone-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
