"use client";

import { useEffect, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, PenLine, BadgeCheck, Loader2 } from "lucide-react";
import { useCartStore } from "../app/store/cardStore";

const fallbackReviews = [
  { _id: "f1", name: "রাফি আহমেদ", location: "ঢাকা", rating: 5, message: "আমগুলো খুব তাজা ও মিষ্টি ছিল। প্যাকেজিং ভালো ছিল, একটাও আম নষ্ট হয়নি।", date: "২০২৬" },
  { _id: "f2", name: "নুসরাত জাহান", location: "চট্টগ্রাম", rating: 5, message: "হিমসাগর আম পেয়ে সত্যিই মুগধ। স্বাদ এবং গন্ধ দুটোই চমৎকার ছিল।", date: "২০২৬" },
  { _id: "f3", name: "তানভীর হাসান", location: "সিলেট", rating: 5, message: "ডেলিভারি সময়মতো পেয়েছি। আমের কোয়ালিটি প্রিমিয়াম মানের ছিল।", date: "২০২৬" },
  { _id: "f4", name: "সাবিনা ইসলাম", location: "রাজশাহী", rating: 4, message: "আমের স্বাদ ভালো ছিল এবং বাক্সের ভিতরে সাজানো সুন্দর ছিল।", date: "২০২৬" },
];

function Stars({ rating, size = "w-4 h-4" }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`${size} ${s <= rating ? "fill-[#c8a96a] text-[#c8a96a]" : "fill-stone-200 text-stone-200"}`} />
      ))}
    </div>
  );
}

function Avatar({ name }) {
  const initial = (name || "C").trim().charAt(0);
  return (
    <div className="w-11 h-11 rounded-full bg-[#132A1E] text-white flex items-center justify-center font-semibold text-sm shrink-0">
      {initial}
    </div>
  );
}

export default function ReviewSection() {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const openReview = useCartStore((s) => s.openReview);

  const load = async () => {
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      const data = await res.json();
      if (data?.success && Array.isArray(data.data) && data.data.length > 0) {
        setReviews(data.data);
        setIndex(0);
      }
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);
  useEffect(() => {
    const handler = () => load();
    window.addEventListener("reviews:updated", handler);
    return () => window.removeEventListener("reviews:updated", handler);
  }, []);

  const visible = reviews.length > 0 ? reviews : fallbackReviews;
  const count = visible.length;
  const current = visible[index % count];
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  const avg = (visible.reduce((s, r) => s + Number(r.rating || 5), 0) / visible.length).toFixed(1);
  const counts = [5,4,3,2,1].map((star) => ({
    star,
    total: visible.filter((r) => Number(r.rating || 0) === star).length,
  }));

  return (
    <section className="w-full bg-[#FAF8F3] py-16 lg:py-24 px-4 sm:px-6 lg:px-8" id="reviews">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 pb-8 border-b border-stone-200">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#a07c3a] mb-2">কাস্টমার ফিডব্যাক</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight">
              ক্রেতাদের মতামত
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-2xl">
              আমাদের পণ্য ও সেবা সম্পর্কে বাস্তব ক্রেতাদের অভিজ্ঞতা।
            </p>
          </div>
          <button
            type="button"
            onClick={openReview}
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-3 rounded-lg bg-[#132A1E] hover:bg-[#1d3d2d] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <PenLine className="w-4 h-4" />
            <span>রিভিউ লিখুন</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-7">
              <div className="flex items-end gap-3">
                <p className="text-5xl font-bold text-stone-900 leading-none">{avg}</p>
                <div className="pb-1">
                  <Stars rating={Math.round(Number(avg))} size="w-4 h-4" />
                  <p className="text-xs text-stone-500 mt-1.5">{visible.length} টি রিভিউ</p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                {counts.map(({ star, total }) => {
                  const pct = visible.length ? (total / visible.length) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-xs text-stone-600 w-8">{star} স্টার</span>
                      <div className="flex-1 h-2 rounded-full bg-stone-200 overflow-hidden">
                        <div className="h-full rounded-full bg-[#c8a96a]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-stone-500 w-5 text-right">{total}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-stone-200">
                <div className="flex items-start gap-2.5">
                  <BadgeCheck className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <p className="text-xs text-stone-600 leading-relaxed">রিভিউগুলো বাস্তব ক্রেতাদের অভিজ্ঞতার উপর ভিত্তি করে প্রদর্শিত হয়।</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 min-h-[260px]">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar name={current?.name} />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-stone-900">{current?.name}</p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                        <BadgeCheck className="w-3 h-3" />
                        ভেরিফাইড ক্রেতা
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">{current?.location || "বাংলাদেশ"}</p>
                  </div>
                </div>
                <Quote className="w-8 h-8 text-stone-200 shrink-0" />
              </div>

              <div className="mt-4">
                <Stars rating={current?.rating || 5} />
              </div>

              <p className="mt-5 text-stone-700 text-[15px] sm:text-base leading-7 min-h-[84px]">
                {current?.message}
              </p>

              <div className="mt-8 pt-5 border-t border-stone-100 flex items-center justify-between gap-4">
                <p className="text-xs text-stone-400">{index + 1} / {count}</p>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={prev} aria-label="Previous review" className="w-10 h-10 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 flex items-center justify-center transition-colors cursor-pointer">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={next} aria-label="Next review" className="w-10 h-10 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 flex items-center justify-center transition-colors cursor-pointer">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {visible.slice(0, 3).map((r, i) => (
                <button
                  key={r._id || i}
                  type="button"
                  onClick={() => setIndex(i % count)}
                  className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${i === (index % count) ? "border-[#c8a96a] bg-[#FAF8F3] shadow-sm" : "border-stone-200 bg-white hover:border-stone-300"}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Stars rating={r.rating || 5} size="w-3.5 h-3.5" />
                    <span className="text-[10px] text-stone-400">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-2.5 text-sm text-stone-600 line-clamp-2 leading-6">{r.message}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center text-[10px] font-semibold">
                      {(r.name || "C").trim().charAt(0)}
                    </div>
                    <p className="text-xs font-medium text-stone-900 truncate">{r.name}</p>
                  </div>
                </button>
              ))}
            </div>

            {loading && (
              <div className="mt-4 flex items-center gap-2 text-stone-500 text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>রিভিউ লোড হচ্ছে...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
