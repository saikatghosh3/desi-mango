'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { TreePine, FlaskConical, Sparkles, HeartPulse, ArrowRight } from 'lucide-react';

export default function Packaging({ onOrderClick }) {
  const reduce = useReducedMotion();

  const benefits = [
    {
      icon: TreePine,
      title: 'সরাসরি বাগান থেকে সংগ্রহ',
      text: 'কোনো মধ্যস্বত্বভোগী নেই! আমরা সরাসরি রাজশাহীর বাগান থেকে বাছাইকৃত আম আপনার দুয়ারে পৌঁছে দিই।',
      tone: 'emerald',
    },
    {
      icon: FlaskConical,
      title: 'শতভাগ কেমিক্যাল মুক্ত',
      text: 'আমাদের আমে কোনো ফরমালিন বা বিষাক্ত কার্বাইড ব্যবহার করা হয় না। প্রাকৃতিকভাবে পাকা আমের আসল স্বাদ পাবেন।',
      tone: 'emerald',
    },
    {
      icon: Sparkles,
      title: 'অতুলনীয় স্বাদ ও ঘ্রাণ',
      text: 'দেশি আমের আসল বৈশিষ্ট্য হলো এর মিষ্টি স্বাদ এবং মন মাতানো ঘ্রাণ, যা বাজারের সাধারণ আমে পাওয়া দুষ্কর।',
      tone: 'amber',
    },
    {
      icon: HeartPulse,
      title: 'পুষ্টি ও রোগ প্রতিরোধ',
      text: 'আমে রয়েছে প্রচুর ভিটামিন ও অ্যান্টিঅক্সিডেন্ট, যা শরীরের ক্লান্তি দূর করে এবং রোগ প্রতিরোধ ক্ষমতা বাড়ায়।',
      tone: 'amber',
    },
  ];

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 0.5, delay },
        };

  return (
    <section className="relative w-full overflow-hidden bg-[#FAF8F3] py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-16 gap-y-12">
        {/* Heading */}
        <div className="lg:col-span-7 lg:row-start-1">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-emerald-700" />
            <span className="text-sm font-semibold text-emerald-800">কেন আমরা সেরা?</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
            কেন আমাদের দেশি আম
            <br />
            বেছে নেবেন?
          </h2>
          <p className="mt-5 text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
            আমরা নিশ্চিত করি প্রতিটি আম যেন হয় ফ্রেশ, মিষ্টি এবং স্বাস্থ্যের জন্য সম্পূর্ণ নিরাপদ।
          </p>
        </div>

        {/* Image */}
        <motion.div
          {...fade(0.1)}
          className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center lg:justify-end lg:items-center"
        >
          <div className="relative w-full max-w-sm sm:max-w-md">
            {/* offset outline frame */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5 rounded-t-[14rem] rounded-b-3xl border border-amber-500/70" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-3xl bg-stone-200 shadow-xl shadow-stone-900/10">
              <Image
                src="/desiAam.png"
                alt="Deshi Mango Packaging & Quality"
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 448px, 90vw"
                className="object-cover"
              />

              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 rounded-2xl bg-white/90 backdrop-blur-md p-4 sm:p-5 shadow-lg">
                <p className="text-xs font-bold text-emerald-800">নিরাপদ প্যাকেজিং</p>
                <p className="mt-1 text-base sm:text-lg font-bold text-stone-900 leading-snug">
                  প্রতিটি পার্সেল যত্নসহকারে প্যাক করা হয়
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Benefits + CTA */}
        <div className="lg:col-span-7 lg:row-start-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-stone-300">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              const isRight = i % 2 === 1;
              return (
                <motion.div
                  key={b.title}
                  {...fade(i * 0.08)}
                  className={`py-7 border-b border-stone-300 ${
                    isRight ? 'sm:pl-8 sm:border-l' : 'sm:pr-8'
                  }`}
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full border ${
                      b.tone === 'emerald'
                        ? 'border-emerald-700/30 bg-emerald-50 text-emerald-800'
                        : 'border-amber-600/30 bg-amber-50 text-amber-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 leading-snug">{b.title}</h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-stone-600 leading-relaxed">{b.text}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10">
            <a
              href="#products"
              onClick={onOrderClick}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-600/20 transition-all hover:bg-orange-700 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
            >
              <span>অর্ডার করুন এখনই</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}