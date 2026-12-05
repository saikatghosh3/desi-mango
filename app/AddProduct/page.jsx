'use client';

import AddProductForm from '@/components/Forms/AddProductForm';
import AdminShell from '@/components/Admin/AdminShell';
import Link from 'next/link';
import { useAuth } from '@/lib/firebase/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/firebase.config';
import { Lock } from 'lucide-react';

export default function AddProductPage() {
  const { currentUser, loading } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminAuth');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-stone-200 rounded-3xl p-8 text-center shadow-lg">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-4 text-orange-600">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-stone-900 mb-2">Admin login required</h1>
          <p className="text-stone-500 text-sm mb-6">
            প্রোডাক্ট ম্যানেজ করতে অনুগ্রহ করে অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।
          </p>
          <Link
            href="/admin"
            className="inline-flex w-full justify-center rounded-xl bg-[#132A1E] hover:bg-orange-600 px-4 py-3 text-sm font-bold text-white transition-colors"
          >
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <AdminShell
      title="Products & Inventory"
      subtitle="Create, update, publish, or remove mango products"
      userEmail={currentUser.email}
      onLogout={handleLogout}
    >
      <AddProductForm />
    </AdminShell>
  );
}
