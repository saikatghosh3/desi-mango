"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import AdminShell from "@/components/Admin/AdminShell";
import { couponDiscountLabel } from "@/lib/coupons";
import toast from "react-hot-toast";
import {
  BadgePercent,
  CalendarClock,
  CheckCircle2,
  Copy,
  Loader2,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  Search,
  Tag,
  Trash2,
  X,
} from "lucide-react";

const emptyForm = {
  code: "",
  description: "",
  type: "percent",
  value: "",
  minOrder: "",
  maxDiscount: "",
  usageLimit: "",
  expiresAt: "",
  active: true,
};

const formatDate = (value) => {
  if (!value) return "কোনো মেয়াদ নেই";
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

export default function AdminCouponsPage() {
  const { currentUser, loading } = useAuth();
  const [coupons, setCoupons] = useState([]);
  const [busy, setBusy] = useState(true);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const authHeader = async () => ({
    Authorization: `Bearer ${await currentUser.getIdToken()}`,
  });

  const load = async () => {
    if (!currentUser) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/coupons", {
        headers: await authHeader(),
        cache: "no-store",
      });
      const data = await res.json();
      if (data?.success) setCoupons(data.coupons || []);
      else toast.error(data?.message || "কুপন লোড করা যায়নি");
    } catch {
      toast.error("কুপন লোড করা যায়নি");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (currentUser) load();
  }, [currentUser]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return coupons;
    return coupons.filter(
      (coupon) =>
        coupon.code.toLowerCase().includes(term) ||
        (coupon.description || "").toLowerCase().includes(term),
    );
  }, [coupons, search]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (coupon) => {
    setEditingId(coupon.id);
    setForm({
      code: coupon.code,
      description: coupon.description || "",
      type: coupon.type,
      value: String(coupon.value ?? ""),
      minOrder: coupon.minOrder ? String(coupon.minOrder) : "",
      maxDiscount: coupon.maxDiscount ? String(coupon.maxDiscount) : "",
      usageLimit: coupon.usageLimit ? String(coupon.usageLimit) : "",
      expiresAt: coupon.expiresAt ? String(coupon.expiresAt).slice(0, 10) : "",
      active: Boolean(coupon.active),
    });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.code.trim() || !form.value) {
      toast.error("কুপন কোড ও ছাড়ের মান দিন");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        code: form.code,
        description: form.description,
        type: form.type,
        value: Number(form.value),
        minOrder: Number(form.minOrder) || 0,
        maxDiscount: form.type === "percent" ? Number(form.maxDiscount) || 0 : 0,
        usageLimit: Number(form.usageLimit) || 0,
        expiresAt: form.expiresAt || null,
        active: form.active,
      };

      const res = await fetch(
        editingId ? `/api/admin/coupons/${editingId}` : "/api/admin/coupons",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json", ...(await authHeader()) },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "কুপন সংরক্ষণ করা যায়নি");
      }

      toast.success(data.message || "সফল হয়েছে");
      resetForm();
      load();
    } catch (err) {
      toast.error(err.message || "কুপন সংরক্ষণ করা যায়নি");
    } finally {
      setSaving(false);
    }
  };

  const toggleCoupon = async (coupon) => {
    setBusyId(coupon.id);
    try {
      const res = await fetch(`/api/admin/coupons/${coupon.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(await authHeader()) },
        body: JSON.stringify({ active: !coupon.active }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "আপডেট করা যায়নি");
      }
      setCoupons((list) =>
        list.map((item) =>
          item.id === coupon.id ? { ...item, active: !coupon.active } : item,
        ),
      );
      toast.success(coupon.active ? "কুপন নিষ্ক্রিয় করা হয়েছে" : "কুপন সক্রিয় করা হয়েছে");
    } catch (err) {
      toast.error(err.message || "আপডেট করা যায়নি");
    } finally {
      setBusyId(null);
    }
  };

  const deleteCoupon = async (coupon) => {
    if (!window.confirm(`"${coupon.code}" কুপনটি ডিলিট করতে চান?`)) return;
    setBusyId(coupon.id);
    try {
      const res = await fetch(`/api/admin/coupons/${coupon.id}`, {
        method: "DELETE",
        headers: await authHeader(),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "ডিলিট করা যায়নি");
      }
      setCoupons((list) => list.filter((item) => item.id !== coupon.id));
      if (editingId === coupon.id) resetForm();
      toast.success("কুপন ডিলিট হয়েছে");
    } catch (err) {
      toast.error(err.message || "ডিলিট করা যায়নি");
    } finally {
      setBusyId(null);
    }
  };

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("কোড কপি হয়েছে");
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
      title="Coupons"
      subtitle="Create and manage discount coupons for the storefront"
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
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Form */}
        <div className="xl:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-bold text-slate-900 flex items-center gap-2">
                <BadgePercent className="w-5 h-5 text-orange-600" />
                {editingId ? "কুপন এডিট করুন" : "নতুন কুপন তৈরি করুন"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> বাতিল
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                কুপন কোড <span className="text-rose-500">*</span>
              </label>
              <input
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="SUMMER10"
                maxLength={30}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm uppercase tracking-wide focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  ছাড়ের ধরন
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-white"
                >
                  <option value="percent">পার্সেন্ট (%)</option>
                  <option value="fixed">ফিক্সড (৳)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  মান <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                  placeholder={form.type === "percent" ? "10" : "100"}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  সর্বনিম্ন অর্ডার (৳)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.minOrder}
                  onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
                  placeholder="0"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  সর্বোচ্চ ছাড় (৳)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.maxDiscount}
                  onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                  placeholder="0"
                  disabled={form.type !== "percent"}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none disabled:bg-slate-50 disabled:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  ব্যবহারসীমা
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.usageLimit}
                  onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
                  placeholder="0 = আনলিমিটেড"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  মেয়াদ শেষ
                </label>
                <input
                  type="date"
                  value={form.expiresAt}
                  onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                বর্ণনা (ঐচ্ছিক)
              </label>
              <input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="যেমন: ঈদ অফার — সব আমে ১০% ছাড়"
                maxLength={160}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="w-4 h-4 accent-emerald-600"
              />
              কুপনটি সক্রিয় থাকবে
            </label>

            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#132A1E] hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : editingId ? (
                <Pencil className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              {editingId ? "কুপন আপডেট করুন" : "কুপন তৈরি করুন"}
            </button>
          </form>
        </div>

        {/* List */}
        <div className="xl:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
            <div className="p-4 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-slate-500" />
                  সব কুপন
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{coupons.length} টি কুপন</p>
              </div>
              <div className="relative w-full sm:w-56">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="কোড বা বর্ণনা খুঁজুন"
                  className="w-full border border-slate-200 pl-9 pr-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>
            </div>

            {busy ? (
              <div className="p-10 flex items-center justify-center gap-3 text-slate-500">
                <Loader2 className="w-5 h-5 animate-spin" /> কুপন লোড হচ্ছে...
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-10 text-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <BadgePercent className="w-6 h-6" />
                </div>
                <p className="mt-3 font-semibold text-slate-700">কোনো কুপন নেই</p>
                <p className="text-xs text-slate-500 mt-1">
                  বাম দিকের ফর্ম থেকে নতুন কুপন তৈরি করুন।
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filtered.map((coupon) => {
                  const expired =
                    coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now();
                  const limitReached =
                    coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit;
                  const isBusy = busyId === coupon.id;

                  return (
                    <div key={coupon.id} className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-bold text-slate-900 bg-slate-100 border border-slate-200 px-2 py-1 rounded-lg">
                              {coupon.code}
                            </span>
                            <button
                              type="button"
                              onClick={() => copyCode(coupon.code)}
                              className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                              title="Copy code"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                coupon.active && !expired && !limitReached
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              {!coupon.active
                                ? "নিষ্ক্রিয়"
                                : expired
                                  ? "মেয়াদোত্তীর্ণ"
                                  : limitReached
                                    ? "সীমা শেষ"
                                    : "সক্রিয়"}
                            </span>
                          </div>

                          <p className="text-sm font-semibold text-slate-800 mt-2">
                            {couponDiscountLabel(coupon)}
                          </p>
                          {coupon.description && (
                            <p className="text-xs text-slate-500 mt-0.5">{coupon.description}</p>
                          )}

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px] text-slate-500">
                            <span>সর্বনিম্ন: ৳{coupon.minOrder.toLocaleString()}</span>
                            <span>
                              ব্যবহার: {coupon.usedCount}
                              {coupon.usageLimit > 0 ? ` / ${coupon.usageLimit}` : " / ∞"}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <CalendarClock className="w-3 h-3" />
                              {formatDate(coupon.expiresAt)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEdit(coupon)}
                            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                            title="Edit"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCoupon(coupon)}
                            disabled={isBusy}
                            className={`p-2 rounded-lg border cursor-pointer disabled:opacity-50 ${
                              coupon.active
                                ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                                : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            }`}
                            title={coupon.active ? "Deactivate" : "Activate"}
                          >
                            {isBusy ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : coupon.active ? (
                              <Power className="w-3.5 h-3.5" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCoupon(coupon)}
                            disabled={isBusy}
                            className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-50"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
