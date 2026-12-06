'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Leaf, PackageCheck, BadgeCheck, Landmark, CheckCircle2 } from 'lucide-react';

export default function WhyChooseUs() {
  const reduce = useReducedMotion();

  const reasons = [
    {
      icon: Leaf,
      title: 'কেন আমাদের আম সেরা?',
      description:
        'সরাসরি বাগান থেকে বাছাইকৃত আম, যা ফরমালিন ও ক্ষতিকর কার্বাইড মুক্ত। বিষমুক্ত ফ্রেশ আমের আসল স্বাদের নিশ্চয়তা।',
    },
    {
      icon: PackageCheck,
      title: 'প্যাকেজিং ও ডেলিভারি',
      description:
        'বিশেষভাবে ডিজাইন করা শক্ত কার্টনে আম পাঠানো হয় যাতে পরিবহনে আমের কোনো ক্ষতি না হয়। সারাদেশেই হোম ডেলিভারি সুবিধা।',
    },
    {
      icon: BadgeCheck,
      title: 'গুনাগুণ ও মান নিয়ন্ত্রণ',
      description:
        'প্রতিটি আম আমরা অভিজ্ঞ লোক দিয়ে চেক করে প্যাক করি। গাছপাকা এবং সঠিক ওজনের ফ্রেশ আম আপনার হাতে পৌঁছানো আমাদের দায়িত্ব।',
    },
    {
      icon: Landmark,
      title: 'রাজশাহীর ঐতিহ্য',
      description:
        'রাজশাহীর নিজস্ব বাগানের ঐতিহ্যবাহী ল্যাংড়া ও গোপালভোগ আমের অনন্য ঘ্রাণ ও মিষ্টতা সরাসরি আপনার ডাইনিং টেবিলে।',
    },
  ];

  // Divider logic for 1 / 2 / 4 column layouts (full literal classes so Tailwind keeps them)
  const dividers = [
    '',
    'border-t border-stone-200 sm:border-t-0 sm:border-l lg:border-l',
    'border-t border-stone-200 lg:border-t-0 lg:border-l',
    'border-t border-stone-200 sm:border-l lg:border-t-0 lg:border-l',
  ];

  const assurances = ['ফরমালিন ও কার্বাইড মুক্ত', 'গাছপাকা ফ্রেশ আম', 'সারাদেশে হোম ডেলিভারি'];

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 0.6, delay, ease: 'easeOut' },
        };

  return (
    <section className="w-full bg-[#FAF8F3] py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-orange-600" />
              <span className="text-sm font-semibold text-orange-700">আমাদের বৈশিষ্ট্য</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
              কেন আমাদের থেকেই
              <br />
              আম নেবেন?
            </h2>
          </div>
          <p className="lg:col-span-5 text-stone-600 text-sm sm:text-base leading-relaxed lg:pb-1">
            বিশ্বাস, গুণগত মান এবং প্রাকৃতিক স্বাদের সমন্বয়।
          </p>
        </div>

        {/* Wide image with layered design */}
        <motion.div {...rise()} className="relative pt-8 sm:pt-10 pr-3 sm:pr-4 lg:pr-6">
          {/* deep green backing block */}
          <div className="absolute left-0 top-14 w-[55%] rounded-3xl bg-emerald-950" />

          {/* dotted texture */}
          <div
            className="absolute right-8 top-0 hidden sm:block h-24 w-44 text-amber-500/70"
            style={{
              backgroundImage: 'radial-gradient(currentColor 1.5px, transparent 1.5px)',
              backgroundSize: '14px 14px',
            }}
          />

          <div className="relative ml-4 sm:ml-8 lg:ml-12">
            {/* offset amber outline */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-3xl border border-amber-500/70" />

            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden rounded-3xl bg-stone-200 shadow-2xl shadow-stone-900/15">
              <Image
                src="/banana.png"
                alt="Rajshahi Mango Collection"
                fill
                sizes="(min-width: 1280px) 1150px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
              {/* inner hairline frame */}
              <div className="absolute inset-3 sm:inset-4 rounded-2xl border border-white/40" />

              {/* caption */}
              <div className="absolute left-6 top-6 sm:left-9 sm:top-9 rounded-2xl bg-white/90 backdrop-blur-md px-5 py-4 shadow-lg">
                <p className="text-xs font-bold text-emerald-800">১০০% বাগান ফ্রেশ</p>
                <p className="mt-1 text-lg sm:text-xl font-bold text-stone-900">রাজশাহীর আসল স্বাদ</p>
              </div>

              {/* mobile assurances (inside image) */}
              <div className="sm:hidden absolute left-6 right-6 bottom-16 flex flex-wrap gap-2">
                {assurances.slice(0, 2).map((a) => (
                  <span
                    key={a}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-800 shadow"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* seal */}
            <div className="absolute -right-2 -top-7 sm:-right-5 sm:-top-9 flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full bg-orange-600 text-white shadow-xl shadow-orange-700/30 ring-4 ring-[#FAF8F3]">
              <span className="absolute inset-1.5 rounded-full border border-white/40" />
              <Leaf className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
              <span className="mt-0.5 text-xl sm:text-2xl font-extrabold leading-none">১০০%</span>
              <span className="mt-1 text-[10px] sm:text-xs font-semibold">বিষমুক্ত</span>
            </div>

            {/* floating assurances (tablet and up) */}
            <div className="hidden sm:flex absolute -right-3 lg:-right-6 top-1/2 -translate-y-1/2 flex-col items-end gap-3">
              {assurances.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 shadow-lg shadow-stone-900/10 ring-1 ring-stone-200/80"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                  {a}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Overlapping reasons panel */}
        <motion.div
          {...rise(0.15)}
          className="relative z-10 -mt-12 sm:-mt-16 lg:-mt-20 mx-3 sm:mx-8 lg:mx-12 rounded-3xl bg-white shadow-xl shadow-stone-900/10 ring-1 ring-stone-200/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div key={r.title} className={`p-6 sm:p-7 lg:p-8 ${dividers[i]}`}>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 ring-1 ring-emerald-700/15">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-bold text-stone-900 leading-snug">{r.title}</h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                  {r.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}