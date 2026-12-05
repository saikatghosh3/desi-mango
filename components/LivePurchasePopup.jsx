'use client';

import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

const notifications = [
  { name: 'তানভীর', amount: '৫ কেজি', product: 'আম', time: '৩ মিনিট আগে' },
  { name: 'নাঈম', amount: '৭ কেজি', product: 'আম', time: '২ মিনিট আগে' },
  { name: 'হাসান', amount: '১২ কেজি', product: 'আম', time: '৪ মিনিট আগে' },
  { name: 'রিয়াদ', amount: '৪ কেজি', product: 'আম', time: '১ মিনিট আগে' },
  { name: 'জুবায়ের', amount: '৮ কেজি', product: 'আম', time: '৫ মিনিট আগে' },
  { name: 'মাহিম', amount: '৫ কেজি', product: 'আম', time: '২ মিনিট আগে' },
  { name: 'ইমরান', amount: '৯ কেজি', product: 'আম', time: '৩ মিনিট আগে' },
  { name: 'আরিফ', amount: '১১ কেজি', product: 'আম', time: '১ মিনিট আগে' },
  { name: 'শাওন', amount: '২ কেজি', product: 'আম', time: '৪ মিনিট আগে' },
  { name: 'ফাহিম', amount: '৬ কেজি', product: 'আম', time: '২ মিনিট আগে' },
];

export default function LivePurchasePopup() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % notifications.length);
        setVisible(true);
      }, 600);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const notification = notifications[current];

  return (
    <div className="fixed left-4 bottom-5 z-40 hidden sm:block pointer-events-none">
      <div
        className={`bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-stone-200/80 px-4 py-3 flex items-center gap-3 max-w-xs transition-all duration-500 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
          <ShoppingBag className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-stone-700 truncate">
            <span className="font-bold text-stone-900">{notification.name}</span>{' '}
            <span>{notification.amount} {notification.product} অর্ডার করেছেন</span>
          </p>
          <p className="text-[11px] text-stone-400 mt-0.5">{notification.time}</p>
        </div>
      </div>
    </div>
  );
}
