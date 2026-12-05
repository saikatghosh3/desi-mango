// "use client";

// import { ShieldCheck, Truck, BadgeCheck, Clock, PackageCheck, Headphones, Leaf, Banknote } from "lucide-react";

// const serviceCards = [
//   {
//     icon: ShieldCheck,
//     title: "কোয়ালিটি গ্যারান্টি",
//     description: "প্রতিটি আম বাছাই করা হয় মান নিয়ন্ত্রণ করে, যাতে আপনি পান সেরা অভিজ্ঞতা।",
//     tone: "emerald",
//   },
//   {
//     icon: Leaf,
//     title: "কেমিক্যালমুক্ত ও নিরাপদ",
//     description: "ফরমালিন ও ক্ষতিকর কেমিক্যাল মুক্ত আম সরাসরি বাগান থেকে সংগ্রহ করা হয়।",
//     tone: "green",
//   },
//   {
//     icon: PackageCheck,
//     title: "নিরাপদ প্যাকেজিং",
//     description: "আম নষ্ট না হয় সেজন্য শক্তিশালী ও পরিষ্কার প্যাকেজিং ব্যবহার করা হয়।",
//     tone: "amber",
//   },
//   {
//     icon: Truck,
//     title: "সারাদেশে ডেলিভারি",
//     description: "ঢাকাসহ সারাদেশে দ্রুত ও যত্নসহকারে ডেলিভারি করা হয়।",
//     tone: "orange",
//   },
//   {
//     icon: Banknote,
//     title: "ক্যাশ অন ডেলিভারি",
//     description: "পণ্য হাতে পেয়ে পেমেন্ট করার সুবিধা, তাই অর্ডার করা নিরাপদ ও সহজ।",
//     tone: "stone",
//   },
//   {
//     icon: Headphones,
//     title: "রেসপন্সিভ সাপোর্ট",
//     description: "অর্ডার বা ডেলিভারি সম্পর্কে প্রয়োজনে আমরা দ্রুত সাড়া দিই।",
//     tone: "teal",
//   },
// ];

// const toneStyles = {
//   emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
//   green: "bg-green-50 text-green-700 border-green-100",
//   amber: "bg-amber-50 text-amber-700 border-amber-100",
//   orange: "bg-orange-50 text-orange-700 border-orange-100",
//   stone: "bg-stone-100 text-stone-700 border-stone-200",
//   teal: "bg-teal-50 text-teal-700 border-teal-100",
// };

// export default function SafetySection() {
//   return (
//     <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white" id="safety">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
//           <div className="lg:col-span-4">
//             <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-4">
//               <BadgeCheck className="w-3.5 h-3.5" />
//               সুরক্ষা ও সেবা
//             </span>
//             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
//               আমাদের ডেলিভারি ও নিশ্চয়তা
//             </h2>
//             <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
//               শুধু আম বিক্রি নয়—আমরা নিশ্চিত করি মান, নিরাপত্তা এবং নির্ভরযোগ্য সার্ভিস।
//             </p>

//             <div className="mt-8 bg-[#FAF8F3] border border-stone-200/80 rounded-2xl p-5 space-y-4">
//               <div className="flex items-start gap-3">
//                 <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-orange-600 shrink-0">
//                   <Clock className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="font-semibold text-stone-900 text-sm">দ্রুত প্রসেসিং</p>
//                   <p className="text-xs text-stone-500 mt-0.5">অর্ডার কনফার্ম হলেই প্যাকেজিং প্রস্তুত শুরু করি।</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-emerald-700 shrink-0">
//                   <BadgeCheck className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="font-semibold text-stone-900 text-sm">বিশ্বাসযোগ্য সার্ভিস</p>
//                   <p className="text-xs text-stone-500 mt-0.5">কাস্টমার সন্তুষ্টি আমাদের প্রথম অগ্রাধিকার।</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
//             {serviceCards.map((card, idx) => {
//               const Icon = card.icon;
//               return (
//                 <div key={idx} className="bg-[#FAF8F3] rounded-2xl border border-stone-200/70 p-6 hover:bg-white hover:shadow-md hover:border-stone-200 transition-all duration-200">
//                   <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${toneStyles[card.tone]}`}>
//                     <Icon className="w-6 h-6" />
//                   </div>
//                   <h3 className="text-base font-bold text-stone-900">{card.title}</h3>
//                   <p className="mt-2 text-sm text-stone-600 leading-relaxed">{card.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



