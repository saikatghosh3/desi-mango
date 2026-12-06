import { Suspense } from 'react';
import TrackClient from './TrackClient';

export const metadata = {
  title: 'অর্ডার ট্র্যাক করুন | দেশি আম',
  description:
    'আপনার অর্ডার আইডি ও মোবাইল নম্বর দিয়ে দেশি আমের অর্ডার ডেলিভারি স্ট্যাটাস লাইভ ট্র্যাক করুন।',
  alternates: { canonical: '/track' },
};

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center text-stone-500 font-medium">
          লোডিং...
        </div>
      }
    >
      <TrackClient />
    </Suspense>
  );
}
