"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "../app/store/cardStore";
import {
  Menu,
  X,
  ShoppingBag,
  Phone,
  Leaf,
  ChevronRight,
  Truck,
  MapPin,
  CalendarDays,
  Clock3,
  PackageSearch,
} from "lucide-react";

const navItems = [
  { label: "হোম", href: "/#home" },
  { label: "আমের বৈশিষ্ট্য", href: "/#why" },
  { label: "রিভিউ", href: "/#reviews" },
  { label: "আমসমূহ", href: "/#best-selling" },
  { label: "প্রশ্নোত্তর", href: "/#faq" },
  { label: "অর্ডার", href: "/#products" },
];

const idOf = (href) => href.split("#")[1];

function Logo({ onClick }) {
  return (
    <Link href="/#home" onClick={onClick} className="flex items-center gap-2.5 group shrink-0">
      <div className="relative w-10 h-10 rounded-xl bg-[#132A1E] flex items-center justify-center ring-1 ring-amber-500/40 shadow-md shadow-emerald-950/20 transition-transform duration-300 group-hover:-rotate-6">
        <Leaf className="w-[18px] h-[18px] text-amber-400" strokeWidth={1.75} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-[#FAF8F3]" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight text-stone-900">
          দেশি <span className="text-orange-600">আম</span>
        </span>
        <span className="mt-1 text-[10px] font-medium text-emerald-700">রাজশাহীর খাঁটি আম</span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [now, setNow] = useState(null);
  const { items, openCart } = useCartStore();
  const totalCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // lock scroll + Esc to close for the mobile drawer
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

  // header shadow after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const targets = navItems
      .map((n) => {
        const id = idOf(n.href);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const dateText = now
    ? now.toLocaleDateString("bn-BD", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
  const timeText = now
    ? now.toLocaleTimeString("bn-BD", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      })
    : "";

  return (
    <>
      {/* Top info bar */}
      <div className="hidden sm:block w-full bg-[#132A1E] text-stone-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-9 text-xs font-medium">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              রাজশাহীর বাগান থেকে সরাসরি
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-amber-400" />
              সারাদেশে হোম ডেলিভারি
            </span>
          </div>

          <div className="flex items-center gap-4 lg:gap-5">
            <Link
              href="/track"
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold transition-colors"
            >
              <PackageSearch className="w-3.5 h-3.5" />
              অর্ডার ট্র্যাক
            </Link>

            <span className="hidden md:inline-flex items-center gap-1.5 text-stone-300">
              <CalendarDays className="w-3.5 h-3.5 text-amber-400" />
              <span suppressHydrationWarning>{dateText}</span>
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-stone-300 tabular-nums">
              <Clock3 className="w-3.5 h-3.5 text-amber-400" />
              <span suppressHydrationWarning>{timeText}</span>
            </span>

            <a
              href="tel:+8801851121472"
              className="hidden xl:inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>হটলাইন: +880 1851-121472</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main header (contained, floating) */}
      <div className="sticky top-0 z-50 w-full bg-[#FAF8F3]/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 sm:px-5 lg:px-6 py-2">
          <header
            className={`rounded-2xl border border-stone-200/80 bg-[#FAF8F3]/96 backdrop-blur-xl transition-shadow duration-300 ${
              scrolled
                ? "shadow-lg shadow-stone-900/10"
                : "shadow-sm shadow-stone-900/5"
            }`}
          >
            <div className="flex items-center justify-between gap-3 px-3 sm:px-5 h-16">
              <Logo />

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
                {navItems.map((item) => {
                  const isActive = active === idOf(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setActive(idOf(item.href))}
                      aria-current={isActive ? "true" : undefined}
                      className={`group relative px-3 py-2 text-sm font-semibold transition-colors ${
                        isActive ? "text-stone-900" : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-orange-600 origin-left transition-transform duration-300 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={openCart}
                  aria-label="Open cart and order sidebar"
                  className="group relative inline-flex items-center gap-2 bg-[#132A1E] hover:bg-orange-600 text-white pl-3.5 pr-3.5 sm:pl-4 sm:pr-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-950/20 ring-1 ring-amber-500/30 hover:ring-orange-400/50 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300 group-hover:text-white transition-colors" />
                  <span>কার্ট / অর্ডার</span>
                  {totalCount > 0 && (
                    <span className="ml-0.5 min-w-[20px] px-1.5 py-1 text-[11px] font-bold rounded-full bg-amber-400 text-stone-950 leading-none text-center">
                      {totalCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  aria-label="Open navigation menu"
                  aria-expanded={open}
                  onClick={() => setOpen(true)}
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-300 bg-white text-stone-800 hover:border-stone-900 transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </header>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="fixed inset-0 bg-stone-950/50 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        />

        <aside
          aria-label="Mobile Navigation"
          className={`fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-[#FAF8F3] border-l border-stone-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* drawer header */}
          <div className="relative flex items-center justify-between px-5 h-16 bg-[#132A1E]">
            <span className="text-base font-bold text-white">
              দেশি <span className="text-amber-400">আম</span> মেনু
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-full flex items-center justify-center text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-500/70 to-transparent" />
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
            {navItems.map((item) => {
              const isActive = active === idOf(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActive(idOf(item.href));
                    setOpen(false);
                  }}
                  className={`relative flex items-center justify-between px-3.5 py-3.5 border-b border-stone-200/80 text-sm font-semibold transition-colors ${
                    isActive ? "text-emerald-900" : "text-stone-700 hover:text-orange-600"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-orange-600 transition-transform duration-300 origin-center ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className={isActive ? "pl-2" : ""}>{item.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 ${isActive ? "text-orange-600" : "text-stone-400"}`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-stone-200/80 bg-white space-y-2.5">
            <Link
              href="/track"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <PackageSearch className="w-4 h-4" />
              <span>অর্ডার ট্র্যাক করুন</span>
            </Link>
            <a
              href="tel:+8801851121472"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-stone-300 text-xs font-semibold text-stone-700 hover:border-stone-900 transition-colors"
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
              className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-lg shadow-orange-600/20 transition-colors"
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
