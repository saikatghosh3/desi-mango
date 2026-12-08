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
  PackageSearch,
} from "lucide-react";

const navItems = [
  { label: "হোম", href: "/#home" },
  { label: "আমের বৈশিষ্ট্য", href: "/#why" },
  { label: "রিভিউ", href: "/#reviews" },
  { label: "আমসমূহ", href: "/#best-selling" },
  { label: "প্রশ্নোত্তর", href: "/#faq" },
  { label: "পণ্যসমূহ", href: "/#products" },
];

const idOf = (href) => href.split("#")[1];

function Logo({ onClick }) {
  return (
    <Link href="/#home" onClick={onClick} className="group flex shrink-0 items-center gap-2.5">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#132A1E] shadow-md shadow-emerald-950/20 ring-1 ring-amber-500/40 transition-transform duration-300 group-hover:-rotate-6">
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
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <>
      <div className="hidden w-full bg-[#132A1E] text-stone-200 sm:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs font-medium sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="whitespace-nowrap">রাজশাহীর বাগান থেকে সরাসরি</span>
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Truck className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="whitespace-nowrap">সারাদেশে হোম ডেলিভারি</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-4 lg:gap-5">
            <Link
              href="/track"
              className="inline-flex items-center gap-1.5 font-semibold text-amber-300 transition-colors hover:text-amber-200"
            >
              <PackageSearch className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">অর্ডার ট্র্যাক</span>
            </Link>

            <a
              href="tel:+8801851121472"
              className="hidden items-center gap-1.5 transition-colors hover:text-amber-300 xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="whitespace-nowrap">হটলাইন: +880 1851-121472</span>
            </a>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-50 w-full bg-[#FAF8F3]/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 py-2 sm:px-5 lg:px-6">
          <header
            className={`rounded-2xl border border-stone-200/80 bg-[#FAF8F3]/96 backdrop-blur-xl transition-shadow duration-300 ${
              scrolled ? "shadow-lg shadow-stone-900/10" : "shadow-sm shadow-stone-900/5"
            }`}
          >
            <div className="flex h-16 items-center justify-between gap-3 px-3 sm:px-5">
              <Logo />

              <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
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
                        className={`absolute -bottom-0.5 left-3 right-3 h-0.5 origin-left rounded-full bg-orange-600 transition-transform duration-300 ${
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
                  className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#132A1E] py-2.5 pl-3.5 pr-3.5 text-xs font-semibold text-white shadow-lg shadow-emerald-950/20 ring-1 ring-amber-500/30 transition-all hover:bg-orange-600 hover:ring-orange-400/50 active:scale-[0.98] sm:pl-4 sm:pr-4 sm:text-sm"
                >
                  <ShoppingBag className="h-4 w-4 text-amber-300 transition-colors group-hover:text-white" />
                  <span>কার্ট / অর্ডার</span>
                  {totalCount > 0 && (
                    <span className="ml-0.5 min-w-[20px] rounded-full bg-amber-400 px-1.5 py-1 text-center text-[11px] font-bold leading-none text-stone-950">
                      {totalCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  aria-label="Open navigation menu"
                  aria-expanded={open}
                  onClick={() => setOpen(true)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-colors hover:border-stone-900 lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </header>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="fixed inset-0 bg-stone-950/50 backdrop-blur-xs" onClick={() => setOpen(false)} />

        <aside
          aria-label="Mobile Navigation"
          className={`fixed right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col border-l border-stone-200 bg-[#FAF8F3] shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="relative flex h-16 items-center justify-between bg-[#132A1E] px-5">
            <span className="text-base font-bold text-white">
              দেশি <span className="text-amber-400">আম</span> মেনু
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-stone-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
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
                  className={`relative flex items-center justify-between border-b border-stone-200/80 px-3.5 py-3.5 text-sm font-semibold transition-colors ${
                    isActive ? "text-emerald-900" : "text-stone-700 hover:text-orange-600"
                  }`}
                >
                  <span
                    className={`absolute bottom-2 left-0 top-2 w-[3px] origin-center rounded-full bg-orange-600 transition-transform duration-300 ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className={isActive ? "pl-2" : ""}>{item.label}</span>
                  <ChevronRight className={`h-4 w-4 ${isActive ? "text-orange-600" : "text-stone-400"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="space-y-2.5 border-t border-stone-200/80 bg-white p-4">
            <Link
              href="/track"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <PackageSearch className="h-4 w-4" />
              <span>অর্ডার ট্র্যাক করুন</span>
            </Link>
            <a
              href="tel:+8801851121472"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-stone-900"
            >
              <Phone className="h-4 w-4 text-emerald-700" />
              <span>হটলাইন: +880 1851-121472</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openCart();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/20 transition-colors hover:bg-orange-700"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>কার্ট / অর্ডার ({totalCount})</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
