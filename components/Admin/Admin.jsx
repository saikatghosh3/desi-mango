'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import OrderDetailsModal from '../OrderDetailsModal/OrderDetailsModal';
import AdminShell from './AdminShell';
import StatsCard from './StatsCard';
import TabList from './FilterTabs';
import OrderTable from './OrderTable';
import { useAuth } from '../../lib/firebase/AuthContext';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase/firebase.config';
import {
  ShoppingBag,
  Package,
  Banknote,
  Search,
  Wallet,
  Plus,
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  X,
} from 'lucide-react';

export default function Admin() {
  const { currentUser, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('pending');
  const [data, setData] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [stats, setStats] = useState({ orders: 0, products: 0, revenue: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [courierLoadingId, setCourierLoadingId] = useState(null);
  const [isCheckingCourier, setIsCheckingCourier] = useState(false);
  const [courierMessage, setCourierMessage] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminAuth', 'true');
      }
    } catch {
      setLoginError('ভুল ইমেইল বা পাসওয়ার্ড');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminAuth');
    }
    setEmail('');
    setPassword('');
    setLoginError('');
  };

  const getAuthHeader = async () => {
    const token = await currentUser.getIdToken();
    return { Authorization: `Bearer ${token}` };
  };

  const fetchStats = async () => {
    try {
      const authHeader = await getAuthHeader();
      const fetchWithCheck = async (url) => {
        const res = await fetch(url, { headers: authHeader });
        const payload = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(payload?.error || payload?.message || `Fetch failed: ${res.status}`);
        }
        return payload;
      };
      const [oRes, pRes, rRes] = await Promise.all([
        fetchWithCheck('/api/admin/total-orders'),
        fetchWithCheck('/api/admin/total-products'),
        fetchWithCheck('/api/admin/total-revenue'),
      ]);
      setStats({
        orders: oRes.count || 0,
        products: pRes.count || 0,
        revenue: rRes.revenue || 0,
      });
    } catch (err) {
      console.error('Stats load failed:', err.message);
    }
  };

  const fetchData = async () => {
    try {
      const authHeader = await getAuthHeader();
      const res = await fetch(
        `/api/orders?status=${activeTab}&page=${currentPage}&limit=10&search=${debouncedSearch}`,
        { headers: authHeader },
      );
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result?.message || result?.error || `Fetch failed: ${res.status}`);
      }
      if (result.orders) {
        setData(result.orders);
        setTotalPages(result.totalPages || 1);
      }
    } catch (err) {
      console.error('Data load failed', err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchStats();
      fetchData();
    }
  }, [activeTab, currentUser, currentPage, debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, debouncedSearch]);

  const handleUpdateStatus = async (id, newStatus) => {
    const authHeader = await getAuthHeader();
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...authHeader },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) fetchData();
  };

  const handleSendToCourier = async (id) => {
    setCourierLoadingId(id);
    setCourierMessage(null);
    try {
      const authHeader = await getAuthHeader();
      const res = await fetch(`/api/orders/${id}/send-courier`, {
        method: 'POST',
        headers: authHeader,
      });
      const result = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(result?.message || 'Courier send failed');
      }

      setCourierMessage({
        type: 'success',
        text: result?.message || 'Order sent to courier successfully',
      });
      fetchData();
      fetchStats();
    } catch (err) {
      setCourierMessage({
        type: 'error',
        text: err.message || 'Courier send failed',
      });
    } finally {
      setCourierLoadingId(null);
    }
  };

  const handleCheckCourierStatus = async (id) => {
    setCourierLoadingId(id);
    setCourierMessage(null);
    try {
      const authHeader = await getAuthHeader();
      const res = await fetch(`/api/orders/${id}/courier-status`, {
        headers: authHeader,
      });
      const result = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(result?.message || 'Courier status check failed');
      }

      setCourierMessage({
        type: 'success',
        text: `Courier status: ${result?.deliveryStatus || 'unknown'}`,
      });
      fetchData();
    } catch (err) {
      setCourierMessage({
        type: 'error',
        text: err.message || 'Courier status check failed',
      });
    } finally {
      setCourierLoadingId(null);
    }
  };

  const handleCheckCourierBalance = async () => {
    setIsCheckingCourier(true);
    setCourierMessage(null);
    try {
      const authHeader = await getAuthHeader();
      const res = await fetch('/api/courier/balance', {
        headers: authHeader,
      });
      const result = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(result?.message || 'Courier credential check failed');
      }

      setCourierMessage({
        type: 'success',
        text: `Courier API connected. Balance: ৳${result?.currentBalance ?? 0}`,
      });
    } catch (err) {
      setCourierMessage({
        type: 'error',
        text: err.message || 'Courier credential check failed',
      });
    } finally {
      setIsCheckingCourier(false);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('আপনি কি নিশ্চিতভাবে এই অর্ডারটি ডিলিট করতে চান?')) return;
    try {
      const authHeader = await getAuthHeader();
      const res = await fetch(`/api/orders/${id}`, {
        method: 'DELETE',
        headers: authHeader,
      });
      if (res.ok) {
        fetchData();
        fetchStats();
      }
    } catch (err) {
      console.error('Delete failed', err);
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
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-stone-200/80 p-7 sm:p-9">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-stone-900 mt-4">দেশি আম অ্যাডমিন</h1>
            <p className="text-stone-500 text-sm mt-1">
              Sign in to manage orders, courier & products
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@deshiam.com"
                  className="w-full border border-stone-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-stone-200 rounded-xl pl-10 pr-10 py-3 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-rose-700 text-xs font-medium bg-rose-50 border border-rose-200 p-3 rounded-xl">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#132A1E] hover:bg-orange-600 py-3.5 rounded-xl text-white text-sm font-bold transition-colors shadow-sm disabled:opacity-60 cursor-pointer"
            >
              {isLoggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <AdminShell
      title="Orders Dashboard"
      subtitle="Monitor orders, courier dispatches, and store revenue"
      userEmail={currentUser.email}
      onLogout={handleLogout}
      headerActions={
        <Link
          href="/AddProduct"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add Product</span>
        </Link>
      }
    >
      <div className="space-y-6">
        {/* KPI Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <StatsCard
            title="Total Orders"
            value={stats.orders.toLocaleString()}
            subtitle="All recorded store orders"
            icon={ShoppingBag}
            tone="blue"
          />
          <StatsCard
            title="Total Products"
            value={stats.products.toLocaleString()}
            subtitle="Active & draft catalog items"
            icon={Package}
            tone="emerald"
          />
          <StatsCard
            title="Total Revenue"
            value={`৳${stats.revenue.toLocaleString()}`}
            subtitle="Lifetime gross order value"
            icon={Banknote}
            tone="amber"
          />
        </div>

        {/* Orders Management Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <TabList activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search name, phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-slate-200 pl-9 pr-8 py-2 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleCheckCourierBalance}
                disabled={isCheckingCourier}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Wallet className="w-4 h-4 text-emerald-700" />
                <span>{isCheckingCourier ? 'Checking...' : 'Check Courier'}</span>
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5">
            {courierMessage && (
              <div
                className={`mb-4 rounded-xl px-4 py-3 text-sm font-medium flex items-center justify-between ${
                  courierMessage.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                <span>{courierMessage.text}</span>
                <button
                  type="button"
                  onClick={() => setCourierMessage(null)}
                  className="text-current opacity-60 hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <OrderTable
              data={data}
              activeTab={activeTab}
              onView={setSelectedOrder}
              onUpdateStatus={handleUpdateStatus}
              onSendToCourier={handleSendToCourier}
              onCheckCourierStatus={handleCheckCourierStatus}
              onDelete={handleDeleteOrder}
              courierLoadingId={courierLoadingId}
            />
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-slate-200/80 flex items-center justify-between flex-wrap gap-3 bg-slate-50/50">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Page <span className="font-bold text-slate-900">{currentPage}</span> of{' '}
                <span className="font-bold text-slate-900">{totalPages}</span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 transition disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  className="px-3.5 py-1.5 bg-[#132A1E] hover:bg-orange-600 text-white rounded-lg text-xs sm:text-sm font-semibold transition disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </AdminShell>
  );
}
