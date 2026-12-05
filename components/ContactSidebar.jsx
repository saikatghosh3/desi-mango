"use client";

import { useEffect, useState } from "react";
import {
  X,
  Send,
  Loader2,
  Phone,
  User,
  MessageSquare,
  Headphones,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Lock,
} from "lucide-react";
import { useCartStore } from "../app/store/cardStore";
import toast from "react-hot-toast";

const quickContacts = [
  {
    label: "কল করুন",
    href: "tel:+8801851121472",
    icon: Phone,
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "হোয়াটসঅ্যাপ",
    href: "https://wa.me/8801851121472",
    icon: MessageCircle,
    tone: "bg-[#132A1E] text-white",
    external: true,
  },
  {
    label: "ইমেইল",
    href: "mailto:support@ammrit.com",
    icon: Mail,
    tone: "bg-[#c8a96a]/15 text-[#a07c3a]",
  },
];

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
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FAF8F3] border-l border-stone-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isContactOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Contact form"
        role="dialog"
        aria-modal="true"
      >
        <div className="h-16 px-5 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#132A1E] flex items-center justify-center text-[#c8a96a]">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-base leading-tight">যোগাযোগ করুন</h2>
              <p className="text-xs text-stone-500">আমরা দ্রুত রিপ্লাই দেব</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeContact}
            aria-label="Close contact sidebar"
            className="w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-500 hover:text-stone-900 hover:bg-stone-50 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Hero */}
          <div className="bg-[#132A1E] px-5 pb-6 pt-6 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c8a96a]">
              সাপোর্ট সেন্টার
            </p>
            <h3 className="mt-1.5 text-lg font-bold leading-snug">আমরা আপনার পাশে আছি</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/70">
              অর্ডার, ডেলিভারি বা পণ্য সম্পর্কে যেকোনো প্রশ্নে আমরা সাহায্য করতে প্রস্তুত।
            </p>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-white/80">
                <Clock className="w-4 h-4 shrink-0 text-[#c8a96a]" />
                <span>প্রতিদিন সকাল ১০টা – রাত ৮টা</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/80">
                <MapPin className="w-4 h-4 shrink-0 text-[#c8a96a]" />
                <span>বাঘা, রাজশাহী, বাংলাদেশ</span>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* Quick contacts */}
            <div>
              <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                সরাসরি যোগাযোগ
              </h4>
              <div className="grid grid-cols-3 gap-2.5">
                {quickContacts.map(({ label, href, icon: Icon, tone, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex flex-col items-center gap-2 rounded-xl border border-stone-200 bg-white px-2 py-3 text-center transition-all hover:-translate-y-0.5 hover:border-[#c8a96a]/60 hover:shadow-sm"
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-stone-700">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-stone-200" />
              <span className="text-xs font-medium text-stone-400">অথবা মেসেজ পাঠান</span>
              <span className="h-px flex-1 bg-stone-200" />
            </div>

            {/* Form */}
            <form onSubmit={submit} className="space-y-4">
              <div className="bg-white rounded-2xl border border-stone-200/80 p-4 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-800 mb-1.5">
                    আপনার নাম <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="আপনার নাম"
                      className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all focus:border-[#c8a96a] focus:ring-2 focus:ring-[#c8a96a]/20"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-800 mb-1.5">
                    মোবাইল নম্বর <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      inputMode="numeric"
                      className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all focus:border-[#c8a96a] focus:ring-2 focus:ring-[#c8a96a]/20"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-800 mb-1.5">
                    মেসেজ <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder="আপনার প্রশ্ন বা মেসেজ লিখুন..."
                      className="w-full rounded-xl border border-stone-200 bg-[#FAF8F3] pl-10 pr-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all focus:border-[#c8a96a] focus:ring-2 focus:ring-[#c8a96a]/20 resize-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#132A1E] hover:bg-[#1d3d2d] disabled:opacity-70 text-white text-sm font-bold transition-colors shadow-sm cursor-pointer"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{submitting ? "পাঠানো হচ্ছে..." : "মেসেজ পাঠান"}</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                <Lock className="w-3 h-3" />
                আপনার তথ্য সম্পূর্ণ গোপন রাখা হবে
              </p>
            </form>
          </div>
        </div>
      </aside>
    </div>
  );
}
