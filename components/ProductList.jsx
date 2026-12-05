'use client';

import { Check } from 'lucide-react';

export default function ProductList({ allProducts, selectedProducts, toggleProduct }) {
  if (!allProducts || allProducts.length === 0) {
    return (
      <div className="bg-[#FAF8F3] border border-stone-200 rounded-2xl p-10 text-center text-stone-500">
        বর্তমানে কোনো পণ্য পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {allProducts.map((p) => {
        const isSelected = Boolean(selectedProducts.find((item) => item._id === p._id));
        return (
          <div
            key={p._id}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            onClick={() => toggleProduct(p)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleProduct(p);
              }
            }}
            className={`group flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer select-none ${
              isSelected
                ? 'border-emerald-600 bg-emerald-50/50 shadow-sm'
                : 'border-stone-200/80 bg-[#FAF8F3] hover:bg-white hover:border-stone-300'
            }`}
          >
            {/* Selection Indicator */}
            <div
              className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                isSelected
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-stone-300 group-hover:border-emerald-500'
              }`}
            >
              {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>

            {/* Product Thumbnail */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white border border-stone-200/80 shrink-0">
              <img
                src={p.image || '/placeholder.svg'}
                alt={p.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-bold text-stone-900 text-base truncate">{p.name}</h4>
                <span
                  className={`font-bold text-base shrink-0 ${
                    isSelected ? 'text-emerald-700' : 'text-stone-900'
                  }`}
                >
                  ৳{p.price}
                </span>
              </div>
              {p.weight && (
                <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-600 mt-1">
                  {p.weight}
                </span>
              )}
              {p.description && (
                <p className="text-xs sm:text-sm text-stone-500 line-clamp-1 mt-1">
                  {p.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
