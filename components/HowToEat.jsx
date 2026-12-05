'use client';

export default function HowToEat() {
  const ways = [
    {
      title: 'তাজা ও পুষ্টিকর আম',
      emoji: '🥭',
      description: 'সরাসরি গাছপাকা আম খাওয়ার মজাই আলাদা। এতে প্রচুর পরিমাণে ভিটামিন সি এবং ফাইবার থাকে যা শরীরের জন্য উপকারী।',
    },
    {
      title: 'ঠান্ডা ম্যাঙ্গো শেক',
      emoji: '🥤',
      description: 'গরমের দুপুরে এক গ্লাস ঠান্ডা ম্যাঙ্গো শেক প্রাণ জুড়িয়ে দেয়। দুধ, চিনি আর পাকা আমের মিশ্রণে এটি তৈরি করা সহজ।',
    },
    {
      title: 'টক-মিষ্টি আমের আচার',
      emoji: '🍯',
      description: 'কাঁচা আম দিয়ে তৈরি আচার রোদে শুকিয়ে বা তেলে ভিজিয়ে সারা বছর সংরক্ষণ করা যায়, যা খাবারের স্বাদ বাড়িয়ে দেয়।',
    },
    {
      title: 'সুস্বাদু আম-সত্ত্ব',
      emoji: '🍱',
      description: 'পাকা আমের রস জ্বাল দিয়ে পাতলা করে শুকিয়ে তৈরি করা হয় আম-সত্ত্ব। এটি ছোট-বড় সবার কাছে একটি প্রিয় মুখরোচক খাবার।',
    },
    {
      title: 'স্বাস্থ্যকর ফ্রুট সালাদ',
      emoji: '🥗',
      description: 'অন্যান্য ফলের সাথে আমের টুকরো মিশিয়ে দারুণ সালাদ তৈরি করা যায়। এটি সকালের নাস্তায় বা বিকেলের স্ন্যাকস হিসেবে চমৎকার।',
    },
    {
      title: 'আমের চাটনি ও সস',
      emoji: '🥣',
      description: 'কাঁচা আমের ঝাল-মিষ্টি চাটনি ভাতের সাথে বা বিকেলের নাস্তায় ডিনারের অনুষঙ্গ হিসেবে দারুণ জনপ্রিয়।',
    },
    {
      title: 'ফ্রোজেন ম্যাঙ্গো স্লাইস',
      emoji: '❄️',
      description: 'আমের স্লাইস ডিপ ফ্রিজে রেখে আইসক্রিমের বিকল্প হিসেবে খাওয়া যায়, যা প্রাকৃতিকভাবে মিষ্টি এবং স্বাস্থ্যকর।',
    },
    {
      title: 'ঐতিহ্যবাহী আম-দুধ-ভাত',
      emoji: '🍚',
      description: 'বাঙালি ঐতিহ্যে গরম ভাতের সাথে পাকা আম এবং দুধ মাখিয়ে খাওয়ার রীতি যুগ যুগ ধরে চলে আসছে।',
    },
  ];

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3">
            স্বাদ ও ব্যবহার
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
            নানাভাবে উপভোগ করুন রাজশাহীর আম
          </h2>
          <p className="text-stone-600 mt-2.5 text-sm sm:text-base">
            তাজা ফল হিসেবে খাওয়া থেকে শুরু করে ঐতিহ্যবাহী সব রেসিপিতে দেশি আমের অনন্য ব্যবহার
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ways.map((way, index) => (
            <div
              key={index}
              className="group bg-white hover:bg-white rounded-2xl p-6 border border-stone-200/80 hover:border-orange-200 hover:shadow-lg transition-all duration-200 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-stone-200/80 flex items-center justify-center text-2xl mb-4 group-hover:scale-105 transition-transform shadow-xs">
                {way.emoji}
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{way.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{way.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
