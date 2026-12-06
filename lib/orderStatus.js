export const ORDER_STATUS_META = {
  pending: {
    label: 'অর্ডার গ্রহণ',
    short: 'Pending',
    description: 'আমরা আপনার অর্ডারটি পেয়েছি।',
    step: 0,
  },
  confirmed: {
    label: 'অর্ডার নিশ্চিত',
    short: 'Confirmed',
    description: 'আমাদের টিম অর্ডারটি যাচাই ও নিশ্চিত করেছে।',
    step: 1,
  },
  processing: {
    label: 'প্যাকিং চলছে',
    short: 'Processing',
    description: 'আপনার আম যত্নসহকারে প্যাক করা হচ্ছে।',
    step: 2,
  },
  shipped: {
    label: 'কুরিয়ারে হস্তান্তর',
    short: 'Shipped',
    description: 'পার্সেলটি ডেলিভারি কুরিয়ারে পাঠানো হয়েছে।',
    step: 3,
  },
  out_for_delivery: {
    label: 'ডেলিভারির পথে',
    short: 'Out for delivery',
    description: 'আপনার পার্সেলটি ঠিকানার দিকে যাচ্ছে।',
    step: 4,
  },
  delivered: {
    label: 'ডেলিভারি সম্পন্ন',
    short: 'Delivered',
    description: 'অর্ডারটি সফলভাবে পৌঁছে দেওয়া হয়েছে।',
    step: 5,
  },
  cancelled: {
    label: 'অর্ডার বাতিল',
    short: 'Cancelled',
    description: 'অর্ডারটি বাতিল করা হয়েছে।',
    step: -1,
  },
};

export const ALL_ORDER_STATUSES = Object.keys(ORDER_STATUS_META);

export const TRACKING_STEPS = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'out_for_delivery',
  'delivered',
];

export const ADMIN_TAB_GROUPS = {
  pending: ['pending'],
  confirmed: ['confirmed', 'processing'],
  shipped: ['shipped', 'out_for_delivery'],
  delivered: ['delivered'],
  cancelled: ['cancelled'],
};

export const getOrderStatusMeta = (status) =>
  ORDER_STATUS_META[status] || ORDER_STATUS_META.pending;

export const normalizePhoneDigits = (phone = '') =>
  String(phone).replace(/\D/g, '').slice(-11);

export const buildStatusTimeline = (order = {}) => {
  const history = Array.isArray(order.statusHistory)
    ? order.statusHistory.filter((entry) => entry && entry.status)
    : [];

  const entries = history.map((entry, index) => ({
    status: entry.status,
    at: entry.at || entry.createdAt || order.createdAt || null,
    note: entry.note || '',
    order: index,
  }));

  if (!entries.length) {
    entries.push({
      status: 'pending',
      at: order.createdAt || order.orderDate || null,
      note: 'অর্ডার গ্রহণ করা হয়েছে',
      order: 0,
    });

    if (order.status && order.status !== 'pending') {
      entries.push({
        status: order.status,
        at: order.updatedAt || order.createdAt || null,
        note: '',
        order: 1,
      });
    }
  }

  return entries
    .sort((a, b) => new Date(a.at || 0) - new Date(b.at || 0) || a.order - b.order)
    .map(({ order: _order, ...entry }) => entry);
};

export const getTimelineStatusDates = (timeline = []) => {
  const map = {};
  timeline.forEach((entry) => {
    map[entry.status] = entry.at;
  });
  return map;
};
