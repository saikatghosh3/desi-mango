"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import AdminShell from "@/components/Admin/AdminShell";
import { getOrderStatusMeta } from "@/lib/orderStatus";
import toast from "react-hot-toast";
import {
  Users,
  Search,
  Phone,
  Mail,
  MessageCircle,
  RefreshCw,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Copy,
  X,
} from "lucide-react";

const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-sky-50 text-sky-700 border-sky-200",
  processing: "bg-indigo-50 text-indigo-700 border-indigo-200",
  shipped: "bg-violet-50 text-violet-700 border-violet-200",
  out_for_delivery: "bg-orange-50 text-orange-700 border-orange-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

const formatDate = (value) => {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
};

export default function AdminCustomersPage() {
  const { currentUser, loading } = useAuth();
  const [customers, setCustomers] = useState([]);
  const [busy, setBusy] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCustomers, setTotalCustomers] = useState(0);

  const authHeader = async () => ({
    Authorization: `Bearer ${await currentUser.getIdToken()}`,
  });

  const load = async () => {
    if (!currentUser) return;
    setBusy(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
        search: debouncedSearch,
      });
      const res = await fetch(`/api/admin/customers?${params.toString()}`, {
        headers: await authHeader(),
        cache: "no-store",
      });
      const data = await res.json();
      if (data?.success) {
        setCustomers(data.customers || []);
        setTotalPages(data.totalPages || 1);
        setTotalCustomers(data.totalCustomers || 0);
      } else {
        toast.error(data?.message || "কাস্টমার লোড করা যায়নি");
      }
    } catch {
      toast.error("কাস্টমার লোড করা যায়নি");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (currentUser) load();
  }, [currentUser, page, debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const copy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} কপি হয়েছে`);
    } catch {
      toast.error("কপি করা যায়নি");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-stone-600">
        Loading...
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-stone-600">
        Please login from /admin first.
      </div>
    );
  }

  return (
    <AdminShell
      title="Customers"
      subtitle="Every customer who has placed an order, with phone and email"
      headerActions={
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${busy ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="bg-white rounded-2xl border border-slate-200/80 px-5 py-4 inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Total Customers
              </p>
              <p className="text-xl font-bold text-slate-900">
                {totalCustomers.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="নাম, ফোন বা ইমেইল খুঁজুন"
              className="w-full border border-slate-200 pl-9 pr-8 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          {busy ? (
            <div className="p-12 flex items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-5 h-5 animate-spin" /> কাস্টমার লোড হচ্ছে...
            </div>
          ) : customers.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Users className="w-6 h-6" />
              </div>
              <p className="mt-3 font-semibold text-slate-700">কোনো কাস্টমার পাওয়া যায়নি</p>
              <p className="text-xs text-slate-500 mt-1">
                অর্ডার এলে কাস্টমার তথ্য এখানে স্বয়ংক্রিয়ভাবে জমা হবে।
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80">
                      <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Orders
                      </th>
                      <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Total Spent
                      </th>
                      <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Last Order
                      </th>
                      <th className="px-5 py-3.5 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customers.map((customer) => {
                      const meta = getOrderStatusMeta(customer.lastStatus);
                      return (
                        <tr key={customer.phone} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-[#132A1E] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                {(customer.name || "?").slice(0, 1).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-900 truncate">
                                  {customer.name || "Unknown"}
                                </p>
                                <span
                                  className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                    STATUS_STYLES[customer.lastStatus] ||
                                    STATUS_STYLES.pending
                                  }`}
                                >
                                  {meta.short}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <p className="text-xs text-slate-600 flex items-center gap-1.5">
                              <Phone className="w-3 h-3 text-slate-400" />
                              {customer.phone}
                            </p>
                            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                              <Mail className="w-3 h-3 text-slate-400" />
                              {customer.email || "No email"}
                            </p>
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <p className="text-sm font-bold text-slate-900">
                              {customer.orders}
                            </p>
                            <p className="text-[11px] text-slate-400">orders</p>
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <p className="text-sm font-bold text-emerald-700">
                              ৳{customer.totalSpent.toLocaleString()}
                            </p>
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <p className="text-sm text-slate-700">
                              {formatDate(customer.lastOrderAt)}
                            </p>
                            {customer.lastOrderId && (
                              <p className="text-[11px] text-slate-400 font-mono">
                                #{customer.lastOrderId}
                              </p>
                            )}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={`tel:${customer.phone}`}
                                className="w-8 h-8 flex items-center justify-center text-emerald-700 hover:bg-emerald-50 border border-emerald-200 rounded-lg transition-colors"
                                title="Call"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                              {customer.email && (
                                <a
                                  href={`mailto:${customer.email}`}
                                  className="w-8 h-8 flex items-center justify-center text-sky-700 hover:bg-sky-50 border border-sky-200 rounded-lg transition-colors"
                                  title="Email"
                                >
                                  <Mail className="w-3.5 h-3.5" />
                                </a>
                              )}
                              <a
                                href={`https://wa.me/88${customer.phone.replace(/\D/g, "").slice(-11)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 flex items-center justify-center text-emerald-700 hover:bg-emerald-50 border border-emerald-200 rounded-lg transition-colors"
                                title="WhatsApp"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() => copy(customer.phone, "ফোন নম্বর")}
                                className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                                title="Copy phone"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-slate-100">
                {customers.map((customer) => {
                  const meta = getOrderStatusMeta(customer.lastStatus);
                  return (
                    <div key={customer.phone} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-full bg-[#132A1E] text-white flex items-center justify-center text-sm font-bold shrink-0">
                            {(customer.name || "?").slice(0, 1).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 truncate">
                              {customer.name || "Unknown"}
                            </p>
                            <p className="text-xs text-slate-500">{customer.phone}</p>
                            <p className="text-xs text-slate-500 truncate">
                              {customer.email || "No email"}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                            STATUS_STYLES[customer.lastStatus] || STATUS_STYLES.pending
                          }`}
                        >
                          {meta.short}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-slate-50 rounded-xl p-2">
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">
                            Orders
                          </p>
                          <p className="text-sm font-bold text-slate-900">{customer.orders}</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-2">
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">
                            Spent
                          </p>
                          <p className="text-sm font-bold text-emerald-700">
                            ৳{customer.totalSpent.toLocaleString()}
                          </p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-2">
                          <p className="text-[10px] text-slate-400 font-semibold uppercase">
                            Last
                          </p>
                          <p className="text-xs font-semibold text-slate-700">
                            {formatDate(customer.lastOrderAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${customer.phone}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5" /> Call
                        </a>
                        {customer.email && (
                          <a
                            href={`mailto:${customer.email}`}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-bold"
                          >
                            <Mail className="w-3.5 h-3.5" /> Email
                          </a>
                        )}
                        <a
                          href={`https://wa.me/88${customer.phone.replace(/\D/g, "").slice(-11)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-emerald-200 text-emerald-700 text-xs font-bold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-slate-200/80 flex items-center justify-between flex-wrap gap-3 bg-slate-50/50">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Page <span className="font-bold text-slate-900">{page}</span> of{" "}
                <span className="font-bold text-slate-900">{totalPages}</span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 transition disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#132A1E] hover:bg-orange-600 text-white rounded-lg text-xs sm:text-sm font-semibold transition disabled:opacity-40 cursor-pointer"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
