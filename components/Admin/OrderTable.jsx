import {
  Trash2,
  Eye,
  Truck,
  Package,
  Send,
  RefreshCw,
  User,
  Phone,
  Mail,
  XCircle,
} from 'lucide-react';
import { getOrderStatusMeta } from '../../lib/orderStatus';

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-sky-50 text-sky-700 border-sky-200',
  processing: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  shipped: 'bg-violet-50 text-violet-700 border-violet-200',
  out_for_delivery: 'bg-orange-50 text-orange-700 border-orange-200',
  delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

function StatusBadge({ status }) {
  const meta = getOrderStatusMeta(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
        STATUS_STYLES[status] || STATUS_STYLES.pending
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {meta.short}
    </span>
  );
}

export default function OrderTable({
  data,
  onView,
  onUpdateStatus,
  onSendToCourier,
  onCheckCourierStatus,
  onDelete,
  activeTab,
  courierLoadingId,
}) {
  if (!data || data.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <Package className="w-7 h-7 text-slate-400" />
        </div>
        <h3 className="text-slate-900 font-bold text-base">No orders found</h3>
        <p className="text-slate-500 text-sm mt-1">
          There are no orders matching this filter right now.
        </p>
      </div>
    );
  }

  const shortId = (orderId) => orderId?.slice(-8).toUpperCase();

  const renderMobileActions = (item, orderId, isCourierLoading, isSentToCourier) => (
    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/70">
      <button
        type="button"
        onClick={() => onView(item)}
        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
      >
        <Eye className="w-3.5 h-3.5" /> View
      </button>

      {activeTab === 'pending' && (
        <button
          type="button"
          onClick={() => onUpdateStatus(orderId, 'confirmed')}
          className="flex-1 px-3 py-1.5 bg-[#132A1E] text-white text-xs font-semibold rounded-lg cursor-pointer"
        >
          Confirm Order
        </button>
      )}

      {activeTab === 'confirmed' && (
        <>
          <button
            type="button"
            onClick={() => onSendToCourier(orderId)}
            disabled={isCourierLoading || isSentToCourier}
            className="flex-1 px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-lg disabled:opacity-50 cursor-pointer"
          >
            {isCourierLoading
              ? 'Sending...'
              : isSentToCourier
                ? 'Courier Sent'
                : 'Send Courier'}
          </button>
          <button
            type="button"
            onClick={() => onUpdateStatus(orderId, 'delivered')}
            className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            Deliver
          </button>
        </>
      )}

      {activeTab === 'shipped' && (
        <>
          {isSentToCourier && (
            <button
              type="button"
              onClick={() => onCheckCourierStatus(orderId)}
              disabled={isCourierLoading}
              className="px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCourierLoading ? 'animate-spin' : ''}`} />
              Sync
            </button>
          )}
          <button
            type="button"
            onClick={() => onUpdateStatus(orderId, 'delivered')}
            className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            Deliver
          </button>
        </>
      )}

      {activeTab === 'delivered' && (
        <>
          {isSentToCourier && (
            <button
              type="button"
              onClick={() => onCheckCourierStatus(orderId)}
              disabled={isCourierLoading}
              className="px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCourierLoading ? 'animate-spin' : ''}`} />
              Sync
            </button>
          )}
          <button
            type="button"
            onClick={() => onDelete(orderId)}
            className="ml-auto p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
            title="Delete Order"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </>
      )}

      {['pending', 'confirmed', 'shipped'].includes(activeTab) && (
        <button
          type="button"
          onClick={() => onUpdateStatus(orderId, 'cancelled')}
          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
          title="Cancel Order"
        >
          <XCircle className="w-4 h-4" />
        </button>
      )}

      {activeTab === 'cancelled' && (
        <button
          type="button"
          onClick={() => onDelete(orderId)}
          className="ml-auto p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
          title="Delete Order"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Card List (< md) */}
      <div className="md:hidden space-y-3">
        {data.map((item) => {
          const orderId =
            typeof item._id === 'object' ? item._id?.$oid || item._id?.toString() : item._id;
          const isCourierLoading = courierLoadingId === orderId;
          const isSentToCourier = Boolean(item.courier?.sentAt || item.courier?.consignmentId);
          const itemCount = item.products?.length ?? item.items?.length ?? 0;

          return (
            <div
              key={orderId}
              className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-mono text-xs font-bold text-slate-500">
                    #{item.orderId || shortId(orderId)}
                  </span>
                  <h4 className="font-bold text-slate-900 text-base mt-0.5 truncate">
                    {item.customer?.name || 'Unknown Guest'}
                  </h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3" /> {item.customer?.phone || 'No phone'}
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                    <Mail className="w-3 h-3" /> {item.customer?.email || 'No email'}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <StatusBadge status={item.status} />
                  <p className="font-bold text-slate-900 text-base mt-1.5">
                    ৳{item.total?.toLocaleString() || 0}
                  </p>
                  <p className="text-[11px] text-slate-500">{itemCount} Products</p>
                </div>
              </div>

              {item.courier?.deliveryStatus && (
                <div className="inline-flex items-center px-2.5 py-1 bg-white text-slate-700 rounded-lg text-xs font-medium border border-slate-200">
                  <Truck className="w-3.5 h-3.5 mr-1.5 text-sky-600" />
                  {item.courier.deliveryStatus.replaceAll('_', ' ')}
                </div>
              )}

              {renderMobileActions(item, orderId, isCourierLoading, isSentToCourier)}
            </div>
          );
        })}
      </div>

      {/* Desktop Table (md+) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200/80">
              <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Order
              </th>
              <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-5 py-3.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Courier
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item) => {
              const orderId =
                typeof item._id === 'object' ? item._id?.$oid || item._id?.toString() : item._id;
              const isCourierLoading = courierLoadingId === orderId;
              const isSentToCourier = Boolean(item.courier?.sentAt || item.courier?.consignmentId);
              const itemCount = item.products?.length ?? item.items?.length ?? 0;

              return (
                <tr key={orderId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="font-mono text-sm font-bold text-slate-900 block">
                      #{item.orderId || shortId(orderId)}
                    </span>
                    <span className="text-xs text-slate-500 inline-flex items-center gap-1 mt-0.5">
                      <Package className="w-3 h-3" /> {itemCount} Products
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">
                          {item.customer?.name || 'Unknown Guest'}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {item.customer?.phone || 'No phone'}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 truncate">
                          <Mail className="w-3 h-3" /> {item.customer?.email || 'No email'}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <p className="text-sm font-bold text-slate-900">
                      ৳{item.total?.toLocaleString() || 0}
                    </p>
                    {item.discount > 0 ? (
                      <p className="text-[11px] text-emerald-600 font-semibold">
                        {item.coupon?.code || 'Coupon'} −৳{item.discount.toLocaleString()}
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-400 font-medium">Cash on Delivery</p>
                    )}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    {item.courier?.deliveryStatus ? (
                      <span className="inline-flex items-center px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium border border-slate-200">
                        <Truck className="w-3.5 h-3.5 mr-1.5 text-sky-600" />
                        {item.courier.deliveryStatus.replaceAll('_', ' ')}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Not assigned</span>
                    )}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onView(item)}
                        className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {activeTab === 'pending' && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(orderId, 'confirmed')}
                          className="h-8 px-3.5 bg-[#132A1E] hover:bg-orange-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                          Confirm
                        </button>
                      )}

                      {activeTab === 'confirmed' && (
                        <>
                          <button
                            type="button"
                            onClick={() => onSendToCourier(orderId)}
                            disabled={isCourierLoading || isSentToCourier}
                            className={`h-8 px-3 flex items-center gap-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                              isSentToCourier
                                ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                            }`}
                          >
                            <Send className="w-3 h-3" />
                            <span>
                              {isCourierLoading
                                ? 'Sending...'
                                : isSentToCourier
                                  ? 'Sent'
                                  : 'Send Courier'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(orderId, 'delivered')}
                            className="h-8 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            Deliver
                          </button>
                        </>
                      )}

                      {activeTab === 'shipped' && (
                        <>
                          {isSentToCourier && (
                            <button
                              type="button"
                              onClick={() => onCheckCourierStatus(orderId)}
                              disabled={isCourierLoading}
                              className="w-8 h-8 flex items-center justify-center text-amber-700 hover:bg-amber-50 border border-amber-200 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                              title="Sync Courier Status"
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${isCourierLoading ? 'animate-spin' : ''}`}
                              />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(orderId, 'delivered')}
                            className="h-8 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            Deliver
                          </button>
                        </>
                      )}

                      {activeTab === 'delivered' && (
                        <>
                          {isSentToCourier && (
                            <button
                              type="button"
                              onClick={() => onCheckCourierStatus(orderId)}
                              disabled={isCourierLoading}
                              className="w-8 h-8 flex items-center justify-center text-amber-700 hover:bg-amber-50 border border-amber-200 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                              title="Sync Courier Status"
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${isCourierLoading ? 'animate-spin' : ''}`}
                              />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onDelete(orderId)}
                            className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Order"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}

                      {['pending', 'confirmed', 'shipped'].includes(activeTab) && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(orderId, 'cancelled')}
                          className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Cancel Order"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}

                      {activeTab === 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => onDelete(orderId)}
                          className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
