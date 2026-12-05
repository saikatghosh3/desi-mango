"use client";

import { Phone } from "lucide-react";

const notices = [
  "সরাসরি রাজশাহীর বাগান থেকে ফর্ম-ফ্রেশ প্রিমিয়াম আম",
  "১০০% কেমিক্যাল-মুক্ত ও ক্যারাইড নিরাপদ আম",
  "সারাদেশে ক্যাশ অন ডেলিভারি সুবিধা",
  "গুণগত মান ও সঠিক ওজনের নিশ্চয়তা",
  "অর্ডার করতে কল করুন: +880 1851-121472",
];

export default function TopBar() {
  const items = [...notices, ...notices];

  return (
    <div className="w-full bg-[#111f17] text-white border-b border-[#b9975b]/20">
      <div className="h-10 sm:h-11 flex items-stretch">
        <div className="shrink-0 flex items-center px-4 sm:px-6 bg-[#111f17] border-r border-white/10 relative z-20">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8a96a] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c8a96a]" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#d6bc8a] whitespace-nowrap">
              সর্বশেষ আপডেট
            </span>
          </div>
        </div>

        <div className="relative flex-1 overflow-hidden min-w-0 bg-[#162820]">
          <div className="absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-[#162820] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-[#162820] to-transparent z-10 pointer-events-none" />

          <div className="ticker-marquee flex items-center h-full w-max">
            <div className="ticker-group flex items-center shrink-0">
              {items.map((text, i) => (
                <div key={`a-${i}`} className="flex items-center shrink-0">
                  <span className="px-5 sm:px-8 text-[11px] sm:text-[13px] text-stone-200/90 font-normal tracking-[0.01em] whitespace-nowrap">
                    {text}
                  </span>
                  <span className="text-[#b9975b]/70 text-[10px] shrink-0" aria-hidden="true">◆</span>
                </div>
              ))}
            </div>
            <div className="ticker-group flex items-center shrink-0" aria-hidden="true">
              {items.map((text, i) => (
                <div key={`b-${i}`} className="flex items-center shrink-0">
                  <span className="px-5 sm:px-8 text-[11px] sm:text-[13px] text-stone-200/90 font-normal tracking-[0.01em] whitespace-nowrap">
                    {text}
                  </span>
                  <span className="text-[#b9975b]/70 text-[10px] shrink-0" aria-hidden="true">◆</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <a
          href="tel:+8801851121472"
          className="hidden lg:flex shrink-0 items-center gap-2.5 px-5 xl:px-6 border-l border-white/10 bg-[#111f17] text-[12px] font-medium text-stone-200 hover:text-[#d6bc8a] transition-colors whitespace-nowrap z-20"
        >
          <Phone className="w-3.5 h-3.5 text-[#c8a96a]" />
          <span className="tracking-wide">+880 1851-121472</span>
        </a>
      </div>

      <style jsx>{`
        .ticker-marquee {
          animation: ticker-rtl 32s linear infinite;
          will-change: transform;
        }
        .ticker-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes ticker-rtl {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (max-width: 640px) {
          .ticker-marquee {
            animation-duration: 24s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
