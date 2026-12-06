export const SHIPPING_RATES = {
  inside: 60,
  outside: 100,
};

export const normalizeCouponCode = (code = '') => String(code).trim().toUpperCase();

export const getShippingCharge = (location) =>
  SHIPPING_RATES[location] ?? SHIPPING_RATES.inside;

export const computeCouponDiscount = (coupon, subtotal) => {
  if (!coupon) return 0;

  const value = Number(coupon.value) || 0;
  if (value <= 0 || subtotal <= 0) return 0;

  let discount =
    coupon.type === 'percent' ? Math.round((subtotal * value) / 100) : value;

  const maxDiscount = Number(coupon.maxDiscount) || 0;
  if (coupon.type === 'percent' && maxDiscount > 0) {
    discount = Math.min(discount, maxDiscount);
  }

  return Math.max(0, Math.min(discount, subtotal));
};

export const validateCouponForSubtotal = (coupon, subtotal, now = new Date()) => {
  if (!coupon) {
    return { ok: false, message: 'কুপন কোডটি সঠিক নয়' };
  }

  if (!coupon.active) {
    return { ok: false, message: 'এই কুপনটি বর্তমানে নিষ্ক্রিয় আছে' };
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < now.getTime()) {
    return { ok: false, message: 'কুপনের মেয়াদ শেষ হয়েছে' };
  }

  const usageLimit = Number(coupon.usageLimit) || 0;
  const usedCount = Number(coupon.usedCount) || 0;
  if (usageLimit > 0 && usedCount >= usageLimit) {
    return { ok: false, message: 'কুপনের ব্যবহারসীমা শেষ হয়েছে' };
  }

  const minOrder = Number(coupon.minOrder) || 0;
  if (subtotal < minOrder) {
    return {
      ok: false,
      message: `এই কুপন ব্যবহারে সর্বনিম্ন ৳${minOrder.toLocaleString()} অর্ডার প্রয়োজন`,
    };
  }

  const discount = computeCouponDiscount(coupon, subtotal);
  if (discount <= 0) {
    return { ok: false, message: 'এই অর্ডারে কুপনটি প্রযোজ্য নয়' };
  }

  return { ok: true, discount };
};

export const couponDiscountLabel = (coupon) => {
  const value = Number(coupon?.value) || 0;
  if (coupon?.type === 'percent') {
    return `${value}% ছাড়${Number(coupon?.maxDiscount) > 0 ? ` (সর্বোচ্চ ৳${Number(coupon.maxDiscount).toLocaleString()})` : ''}`;
  }
  return `৳${value.toLocaleString()} ছাড়`;
};

const parseExpiry = (value) => {
  if (!value) return { ok: true, value: null };
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return { ok: false, message: 'মেয়াদ শেষের তারিখ সঠিক নয়' };
  }
  return { ok: true, value: date };
};

export const buildCouponData = (body, existing = null) => {
  const code = normalizeCouponCode(body?.code ?? existing?.code ?? '');

  if (!/^[A-Z0-9_-]{3,30}$/.test(code)) {
    return {
      ok: false,
      message: 'কুপন কোড ৩-৩০ অক্ষরের হতে হবে (A-Z, 0-9, -, _)',
    };
  }

  const type = (body?.type ?? existing?.type) === 'fixed' ? 'fixed' : 'percent';
  const value = Number(body?.value ?? existing?.value);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, message: 'কুপনের মান শূন্যের বেশি হতে হবে' };
  }
  if (type === 'percent' && value > 100) {
    return { ok: false, message: 'পার্সেন্ট ছাড় ১০০% এর বেশি হতে পারবে না' };
  }

  const minOrder = Math.max(0, Number(body?.minOrder ?? existing?.minOrder) || 0);
  const maxDiscount = Math.max(
    0,
    Number(body?.maxDiscount ?? existing?.maxDiscount) || 0,
  );
  const usageLimit = Math.max(
    0,
    Math.floor(Number(body?.usageLimit ?? existing?.usageLimit) || 0),
  );

  const expiry = parseExpiry(body?.expiresAt ?? existing?.expiresAt);
  if (!expiry.ok) return expiry;

  const description = String(body?.description ?? existing?.description ?? '')
    .trim()
    .slice(0, 160);

  const active =
    typeof body?.active === 'boolean'
      ? body.active
      : existing?.active !== false;

  return {
    ok: true,
    data: {
      code,
      description,
      type,
      value,
      minOrder,
      maxDiscount: type === 'percent' ? maxDiscount : 0,
      usageLimit,
      active,
      expiresAt: expiry.value,
    },
  };
};

export const serializeCoupon = (coupon) => {
  if (!coupon) return null;
  return {
    id: coupon._id?.toString?.() || String(coupon._id || ''),
    code: coupon.code,
    description: coupon.description || '',
    type: coupon.type,
    value: Number(coupon.value) || 0,
    minOrder: Number(coupon.minOrder) || 0,
    maxDiscount: Number(coupon.maxDiscount) || 0,
    usageLimit: Number(coupon.usageLimit) || 0,
    usedCount: Number(coupon.usedCount) || 0,
    active: Boolean(coupon.active),
    expiresAt: coupon.expiresAt || null,
    createdAt: coupon.createdAt || null,
  };
};
