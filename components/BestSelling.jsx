'use client';

import { useEffect, useState, useRef } from 'react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useCartStore } from '../app/store/cardStore';
import { addToCart, viewContent } from '../lib/fpixel';
import { toast } from 'react-toastify';
import { ChevronLeft, ChevronRight, ShoppingBag, Star, AlertCircle } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function BestSelling({ onOrderClick }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const handleAddToCart = (product, e) => {
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    addItem(product);
    viewContent({
      id: product._id,
      name: product.name,
      price: product.price,
    });
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
    });

    toast.success(`${product.name} কার্টে যোগ করা হয়েছে!`, {
      position: 'bottom-right',
      autoClose: 2000,
    });
  };

  const handleOrderClick = (product) => {
    handleAddToCart(product, null);
    if (onOrderClick) onOrderClick();
    openCart();
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products/get');
        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.error || 'API Error: ' + res.status);
        }

        if (result.success && result.data) {
          setProducts(result.data.slice(0, 8));
        } else {
          setError(result.error || 'প্রোডাক্ট ডাটা পাওয়া যায়নি');
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message || 'প্রোডাক্ট লোড করতে সমস্যা হয়েছে। পরে চেষ্টা করুন।');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="w-full py-16 px-4 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-2xl border border-stone-200 p-4 animate-pulse space-y-4">
                <div className="aspect-[4/3] bg-stone-200 rounded-xl" />
                <div className="h-4 bg-stone-200 rounded w-3/4" />
                <div className="h-3 bg-stone-100 rounded w-1/2" />
                <div className="h-10 bg-stone-200 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full py-16 px-4 bg-[#FAF8F3]">
        <div className="max-w-xl mx-auto text-center bg-rose-50 border border-rose-200 rounded-2xl p-6">
          <AlertCircle className="w-8 h-8 text-rose-500 mx-auto mb-2" />
          <p className="text-rose-800 font-semibold">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="best-selling-slider w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3">
            জনপ্রিয় সংগ্রহ
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight">
            আমাদের সেরা আমগুলো
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600">
            বাছাইকৃত সেরা মানের আম, সতেজ প্যাকিং এবং নির্ভরযোগ্য ডেলিভারিতে আপনার দরজায়।
          </p>
        </div>

        <div className="relative">
          <button
            ref={prevRef}
            aria-label="Previous products"
            className="product-prev flex absolute left-2 md:-left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/95 md:bg-white border border-stone-200 text-stone-700 shadow-md hover:bg-stone-50 hover:scale-105 active:scale-95 items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            ref={nextRef}
            aria-label="Next products"
            className="product-next flex absolute right-2 md:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/95 md:bg-white border border-stone-200 text-stone-700 shadow-md hover:bg-stone-50 hover:scale-105 active:scale-95 items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-12 !px-1"
          >
            {products.map((product) => (
            <SwiperSlide key={product._id} className="h-auto">
              <div className="h-full bg-[#FAF8F3] hover:bg-white rounded-2xl border border-stone-200/80 overflow-hidden flex flex-col transition-all duration-200 hover:shadow-lg group">
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={product.image || '/placeholder.svg'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.weight && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-stone-800 text-xs font-bold shadow-xs">
                      {product.weight}
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-1 text-amber-500 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="text-xs text-stone-500 font-medium ml-1">(৫.০)</span>
                  </div>

                  <h3 className="font-bold text-stone-900 text-lg line-clamp-1">{product.name}</h3>
                  <p className="text-stone-500 text-xs sm:text-sm line-clamp-2 mt-1 flex-1">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-200/70">
                    <span className="text-xl font-bold text-emerald-800">৳{product.price}</span>
                    <button
                      type="button"
                      onClick={() => handleOrderClick(product)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#132A1E] hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>অর্ডার করুন</span>
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
      </div>
    </section>
  );
}
