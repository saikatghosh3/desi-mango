"use client";

import Link from "next/link";
import { Facebook, Phone, Instagram, Send, MapPin, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0F2419] text-emerald-100/75 pt-16 pb-10 px-4 sm:px-6 lg:px-8 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                দেশি <span className="text-orange-400">আম</span>
              </h2>
              <p className="text-xs font-medium text-emerald-300 mt-1">রাজশাহীর খাঁটি ফরমালিন-মুক্ত আম</p>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              রাজশাহীর সেরা বাগান থেকে সরাসরি সংগ্রহ করা তাজা ও কেমিক্যাল-মুক্ত আম।
              বিশুদ্ধতা এবং বিশ্বাসই আমাদের মূল শক্তি।
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 hover:text-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/8801851121472"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">কুইক লিংক</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "হোম", href: "/#home" },
                { label: "আমের বৈশিষ্ট্য", href: "/#why" },
                { label: "প্যাকেজিং", href: "/#packaging" },
                { label: "অর্ডার করুন", href: "/#products" },
                { label: "অর্ডার ট্র্যাক", href: "/track" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-orange-300 transition-colors inline-flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-orange-400/70" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">যোগাযোগ</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span>বাঘা, রাজশাহী, বাংলাদেশ</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a href="tel:+8801851121472" className="hover:text-white transition-colors">+880 1851-121472</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a href="mailto:support@ammrit.com" className="hover:text-white transition-colors">support@ammrit.com</a>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl border border-white/10 h-fit">
            <h4 className="text-sm font-bold text-white mb-2">আপডেট পান</h4>
            <p className="text-xs text-emerald-100/60 mb-4 leading-relaxed">
              নতুন আমের সিজন এবং অফারের খবর সবার আগে জানুন।
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="আপনার ইমেইল"
                className="w-full bg-black/25 border border-white/10 rounded-xl py-2.5 pl-3.5 pr-11 text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:border-orange-400/60 transition-all"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-lg transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-emerald-100/55">
          <p>© {currentYear} দেশি আম। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">প্রাইভেসি পলিসি</Link>
            <Link href="/terms" className="hover:text-white transition-colors">শর্তাবলী</Link>
            <Link href="/#home" className="hover:text-orange-300 transition-colors inline-flex items-center gap-1">
              <span>উপরে যান</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
