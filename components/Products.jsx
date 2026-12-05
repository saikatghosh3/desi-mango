"use client";

import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { viewContent, addToCart } from "../lib/fpixel";
import ProductList from "./ProductList";
import { useCartStore } from "../app/store/cardStore";
import { ShoppingBag, Sparkles } from "lucide-react";

export default function CheckoutPage() {
  const [allProducts, setAllProducts] = useState([]);
  const {
    items: selectedProducts,
    toggleProduct: storeToggleProduct,
    openCart,
  } = useCartStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products/get")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAllProducts(data.data);
          viewContent({
            name: "Main Product List",
            id: "main_product_list",
            price: 0,
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleProduct = (product) => {
    const exists = selectedProducts.find((p) => p._id === product._id);
    storeToggleProduct(product);
    if (!exists) {
      addToCart({
        id: product._id,
        name: product.name,
        price: product.price,
      });
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center bg-white">
        <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-stone-600 font-semibold">প্রোডাক্ট লোড হচ্ছে...</p>
      </div>
    );
  }

  return (
    <section className="bg-[#FAF8F3]" id="products">
      <Toaster position="top-right" />

      <div className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>সহজ অর্ডার প্রক্রিয়া</span>
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
            আপনার পছন্দের আম বেছে নিন
          </h2>
          <p className="text-stone-600 mt-2.5 text-sm sm:text-base">
            আম সিলেক্ট করুন, তারপর কার্ট থেকে অর্ডার সম্পন্ন করুন।
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-orange-600" />
              <span>পণ্য নির্বাচন করুন</span>
            </h3>
            <button
              type="button"
              onClick={openCart}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200/80 transition-colors cursor-pointer"
            >
              {selectedProducts.length} টি পণ্য নির্বাচিত - কার্ট দেখুন
            </button>
          </div>
          <ProductList
            allProducts={allProducts}
            selectedProducts={selectedProducts}
            toggleProduct={toggleProduct}
          />
        </div>
      </div>
    </section>
  );
}
