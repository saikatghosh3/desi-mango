'use client';

import Image from 'next/image';
import { Sparkles, Leaf } from 'lucide-react';

const featured = {
  title: 'তাজা ও পুষ্টিকর আম',
  description:
    'সরাসরি গাছপাকা আম খাওয়ার মজাই আলাদা। এতে প্রচুর পরিমাণে ভিটামিন সি এবং ফাইবার থাকে যা শরীরের জন্য উপকারী।',
  highlights: ['ভিটামিন সি', 'ফাইবার', 'গাছপাকা'],
};

const others = [
  {
    title: 'ঠান্ডা ম্যাঙ্গো শেক',
    description:
      'গরমের দুপুরে এক গ্লাস ঠান্ডা ম্যাঙ্গো শেক প্রাণ জুড়িয়ে দেয়। দুধ, চিনি আর পাকা আমের মিশ্রণে এটি তৈরি করা সহজ।',
  },
  {
    title: 'টক-মিষ্টি আমের আচার',
    description:
      'কাঁচা আম দিয়ে তৈরি আচার রোদে শুকিয়ে বা তেলে ভিজিয়ে সারা বছর সংরক্ষণ করা যায়, যা খাবারের স্বাদ বাড়িয়ে দেয়।',
  },
  {
    title: 'সুস্বাদু আম-সত্ত্ব',
    description:
      'পাকা আমের রস জ্বাল দিয়ে পাতলা করে শুকিয়ে তৈরি করা হয় আম-সত্ত্ব। এটি ছোট-বড় সবার কাছে একটি প্রিয় মুখরোচক খাবার।',
  },
  {
    title: 'স্বাস্থ্যকর ফ্রুট সালাদ',
    description:
      'অন্যান্য ফলের সাথে আমের টুকরো মিশিয়ে দারুণ সালাদ তৈরি করা যায়। এটি সকালের নাস্তায় বা বিকেলের স্ন্যাকস হিসেবে চমৎকার।',
  },
  {
    title: 'আমের চাটনি ও সস',
    description:
      'কাঁচা আমের ঝাল-মিষ্টি চাটনি ভাতের সাথে বা বিকেলের নাস্তায় ডিনারের অনুষঙ্গ হিসেবে দারুণ জনপ্রিয়।',
  },
  {
    title: 'ফ্রোজেন ম্যাঙ্গো স্লাইস',
    description:
      'আমের স্লাইস ডিপ ফ্রিজে রেখে আইসক্রিমের বিকল্প হিসেবে খাওয়া যায়, যা প্রাকৃতিকভাবে মিষ্টি এবং স্বাস্থ্যকর।',
  },
  {
    title: 'ঐতিহ্যবাহী আম-দুধ-ভাত',
    description:
      'বাঙালি ঐতিহ্যে গরম ভাতের সাথে পাকা আম এবং দুধ মাখিয়ে খাওয়ার রীতি যুগ যুগ ধরে চলে আসছে।',
  },
];

export default function HowToEat() {
  return (
    <section className="w-full bg-[#FAF8F3] py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-amber-600" />
              <span className="text-sm font-semibold text-amber-700">স্বাদ ও ব্যবহার</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
              নানাভাবে উপভোগ করুন
              <br />
              রাজশাহীর আম
            </h2>
          </div>
          <p className="lg:col-span-5 text-stone-600 text-sm sm:text-base leading-relaxed lg:pb-1">
            তাজা ফল হিসেবে খাওয়া থেকে শুরু করে ঐতিহ্যবাহী সব রেসিপিতে দেশি আমের অনন্য ব্যবহার।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Featured */}
          <article className="lg:col-span-5 group relative overflow-hidden rounded-3xl bg-emerald-950 shadow-xl shadow-emerald-950/10">
            <Image
              src="/desiAam.png"
              alt="তাজা ও পুষ্টিকর দেশি আম"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/70 via-emerald-950/10 to-transparent" />

            <div className="relative z-10 flex min-h-[440px] flex-col justify-between p-7 text-white sm:min-h-[520px] sm:p-9 lg:min-h-[560px] lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  প্রথম পছন্দ
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                  <Leaf className="h-3.5 w-3.5 text-emerald-300" />
                  ১০০% প্রাকৃতিক
                </span>
              </div>

              <div>
                <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                  {featured.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/15 pt-5">
                  {featured.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm text-white/90 backdrop-blur-sm"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Index list: everything visible at once */}
          <ul className="lg:col-span-7 border-t border-stone-300">
            {others.map((item) => (
              <li
                key={item.title}
                className="group relative grid grid-cols-1 md:grid-cols-12 lg:grid-cols-1 xl:grid-cols-12 gap-x-8 gap-y-2 py-6 lg:py-7 border-b border-stone-300 transition-colors duration-300 hover:bg-white/70"
              >
                <span className="absolute left-0 top-0 h-full w-[3px] bg-amber-500 scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100" />
                <h3 className="md:col-span-5 lg:col-span-1 xl:col-span-5 md:pl-4 lg:pl-4 text-lg sm:text-xl font-bold text-stone-900 group-hover:text-emerald-900 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="md:col-span-7 lg:col-span-1 xl:col-span-7 md:pr-4 lg:pr-4 text-stone-600 text-[15px] sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}