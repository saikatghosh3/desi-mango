'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, Mail } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'আম অর্ডার করার পর কত দিনের মধ্যে ডেলিভারি পাব?',
      answer:
        'আমরা অর্ডার কনফার্মেশনের ২৪-৪৮ ঘণ্টার মধ্যে আপনার ঠিকানায় পণ্য পৌঁছে দেই। ঢাকার ভিতরে ২৪ ঘণ্টার মধ্যে এবং ঢাকার বাইরে ৪৮ ঘণ্টার মধ্যে ডেলিভারি নিশ্চিত করা হয়।',
    },
    {
      question: 'আম কি গাছপাকা? ফরমালিন মুক্ত কিনা?',
      answer:
        'হ্যাঁ, ১০০% গাছপাকা ও ফরমালিন মুক্ত আম আমরা সরবরাহ করে থাকি। আমাদের আম রাজশাহীর বাগান থেকে সরাসরি সংগ্রহ করা হয় এবং কোনো প্রকার কেমিক্যাল ব্যবহার করা হয় না।',
    },
    {
      question: 'কিভাবে অর্ডার করব? অনলাইন পেমেন্ট সাপোর্ট করে?',
      answer:
        'আমাদের ওয়েবসাইটে পণ্য সিলেক্ট করে সহজেই অর্ডার করতে পারেন। আমরা ক্যাশ অন ডেলিভারি সুবিধা প্রদান করি যাতে পণ্য হাতে পেয়ে মূল্য পরিশোধ করতে পারেন।',
    },
    {
      question: 'আম ফ্রেশ না পেলে কি রিফান্ড পাব?',
      answer:
        'আমরা ১০০% গ্যারান্টি দেই ফ্রেশ ও কোয়ালিটি আম সরবরাহের। কোনো কারণে আপনি সন্তুষ্ট না হলে অথবা পচা/নষ্ট আম পেলে ২৪ ঘণ্টার মধ্যে অভিযোগ করলে রিপ্লেসমেন্ট বা রিফান্ড করা হবে।',
    },
    {
      question: 'পাইকারি মূল্যে আম কিনতে চাই, কি করব?',
      answer:
        'পাইকারি ক্রয়ের জন্য আপনি সরাসরি আমাদের হটলাইনে যোগাযোগ করতে পারেন: ০১৮৫১-১২১৪৭২ অথবা ইমেইল করুন। আমরা পাইকারি ক্রেতাদের জন্য বিশেষ ডিসকাউন্ট অফার করে থাকি।',
    },
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-800 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>সাহায্য ও জিজ্ঞাসা</span>
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900">আপনার জিজ্ঞাসা</h2>
          <p className="text-stone-600 mt-2 text-sm sm:text-base">
            আমাদের আম ও ডেলিভারি সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border transition-all ${
                  isOpen ? 'border-orange-200 shadow-sm' : 'border-stone-200/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-base sm:text-lg font-semibold text-stone-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-stone-600 text-sm sm:text-base leading-relaxed border-t border-stone-100">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-bold text-stone-900">এখনও কোনো প্রশ্ন আছে?</h3>
            <p className="text-sm text-stone-500 mt-1">
              আমাদের সাপোর্ট টিম প্রতিদিন সকাল ১০টা থেকে রাত ৮টা পর্যন্ত সক্রিয়
            </p>
          </div>
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <a
              href="tel:+8801851121472"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>কল করুন</span>
            </a>
            <a
              href="#contact"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-sm font-semibold rounded-xl transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>যোগাযোগ</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
