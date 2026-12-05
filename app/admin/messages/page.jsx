"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/firebase/AuthContext";
import AdminShell from "@/components/Admin/AdminShell";
import { Trash2, Loader2, RefreshCw, Phone, MessageSquare } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminMessagesPage() {
  const { currentUser, loading } = useAuth();
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(true);

  const authHeader = async () => ({ Authorization: `Bearer ${await currentUser.getIdToken()}` });

  const load = async () => {
    if (!currentUser) return;
    setBusy(true);
    try {
      const res = await fetch("/api/contact", { headers: await authHeader(), cache: "no-store" });
      const data = await res.json();
      if (data?.success) setMessages(data.data || []);
      else toast.error(data?.error || "Failed to load messages");
    } catch { toast.error("Failed to load messages"); }
    finally { setBusy(false); }
  };

  useEffect(() => { if (currentUser) load(); }, [currentUser]);

  const remove = async (id) => {
    if (!confirm("Delete this message?")) return;
    const res = await fetch(`/api/contact?id=${id}`, { method: "DELETE", headers: await authHeader() });
    const data = await res.json();
    if (data?.success) { toast.success("Message deleted"); setMessages((r) => r.filter((x) => x._id !== id)); }
    else toast.error(data?.error || "Delete failed");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-stone-600">Loading...</div>;
  if (!currentUser) return <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-stone-600">Please login from /admin first.</div>;

  return (
    <AdminShell title="Messages" subtitle="Customer contact messages from the website">
      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm text-stone-500">Messages submitted from the contact sidebar.</p>
        <button onClick={load} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-sm font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer">
          <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
        {busy ? (
          <div className="p-10 flex items-center justify-center gap-3 text-stone-500"><Loader2 className="w-5 h-5 animate-spin" /> Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="p-10 text-center text-stone-500">No messages yet.</div>
        ) : (
          <div className="divide-y divide-stone-100">
            {messages.map((m) => (
              <div key={m._id} className="p-5 flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
                    <p className="font-semibold text-stone-900">{m.name}</p>
                    <a href={`tel:${m.phone}`} className="inline-flex items-center gap-1.5 text-sm text-emerald-700 hover:underline">
                      <Phone className="w-3.5 h-3.5" /> {m.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-stone-600 leading-relaxed">
                    <MessageSquare className="w-4 h-4 mt-0.5 text-stone-400 shrink-0" />
                    <p>{m.message}</p>
                  </div>
                  {m.createdAt && <p className="mt-2 text-xs text-stone-400">{new Date(m.createdAt).toLocaleString("bn-BD")}</p>}
                </div>
                <div className="shrink-0">
                  <button onClick={() => remove(m._id)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer">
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
