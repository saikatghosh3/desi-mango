"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, ShieldCheck } from "lucide-react";

export default function SecondHero({ onOrderClick }) {
  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-7 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-1.5 rounded-full border border-amber-200 text-xs sm:text-sm font-semibold text-amber-900">
              <Award className="w-4 h-4 text-amber-700" />
              <span>১০০% কেমিক্যাল-মুক্ত ও ক্যারাইড নিরাপদ</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-stone-900">
                রাজশাহীর সেরা স্বাদের{" "}
                <span className="text-orange-600">হিমসাগর ও ল্যাংড়া</span>
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
                সরাসরি বাগান থেকে সংগ্রহ করা পরিপক্ব আম। প্রাকৃতিকভাবে পাকানো এবং যত্ন সহকারে সর্টিং করে আপনার কাছে পৌঁছে দেওয়া হয়।
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div className="bg-white border border-stone-200 p-4 sm:p-5 rounded-2xl shadow-sm">
                <p className="text-stone-500 text-xs font-medium mb-1">নিয়মিত অর্ডার</p>
                <p className="text-xl sm:text-2xl font-bold text-stone-900">১০০+ কেজি</p>
              </div>
              <div className="bg-white border border-stone-200 p-4 sm:p-5 rounded-2xl shadow-sm">
                <p className="text-stone-500 text-xs font-medium mb-1">গ্রাহক সন্তুষ্টি</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600">৯৮%</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#products"
                onClick={onOrderClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-sm transition-all duration-200 active:scale-[0.98]"
              >
                <span>অর্ডার করুন এখনই</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-600">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>১০০% মান ও নিরাপত্তা নিশ্চিত</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-stone-200 shadow-lg bg-white p-3">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/himsagor.png"
                  alt="Rajshahi Himsagor Mango"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-amber-300 font-semibold">প্রিমিয়াম কালেকশন</p>
                    <p className="text-lg font-bold text-white">রাজশাহীর হিমসাগর</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
                    তাজা সরবরাহ
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
