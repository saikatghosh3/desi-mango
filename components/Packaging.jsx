'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { TreePine, FlaskConical, Sparkles, HeartPulse, ArrowRight } from 'lucide-react';

export default function Packaging({ onOrderClick }) {
  const benefits = [
    {
      icon: TreePine,
      title: 'সরাসরি বাগান থেকে সংগ্রহ',
      text: 'কোনো মধ্যস্বত্বভোগী নেই! আমরা সরাসরি রাজশাহীর বাগান থেকে বাছাইকৃত আম আপনার দুয়ারে পৌঁছে দিই।',
      tone: 'emerald',
    },
    {
      icon: FlaskConical,
      title: 'শতভাগ কেমিক্যাল মুক্ত',
      text: 'আমাদের আমে কোনো ফরমালিন বা বিষাক্ত কার্বাইড ব্যবহার করা হয় না। প্রাকৃতিকভাবে পাকা আমের আসল স্বাদ পাবেন।',
      tone: 'emerald',
    },
    {
      icon: Sparkles,
      title: 'অতুলনীয় স্বাদ ও ঘ্রাণ',
      text: 'দেশি আমের আসল বৈশিষ্ট্য হলো এর মিষ্টি স্বাদ এবং মন মাতানো ঘ্রাণ, যা বাজারের সাধারণ আমে পাওয়া দুষ্কর।',
      tone: 'amber',
    },
    {
      icon: HeartPulse,
      title: 'পুষ্টি ও রোগ প্রতিরোধ',
      text: 'আমে রয়েছে প্রচুর ভিটামিন ও অ্যান্টিঅক্সিডেন্ট, যা শরীরের ক্লান্তি দূর করে এবং রোগ প্রতিরোধ ক্ষমতা বাড়ায়।',
      tone: 'amber',
    },
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3">
            কেন আমরা সেরা?
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 leading-snug">
            কেন আমাদের <span className="text-orange-600">দেশি আম</span> বেছে নেবেন?
          </h2>
          <p className="text-stone-600 mt-2.5 text-sm sm:text-base">
            আমরা নিশ্চিত করি প্রতিটি আম যেন হয় ফ্রেশ, মিষ্টি এবং স্বাস্থ্যের জন্য সম্পূর্ণ নিরাপদ।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Benefits Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="bg-white rounded-2xl p-6 border border-stone-200/80 hover:shadow-md transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                      benefit.tone === 'emerald'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        : 'bg-amber-50 text-amber-700 border border-amber-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-stone-900 text-lg mb-2">{benefit.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{benefit.text}</p>
                </motion.div>
              );
            })}

            <div className="sm:col-span-2 pt-2">
              <a
                href="#products"
                onClick={onOrderClick}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-sm transition-all active:scale-[0.99]"
              >
                <span>অর্ডার করুন এখনই</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Showcase Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.5] max-w-md mx-auto rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-lg p-4">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/desiAam.png"
                  alt="Deshi Mango Packaging & Quality"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                    নিরাপদ প্যাকেজিং
                  </p>
                  <p className="text-lg font-bold mt-0.5">
                    প্রতিটি পার্সেল যত্নসহকারে প্যাক করা হয়
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
