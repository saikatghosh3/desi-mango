"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "../app/store/cardStore";
import { Menu, X, ShoppingBag, Phone, Sparkles, ChevronRight } from "lucide-react";

const navItems = [
  { label: "হোম", href: "/#home" },
  { label: "আমের বৈশিষ্ট্য", href: "/#why" },
  { label: "রিভিউ", href: "/#reviews" },
  { label: "আমসমূহ", href: "/#best-selling" },
  { label: "অর্ডার", href: "/#products" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { items, openCart } = useCartStore();
  const totalCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="w-full bg-[#FAF8F3]/96 backdrop-blur-xl border-b border-stone-200/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <Link href="/#home" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-stone-900">
                মিষ্টি<span className="text-orange-600">আম</span>
              </span>
              <span className="text-[10px] font-medium text-emerald-700">রাজশাহীর খাঁটি আম</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-200/50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:+8801851121472"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-stone-600 hover:text-emerald-800 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>+880 1851-121472</span>
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart and order sidebar"
              className="relative inline-flex items-center gap-2 bg-[#132A1E] hover:bg-orange-600 text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>কার্ট / অর্ডার</span>
              {totalCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-amber-400 text-stone-950 leading-none">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-800 hover:bg-stone-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] md:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="fixed inset-0 bg-stone-950/50 backdrop-blur-xs" onClick={() => setOpen(false)} />

        <aside
          aria-label="Mobile Navigation"
          className={`fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-[#FAF8F3] border-l border-stone-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-stone-200/80 bg-white">
            <span className="text-base font-bold text-stone-900">
              মিষ্টি<span className="text-orange-600">আম</span> মেনু
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-stone-700 hover:text-orange-600 hover:bg-white transition-all"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-stone-200/80 bg-white space-y-2.5">
            <a
              href="tel:+8801851121472"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>হটলাইন: +880 1851-121472</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openCart();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>কার্ট / অর্ডার ({totalCount})</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
