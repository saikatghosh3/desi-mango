import Link from "next/link";
import { Leaf, ArrowLeft, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";

export default function LegalPageShell({
  eyebrow,
  title,
  accent,
  subtitle,
  updated,
  toc = [],
  children,
}) {
  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F3]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/#home" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#132A1E] ring-1 ring-amber-500/40 shadow-md shadow-emerald-950/20 transition-transform duration-300 group-hover:-rotate-6">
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

          <div className="flex items-center gap-2">
            <a
              href="tel:+8801851121472"
              className="hidden items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition-colors hover:border-stone-900 sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-700" />
              <span>হটলাইন</span>
            </a>
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 rounded-full bg-[#132A1E] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-950/20 ring-1 ring-amber-500/30 transition-colors hover:bg-orange-600 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>হোমে ফিরুন</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#132A1E] text-white">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-emerald-100/60"
          >
            <Link href="/#home" className="transition-colors hover:text-white">
              হোম
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-amber-300">{eyebrow}</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            {eyebrow}
          </span>

          <h1 className="mt-4 max-w-3xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            {title} <span className="text-amber-400">{accent}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/75 sm:text-base">
            {subtitle}
          </p>
          {updated && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-black/20 px-3.5 py-1.5 text-xs font-medium text-emerald-100/70">
              সর্বশেষ হালনাগাদ: {updated}
            </p>
          )}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
          <aside className="h-fit lg:sticky lg:top-24">
            <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-400">এই পেজে</p>
              <nav className="mt-3 space-y-1" aria-label="সূচিপত্র">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-[#FAF8F3] hover:text-stone-900"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-stone-200 pt-4">
                <p className="text-sm font-bold text-stone-900">সাহায্য দরকার?</p>
                <a
                  href="mailto:support@ammrit.com"
                  className="mt-2 flex items-center gap-2 text-sm text-stone-600 transition-colors hover:text-orange-700"
                >
                  <Mail className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span className="truncate">support@ammrit.com</span>
                </a>
                <a
                  href="tel:+8801851121472"
                  className="mt-1.5 flex items-center gap-2 text-sm text-stone-600 transition-colors hover:text-orange-700"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>+880 1851-121472</span>
                </a>
              </div>
            </div>
          </aside>

          <article className="min-w-0 space-y-6">{children}</article>
        </div>
      </section>

      <footer className="border-t border-emerald-900 bg-[#0F2419] px-4 py-10 text-emerald-100/70 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-base font-bold text-white">
              দেশি <span className="text-orange-400">আম</span>
            </p>
            <p className="mt-1 text-xs">রাজশাহীর খাঁটি ফরমালিন-মুক্ত আম</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            <Link href="/#home" className="transition-colors hover:text-white">
              হোম
            </Link>
            <Link href="/#products" className="transition-colors hover:text-white">
              অর্ডার
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              প্রাইভেসি পলিসি
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              শর্তাবলী
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              বাঘা, রাজশাহী
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function LegalSection({ id, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-lg font-bold tracking-tight text-stone-900 sm:text-xl">{title}</h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-stone-600 sm:text-[15px] [&_a]:font-medium [&_a]:text-orange-700 [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-stone-900 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

export function LegalNote({ children }) {
  return (
    <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
      <p className="text-sm leading-relaxed text-emerald-900 sm:text-[15px]">{children}</p>
    </div>
  );
}
