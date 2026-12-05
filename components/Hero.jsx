"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { ArrowRight, CheckCircle2, ShieldCheck, ChevronLeft, ChevronRight, Truck, BadgeCheck, Leaf } from "lucide-react";
import { useCartStore } from "../app/store/cardStore";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const heroSlides = [
  {
    src: "/langra.png",
    badge: "১০০% ফরমালিনমুক্ত রাজশাহীর আম",
    title: "রাজশাহীর সেরা",
    highlight: "ফ্রেশ ল্যাংড়া আম",
    subtitle: "বাগান থেকে সরাসরি সংগ্রহ করা, কেমিক্যালমুক্ত ও প্রাকৃতিকভাবে পাকানো ল্যাংড়া আম এখন আপনার দোরগোড়়ায়।",
  },
  {
    src: "/himsagor.png",
    badge: "প্রিমিয়াম কোয়ালিটি",
    title: "মিষ্টি ও সুগন্ধি",
    highlight: "হিমসাগর আম",
    subtitle: "রেশমি শাঁস, অসাধারণ স্বাদ আর বিশ্বাসের সাথে পৌঁছে দিচ্ছি সেরা হিমসাগর আম।",
  },
  {
    src: "/gopalvhog.png",
    badge: "গার্ডেন ফ্রেশ পিক",
    title: "ঐতিহ্যবাহী স্বাদের",
    highlight: "গোপালভোগ আম",
    subtitle: "মৌসুমের সেরা গোপালভোগ আম—তাজা, সুস্বাদু এবং যত্নসহকারে প্যাক করা।",
  },
  {
    src: "/amropaly.png",
    badge: "টপ রেটেড পছন্দ",
    title: "প্রিমিয়াম মানের",
    highlight: "আম্রপালি আম",
    subtitle: "সুন্দর রং, মিষ্টি স্বাদ আর নিয়মিত মান নিয়ন্ত্রণে নির্বাচিত সেরা আম্রপালি আম।",
  },
];

export default function Hero({ onOrderClick }) {
  const openCart = useCartStore((state) => state.openCart);

  const handleOrder = () => {
    if (onOrderClick) onOrderClick();
    openCart();
  };

  return (
    <section className="relative w-full bg-[#0f1a14] overflow-hidden">
      <div className="relative">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true, el: ".hero-main-pagination" }}
          navigation={{ prevEl: ".hero-main-prev", nextEl: ".hero-main-next" }}
          loop
          speed={800}
          className="hero-main-swiper w-full"
        >
          {heroSlides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[760px] flex items-center">
                <Image
                  src={slide.src}
                  alt={slide.highlight}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-sm">
                      <ShieldCheck className="w-4 h-4 text-emerald-300" />
                      <span>{slide.badge}</span>
                    </div>

                    <div className="mt-6 space-y-4">
                      <p className="text-amber-300 text-sm sm:text-base font-semibold tracking-wide uppercase">
                        মৌসুমের সেরা কালেকশন
                      </p>
                      <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-[1.12] tracking-tight">
                        <span className="block">{slide.title}</span>
                        <span className="block text-orange-400 mt-1">{slide.highlight}</span>
                      </h1>
                      <p className="text-stone-200 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
                        {slide.subtitle}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3 text-white">
                        <Leaf className="w-4 h-4 text-emerald-300" />
                        <span className="text-sm font-medium">কেমিক্যালমুক্ত</span>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3 text-white">
                        <BadgeCheck className="w-4 h-4 text-amber-300" />
                        <span className="text-sm font-medium">১০০% কোয়ালিটি নিশ্চিত</span>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3 text-white">
                        <Truck className="w-4 h-4 text-orange-300" />
                        <span className="text-sm font-medium">সারা দেশে ডেলিভারি</span>
                      </div>
                    </div>

                    <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <button
                        type="button"
                        onClick={handleOrder}
                        className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-orange-600 hover:bg-orange-500 text-white text-sm sm:text-base font-bold rounded-xl shadow-lg shadow-orange-950/20 transition-all active:scale-[0.98] cursor-pointer"
                      >
                        <span>অর্ডার করুন</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <a
                        href="#products"
                        className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-sm text-white text-sm sm:text-base font-semibold rounded-xl border border-white/20 transition-colors"
                      >
                        <span>সব আম দেখুন</span>
                      </a>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-stone-200">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        নিরাপদ প্যাকেজিং
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ক্যাশ অন ডেলিভারি
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="Previous slide"
          className="hero-main-prev absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className="hero-main-next absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20">
          <div className="hero-main-pagination flex items-center justify-center gap-2"></div>
        </div>
      </div>

      <div className="relative z-10 bg-[#FAF8F3] border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: "সন্তুষ্ট কাস্টমার", value: "৫,০০০+" },
              { label: "সফল ডেলিভারি", value: "১০,০০০+" },
              { label: "প্রাকৃতিক নিরাপদ আম", value: "১০০%" },
              { label: "ক্যাশ অন ডেলিভারি", value: "সারাদেশে" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-xl px-4 py-4 border border-stone-200/70 text-center shadow-sm"
              >
                <p className="text-xl sm:text-2xl font-bold text-stone-900">{stat.value}</p>
                <p className="text-xs sm:text-sm text-stone-500 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
