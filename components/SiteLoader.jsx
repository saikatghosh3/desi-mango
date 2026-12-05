"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function SiteLoader() {
  const [show, setShow] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1400);
    const t2 = setTimeout(() => setShow(false), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#FAF8F3] transition-opacity duration-500 ${fade ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      aria-label="Loading"
      role="status"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
      </div>

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative mb-7">
          <div className="absolute inset-0 rounded-[28px] bg-orange-400/20 blur-2xl scale-125 animate-pulse" />
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-[28px] bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 shadow-[0_20px_50px_-15px_rgba(234,88,12,0.55)] flex items-center justify-center">
            <Sparkles className="w-9 h-9 sm:w-11 sm:h-11 text-white" />
          </div>
          <div className="absolute -inset-3 rounded-[32px] border border-orange-300/40 animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]" />
        </div>

        <p className="text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-emerald-800/80 mb-2">
          Rajshahi's Fresh Mango
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
          মিষ্টি <span className="text-orange-600">আম</span>
        </h1>
        <p className="mt-3 text-sm text-stone-500 max-w-xs">
          সরাসরি রাজশাহীর বাগান থেকে আপনার দোরগোড়়ায়
        </p>

        <div className="mt-8 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.3s]" />
          <span className="h-2 w-2 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.15s]" />
          <span className="h-2 w-2 rounded-full bg-emerald-600 animate-bounce" />
        </div>
      </div>
    </div>
  );
}
