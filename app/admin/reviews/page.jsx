"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/firebase/AuthContext";
import AdminShell from "@/components/Admin/AdminShell";
import { Star, Trash2, EyeOff, Eye, Loader2, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminReviewsPage() {
  const { currentUser, loading } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [busy, setBusy] = useState(true);

  const authHeader = async () => ({ Authorization: `Bearer ${await currentUser.getIdToken()}` });

  const load = async () => {
    if (!currentUser) return;
    setBusy(true);
    try {
      const res = await fetch("/api/reviews/admin", { headers: await authHeader(), cache: "no-store" });
      const data = await res.json();
      if (data?.success) setReviews(data.data || []);
      else toast.error(data?.error || "Failed to load reviews");
    } catch { toast.error("Failed to load reviews"); }
    finally { setBusy(false); }
  };

  useEffect(() => { if (currentUser) load(); }, [currentUser]);

  const remove = async (id) => {
    if (!confirm("Delete this review?")) return;
    const res = await fetch(`/api/reviews/admin?id=${id}`, { method: "DELETE", headers: await authHeader() });
    const data = await res.json();
    if (data?.success) { toast.success("Review deleted"); setReviews((r) => r.filter((x) => x._id !== id)); }
    else toast.error(data?.error || "Delete failed");
  };

  const toggleStatus = async (r) => {
    const next = r.status === "hidden" ? "approved" : "hidden";
    const res = await fetch("/api/reviews/admin", { method: "PATCH", headers: { "Content-Type": "application/json", ...(await authHeader()) }, body: JSON.stringify({ id: r._id, status: next }) });
    const data = await res.json();
    if (data?.success) { setReviews((list) => list.map((x) => x._id === r._id ? { ...x, status: next } : x)); toast.success(next === "hidden" ? "Review hidden" : "Review approved"); }
    else toast.error(data?.error || "Update failed");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-stone-600">Loading...</div>;
  if (!currentUser) return <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-stone-600">Please login from /admin first.</div>;

  return (
    <AdminShell title="Reviews" subtitle="Manage customer reviews shown on the website">
      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm text-stone-500">Approved reviews appear on the homepage instantly after refresh/event.</p>
        <button onClick={load} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer">
          <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
        {busy ? (
          <div className="p-10 flex items-center justify-center gap-3 text-stone-500"><Loader2 className="w-5 h-5 animate-spin" /> Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="p-10 text-center text-stone-500">No reviews yet.</div>
        ) : (
          <div className="divide-y divide-stone-100">
            {reviews.map((r) => (
              <div key={r._id} className="p-5 flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <p className="font-semibold text-stone-900">{r.name}</p>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${r.status === "hidden" ? "bg-stone-100 text-stone-600" : "bg-emerald-50 text-emerald-700"}`}>
                      {r.status === "hidden" ? "Hidden" : "Approved"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[1,2,3,4,5].map((s) => <Star key={s} className={`w-4 h-4 ${s <= (r.rating||5) ? "fill-amber-400 text-amber-400" : "text-stone-200"}`} />)}
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">{r.message}</p>
                  {r.phone && <p className="mt-2 text-xs text-stone-400">{r.phone}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => toggleStatus(r)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer">
                    {r.status === "hidden" ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {r.status === "hidden" ? "Approve" : "Hide"}
                  </button>
                  <button onClick={() => remove(r._id)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
