"use client";

import { useEffect, useState } from "react";
import { X, Send, Loader2, Phone, User, MessageSquare, Headphones } from "lucide-react";
import { useCartStore } from "../app/store/cardStore";
import toast from "react-hot-toast";

export default function ContactSidebar() {
  const { isContactOpen, closeContact } = useCartStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeContact(); };
    if (isContactOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [isContactOpen, closeContact]);

  const submit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return toast.error("নাম লিখুন");
    if (!/^01[3-9]\d{8}$/.test(phone.trim())) return toast.error("সঠিক মোবাইল নম্বর দিন");
    if (message.trim().length < 5) return toast.error("মেসেজ আরও বিস্তারিত লিখুন");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), message: message.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || "Failed");
      toast.success("আপনার মেসেজ পাঠানো হয়েছে!");
      setName(""); setPhone(""); setMessage("");
      closeContact();
    } catch (err) {
      toast.error(err.message || "মেসেজ পাঠাতে সমস্যা হয়েছে");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${isContactOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
      <div className="fixed inset-0 bg-stone-950/55 backdrop-blur-xs" onClick={closeContact} />
      <aside className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FAF8F3] border-l border-stone-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isContactOpen ? "translate-x-0" : "translate-x-full"}`} aria-label="Contact form">
        <div className="h-16 px-5 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-base leading-tight">যোগাযোগ করুন</h2>
              <p className="text-xs text-stone-500">আমরা দ্রুত রিপ্লাই দেব</p>
            </div>
          </div>
          <button type="button" onClick={closeContact} aria-label="Close contact sidebar" className="w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-500 hover:text-stone-900 flex items-center justify-center transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <div className="bg-[#132A1E] text-white rounded-2xl p-5 mb-5">
            <p className="text-sm font-semibold text-amber-300 mb-1">সরাসরি কথা বলুন</p>
            <p className="text-sm text-emerald-100/90 leading-relaxed">অর্ডার, ডেলিভারি বা পণ্য সম্পর্কে যেকোনো প্রশ্নে আমরা সাহায্য করতে প্রস্তুত।</p>
            <a href="tel:+8801851121472" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 rounded-xl transition-colors">
              <Phone className="w-4 h-4 text-amber-300" />
              <span>+880 1851-121472</span>
            </a>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200/80 p-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-stone-800 mb-1.5">আপনার নাম <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-800 mb-1.5">মোবাইল নম্বর <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-800 mb-1.5">মেসেজ <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="আপনার প্রশ্ন বা মেসেজ লিখুন..." className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all resize-none" required />
                </div>
              </div>
            </div>

            <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#132A1E] hover:bg-orange-600 disabled:opacity-70 text-white text-sm font-bold transition-colors shadow-sm cursor-pointer">
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{submitting ? "পাঠানো হচ্ছে..." : "মেসেজ পাঠান"}</span>
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