// new code start
"use client";

import {
  ShieldCheck,
  Truck,
  BadgeCheck,
  Clock,
  PackageCheck,
  Headphones,
  Leaf,
  Banknote,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "কোয়ালিটি গ্যারান্টি",
    description: "প্রতিটি আম বাছাই করা হয় মান নিয়ন্ত্রণ করে, যাতে আপনি পান সেরা অভিজ্ঞতা।",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  {
    icon: Leaf,
    title: "কেমিক্যালমুক্ত ও নিরাপদ",
    description: "ফরমালিন ও ক্ষতিকর কেমিক্যাল মুক্ত আম সরাসরি বাগান থেকে সংগ্রহ করা হয়।",
    tone: "bg-green-50 text-green-700 border-green-100",
  },
  {
    icon: PackageCheck,
    title: "নিরাপদ প্যাকেজিং",
    description: "আম নষ্ট না হয় সেজন্য শক্তিশালী ও পরিষ্কার প্যাকেজিং ব্যবহার করা হয়।",
    tone: "bg-amber-50 text-amber-700 border-amber-100",
  },
  {
    icon: Truck,
    title: "সারাদেশে ডেলিভারি",
    description: "ঢাকাসহ সারাদেশে দ্রুত ও যত্নসহকারে ডেলিভারি করা হয়।",
    tone: "bg-orange-50 text-orange-700 border-orange-100",
  },
  {
    icon: Banknote,
    title: "ক্যাশ অন ডেলিভারি",
    description: "পণ্য হাতে পেয়ে পেমেন্ট করার সুবিধা, তাই অর্ডার করা নিরাপদ ও সহজ।",
    tone: "bg-stone-100 text-stone-700 border-stone-200",
  },
  {
    icon: Headphones,
    title: "রেসপন্সিভ সাপোর্ট",
    description: "অর্ডার বা ডেলিভারি সম্পর্কে প্রয়োজনে আমরা দ্রুত সাড়া দিই।",
    tone: "bg-teal-50 text-teal-700 border-teal-100",
  },
];

export default function SafetySection() {
  return (
    <section className="w-full bg-[#FAF8F3] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24" id="safety">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: intro */}
          <div className="lg:col-span-4">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <BadgeCheck className="h-3.5 w-3.5" />
              সুরক্ষা ও সেবা
            </span>
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-stone-900 sm:text-3xl lg:text-4xl">
              আমাদের ডেলিভারি ও নিশ্চয়তা
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              শুধু আম বিক্রি নয়—আমরা নিশ্চিত করি মান, নিরাপত্তা এবং নির্ভরযোগ্য সার্ভিস।
            </p>

            <div className="mt-8 rounded-2xl border border-stone-200/80 bg-[#FAF8F3] p-5">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-900">দ্রুত প্রসেসিং</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
                    অর্ডার কনফার্ম হলেই প্যাকেজিং প্রস্তুত শুরু করি।
                  </p>
                </div>
              </div>
              <div className="my-4 border-t border-stone-200" />
              <div className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-900">বিশ্বাসযোগ্য সার্ভিস</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
                    কাস্টমার সন্তুষ্টি আমাদের প্রথম অগ্রাধিকার।
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: services, no cards */}
          <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {services.map(({ icon: Icon, title, description, tone }) => (
              <div key={title} className="flex items-start gap-4 border-t border-stone-200 py-6 sm:py-8">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-stone-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
} 
// new code end  