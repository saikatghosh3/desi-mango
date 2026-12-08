'use client';

import { motion } from 'framer-motion';
import { Leaf, PackageCheck, Truck, Play, MapPin, Clock, ShieldCheck, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: Leaf,
    step: '০১',
    title: 'বাগান থেকে সরাসরি সংগ্রহ',
    desc: 'রাজশাহীর নিজস্ব বাগান থেকে মৌসুমের সেরা, পরিপক্ব আম হাতে বেছে সংগ্রহ করা হয়।',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    dot: 'bg-emerald-500',
  },
  {
    icon: PackageCheck,
    step: '০২',
    title: 'যত্নে পরিষ্কার ও প্যাকিং',
    desc: 'প্রতিটি আম ধুয়ে, বাছাই করে ফুড-গ্রেড শক্ত বাক্সে নিরাপদে প্যাক করা হয়।',
    color: 'bg-amber-50 text-amber-700 border-amber-100',
    dot: 'bg-amber-500',
  },
  {
    icon: Truck,
    step: '০৩',
    title: 'দ্রুত ডেলিভারি আপনার ঘরে',
    desc: 'অর্ডার কনফার্মের পর দ্রুততম সময়ে তাজা আম পৌঁছে যায় আপনার ডাইনিং টেবিলে।',
    color: 'bg-orange-50 text-orange-700 border-orange-100',
    dot: 'bg-orange-500',
  },
];

const stats = [
  { icon: MapPin, label: 'রাজশাহী থেকে সরাসরি' },
  { icon: ShieldCheck, label: 'ফর্মালিন-মুক্ত নিশ্চয়তা' },
  { icon: Clock, label: 'দ্রুত হোম ডেলিভারি' },
];

export default function VideoSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF8F3] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-10 max-w-3xl text-center lg:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-1.5 text-xs font-bold text-orange-700 shadow-sm backdrop-blur">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
              <Play className="h-2.5 w-2.5 fill-current" />
            </span>
            আমাদের গল্প দেখুন
          </span>

          <h2 className="mt-5 text-[1.75rem] font-bold leading-[1.2] tracking-tight text-stone-900 sm:text-3xl lg:text-[2.65rem]">
            বাগান থেকে আপনার{' '}
            <span className="relative inline-block text-orange-600">
              ডাইনিং টেবিলে
              <svg className="absolute -bottom-1 left-0 h-3 w-full text-amber-300/80" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9C35 3 70 2 100 4C130 6 165 7 198 3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            রাজশাহীর আমবাগান থেকে যত্ন করে সংগ্রহ, প্যাকিং আর ডেলিভারি—পুরো যাত্রাটা এক নজরে দেখে নিন।
            সতেজ, খাঁটি আর ফর্মালিন-মুক্ত আম পৌঁছে যায় সরাসরি আপনার ঘরে।
          </p>
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 xl:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-amber-200/60 via-orange-100/30 to-emerald-200/50 blur-sm" aria-hidden="true" />
            <div className="relative rounded-[1.75rem] border border-white/70 bg-white/70 p-2.5 shadow-[0_20px_60px_-15px_rgba(120,53,15,0.25)] backdrop-blur sm:p-3">
              <div className="flex items-center justify-between gap-3 px-2 pb-3 pt-1 sm:px-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-[11px] font-semibold text-stone-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                  দেশি আমের যাত্রা
                </div>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-stone-900 ring-1 ring-black/5">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/Tiujc10McaA?si=V0MPNY22XYwNUrfP"
                  title="বাগান থেকে আপনার ডাইনিং টেবিলে - দেশি আম"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 px-1 pb-1 sm:gap-3 sm:px-2">
                {stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F3] px-3 py-1.5 text-[11px] font-semibold text-stone-700 ring-1 ring-stone-200/80 sm:text-xs">
                      <Icon className="h-3.5 w-3.5 text-emerald-700" />
                      <span>{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-2 hidden rotate-2 rounded-2xl bg-[#132A1E] px-4 py-3 text-white shadow-xl shadow-emerald-950/20 ring-1 ring-amber-400/30 sm:-right-4 sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300/90">১০০% ন্যাচারাল</p>
              <p className="mt-0.5 text-sm font-bold">ফর্মালিন-মুক্ত খাঁটি আম</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Sparkles className="h-[18px] w-[18px]" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">কীভাবে পৌঁছায়</p>
                <p className="text-sm font-semibold text-stone-800">আমাদের ৩ ধাপের যত্ন</p>
              </div>
            </div>

            <div className="space-y-4">
              {steps.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.1 * idx }}
                    className="group relative flex gap-4 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5"
                  >
                    <div className={'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ' + item.color}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold tracking-wider text-stone-400">{item.step}</span>
                        <span className={'h-1 w-1 rounded-full ' + item.dot} />
                        <span className="text-[11px] font-medium text-stone-400">ধাপ</span>
                      </div>
                      <h3 className="mt-1 text-base font-bold text-stone-900 sm:text-[1.05rem]">{item.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600 sm:text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 to-amber-50/70 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Leaf className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">তাজা আম, সরাসরি বাগান থেকে</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-stone-600">মাঝখানে কোনো অপ্রয়োজনীয় হাতবদল নয়—তাই পান আসল স্বাদ ও গুণগত মান।</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
