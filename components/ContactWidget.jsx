"use client";

import { useState } from "react";
import { contact } from "../lib/fpixel";
import { MessageCircle, Phone, X, Headphones, MessageSquare } from "lucide-react";
import { useCartStore } from "../app/store/cardStore";

export default function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const openContact = useCartStore((s) => s.openContact);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex flex-col gap-2.5 animate-in slide-in-from-bottom-3 fade-in duration-200">
          <button
            type="button"
            onClick={() => { setIsOpen(false); openContact(); }}
            aria-label="Send message"
            className="flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-white hover:bg-orange-50 text-stone-800 text-xs font-bold shadow-lg border border-stone-200/80 transition-all cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" />
            </span>
            <span>মেসেজ পাঠান</span>
          </button>

          <a
            href="https://wa.me/8801851121472"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => contact("WhatsApp")}
            aria-label="WhatsApp Support"
            className="flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-white hover:bg-emerald-50 text-stone-800 text-xs font-bold shadow-lg border border-stone-200/80 transition-all"
          >
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </span>
            <span>হোয়াটসঅ্যাপ</span>
          </a>

          <a
            href="tel:+8801851121472"
            onClick={() => contact("Phone Call")}
            aria-label="Call Support"
            className="flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold shadow-lg border border-stone-200/80 transition-all"
          >
            <span className="w-8 h-8 rounded-full bg-[#132A1E] text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <span>সরাসরি কল</span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close contact menu" : "Open contact menu"}
        className="w-[52px] h-[52px] rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shadow-[0_12px_28px_rgba(234,88,12,0.35)] transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Headphones className="w-5 h-5" />}
      </button>
    </div>
  );
}
