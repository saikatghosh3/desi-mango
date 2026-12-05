'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle, Phone, Mail, Clock, BadgeCheck } from 'lucide-react';
import { useCartStore } from '../app/store/cardStore';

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

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const openContact = useCartStore((s) => s.openContact);

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden bg-[#FAF8F3] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c8a96a]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#132A1E]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: intro + support */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#132A1E]/[0.06] px-3.5 py-1 text-xs font-bold text-[#132A1E] ring-1 ring-inset ring-[#132A1E]/10">
                <HelpCircle className="h-3.5 w-3.5 text-[#a07c3a]" />
                সাহায্য ও জিজ্ঞাসা
              </span>

              <h2 className="text-2xl font-bold leading-tight tracking-tight text-stone-900 sm:text-3xl lg:text-[2.5rem]">
                সাধারণ <span className="text-[#a07c3a]">জিজ্ঞাসা</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-600 sm:text-base">
                আম, ডেলিভারি ও পেমেন্ট সম্পর্কে আপনার সব প্রশ্নের উত্তর এক জায়গায়। প্রয়োজন
                হলে আমাদের সাপোর্ট টিম সবসময় পাশে আছে।
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-stone-500">
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-emerald-700" />
                  ১০০% ফরমালিন মুক্ত
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#a07c3a]" />
                  ২৪-৪৮ ঘণ্টায় ডেলিভারি
                </span>
              </div>

              {/* Support card */}
              <div className="mt-8 overflow-hidden rounded-2xl bg-[#132A1E] p-6 text-white shadow-lg shadow-[#132A1E]/10">
                <h3 className="text-lg font-bold">আরও সাহায্য দরকার?</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  আমাদের সাপোর্ট টিম প্রতিদিন সকাল ১০টা থেকে রাত ৮টা পর্যন্ত সক্রিয়।
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href="tel:+8801851121472"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c8a96a] px-5 py-2.5 text-sm font-semibold text-[#132A1E] transition-colors hover:bg-[#d8bd82]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>কল করুন</span>
                  </a>
                  <button
                    type="button"
                    onClick={openContact}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    <Mail className="h-4 w-4" />
                    <span>যোগাযোগ</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                      isOpen
                        ? 'border-[#c8a96a]/50 shadow-lg shadow-[#c8a96a]/10'
                        : 'border-stone-200/80 hover:border-stone-300 hover:shadow-sm'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums transition-colors ${
                          isOpen
                            ? 'bg-[#132A1E] text-[#c8a96a]'
                            : 'bg-[#FAF8F3] text-stone-500'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-[15px] font-semibold leading-snug text-stone-900 sm:text-base">
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[#132A1E] bg-[#132A1E] text-[#c8a96a]'
                            : 'border-stone-200 text-stone-400'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pl-[4.5rem] pr-6 sm:pb-6 sm:pl-[4.75rem]">
                            <div className="mb-3 h-px w-full bg-stone-100" />
                            <p className="text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
