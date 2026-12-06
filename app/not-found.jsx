"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  FileText,
  Home,
  Leaf,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

const TOTAL = 10;
const YEAR = new Date().getFullYear();

const quickLinks = [
  { label: "হোম পেজ", href: "/#home", icon: Home },
  { label: "আমসমূহ দেখুন", href: "/#best-selling", icon: ShoppingBag },
  { label: "প্রাইভেসি পলিসি", href: "/privacy-policy", icon: ShieldCheck },
  { label: "শর্তাবলী", href: "/terms", icon: FileText },
];

export default function NotFound() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(TOTAL);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (seconds <= 0) {
      router.replace("/");
      return;
    }
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, paused, router]);

  const progress = paused ? 100 : (seconds / TOTAL) * 100;

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#FAF8F3]">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-300/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-300/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/#home" className="group inline-flex w-fit items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#132A1E] ring-1 ring-amber-500/40 shadow-md shadow-emerald-950/20 transition-transform duration-300 group-hover:-rotate-6">
            <Leaf className="h-[18px] w-[18px] text-amber-400" strokeWidth={1.75} />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-[#FAF8F3]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-stone-900">
              দেশি <span className="text-orange-600">আম</span>
            </span>
            <span className="mt-1 text-[10px] font-medium text-emerald-700">রাজশাহীর খাঁটি আম</span>
          </div>
        </Link>

        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <div className="relative">
            <span className="select-none bg-gradient-to-b from-[#132A1E] to-emerald-700 bg-clip-text text-[5.5rem] font-extrabold leading-none tracking-tight text-transparent sm:text-[8rem] lg:text-[10rem]">
              404
            </span>
            <span className="absolute -right-3 -top-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-lg shadow-orange-600/30 sm:h-14 sm:w-14">
              <Leaf className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.75} />
            </span>
          </div>

          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-600">
            <Compass className="h-3.5 w-3.5 text-orange-600" />
            পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
          </span>

          <h1 className="mt-4 max-w-2xl text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
            আপনি যে পেজটি খুঁজছেন সেটি এখানে নেই
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
            লিংকটি ভুল বা পুরোনো হতে পারে, অথবা পেজটি সরিয়ে ফেলা হয়েছে। চিন্তা নেই—নিচের জনপ্রিয়
            লিংক থেকে আপনি সহজেই পছন্দের আম খুঁজে নিতে পারেন।
          </p>

          <div className="mt-8 w-full max-w-xl rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-stone-700">
              <Clock className="h-4 w-4 text-emerald-700" />
              {paused
                ? "অটো-রিডাইরেক্ট বন্ধ আছে"
                : `হোম পেজে নিয়ে যাওয়া হবে ${seconds} সেকেন্ডে`}
            </span>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-700 to-orange-500 transition-[width] duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/#home"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#132A1E] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/20 transition-colors hover:bg-orange-600"
              >
                <Home className="h-4 w-4" />
                <span>এখনই হোমে যান</span>
              </Link>
              {paused ? (
                <button
                  type="button"
                  onClick={() => {
                    setSeconds(TOTAL);
                    setPaused(false);
                  }}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>আবার চালু করুন</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPaused(true)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900"
                >
                  <span>এখানেই থাকুন</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-white px-4 py-3 text-sm font-semibold text-stone-700 shadow-sm transition-all hover:border-[#132A1E] hover:shadow-md"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                      <Icon className="h-4 w-4" />
                    </span>
                    {link.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-stone-300 transition-transform group-hover:translate-x-0.5 group-hover:text-orange-600" />
                </Link>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-stone-500 sm:text-sm">
            <a
              href="tel:+8801851121472"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-700"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-700" />
              +880 1851-121472
            </a>
            <a
              href="mailto:support@ammrit.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-700"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-700" />
              support@ammrit.com
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-700" />
              বাঘা, রাজশাহী
            </span>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-stone-400">
          © {YEAR} দেশি আম। সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </main>
  );
}
