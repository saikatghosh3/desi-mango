"use client";

import { useEffect, useState } from "react";
import { X, Star, Send, Loader2, MessageSquareHeart, ShieldCheck } from "lucide-react";
import { useCartStore } from "../app/store/cardStore";
import toast from "react-hot-toast";

export default function ReviewSidebar() {
  const { isReviewOpen, closeReview } = useCartStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeReview(); };
    if (isReviewOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [isReviewOpen, closeReview]);

  const submit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return toast.error("নাম লিখুন");
    if (message.trim().length < 5) return toast.error("রিভিউ একটু বিস্তারিত লিখুন");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), rating, message: message.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || "Failed");
      toast.success("আপনার রিভিউ জমা হয়েছে!");
      setName(""); setPhone(""); setRating(5); setMessage("");
      closeReview();
      window.dispatchEvent(new Event("reviews:updated"));
    } catch (err) {
      toast.error(err.message || "রিভিউ জমা দিতে সমস্যা হয়েছে");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-[70] transition-opacity duration-300 ${isReviewOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
      <div className="fixed inset-0 bg-stone-950/55 backdrop-blur-[2px]" onClick={closeReview} />
      <aside className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FAF8F3] border-l border-stone-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isReviewOpen ? "translate-x-0" : "translate-x-full"}`} aria-label="Write a review">
        <div className="h-16 px-5 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <MessageSquareHeart className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-base leading-tight">রিভিউ লিখুন</h2>
              <p className="text-xs text-stone-500">আপনার অভিজ্ঞতা শেয়ার করুন</p>
            </div>
          </div>
          <button type="button" onClick={closeReview} aria-label="Close review sidebar" className="w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-500 hover:text-stone-900 flex items-center justify-center transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-4 rounded-xl bg-stone-100 border border-stone-200 p-3.5 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-stone-600 mt-0.5 shrink-0" />
            <p className="text-xs text-stone-600 leading-relaxed">আপনার মতামত আমাদের জন্য গুরুত্বপূর্ণ। অনুগ্রহ করে সঠিক তথ্য প্রদান করুন।</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200/80 p-4">
              <label className="block text-sm font-semibold text-stone-800 mb-2">আপনার রেটিং</label>
              <div className="flex items-center gap-1.5">
                {[1,2,3,4,5].map((s) => (
                  <button key={s} type="button" onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)} className="p-0.5 cursor-pointer transition-transform hover:scale-110" aria-label={`${s} star`}>
                    <Star className={`w-8 h-8 transition-colors ${s <= (hover || rating) ? "fill-amber-400 text-amber-400" : "fill-stone-200 text-stone-200"}`} />
                  </button>
                ))}
                <span className="ml-2 text-sm font-semibold text-stone-600">{rating}/5</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/80 p-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-stone-800 mb-1.5">আপনার নাম <span className="text-rose-500">*</span></label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="যেমন: রাফি আহমেদ" className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-800 mb-1.5">মোবাইল নম্বর <span className="text-stone-400 font-normal">(ঐচ্ছিক)</span></label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-800 mb-1.5">আপনার রিভিউ <span className="text-rose-500">*</span></label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="আমের স্বাদ, প্যাকেজিং বা ডেলিভারি নিয়ে আপনার অভিজ্ঞতা লিখুন..." className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all resize-none" required />
                <p className="mt-1.5 text-[11px] text-stone-400">সর্বনিম্ন ৫ অক্ষর</p>
              </div>
            </div>

            <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-70 text-white text-sm font-bold transition-colors shadow-sm cursor-pointer">
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{submitting ? "জমা হচ্ছে..." : "রিভিউ জমা দিন"}</span>
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
